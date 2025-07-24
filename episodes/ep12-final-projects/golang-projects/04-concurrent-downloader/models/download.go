package models

import (
	"sync"
	"time"
)

// DownloadStatus represents the status of a download
type DownloadStatus int

const (
	StatusPending DownloadStatus = iota
	StatusDownloading
	StatusPaused
	StatusCompleted
	StatusFailed
	StatusCancelled
)

func (s DownloadStatus) String() string {
	switch s {
	case StatusPending:
		return "Pending"
	case StatusDownloading:
		return "Downloading"
	case StatusPaused:
		return "Paused"
	case StatusCompleted:
		return "Completed"
	case StatusFailed:
		return "Failed"
	case StatusCancelled:
		return "Cancelled"
	default:
		return "Unknown"
	}
}

// DownloadJob represents a single download job
type DownloadJob struct {
	ID          string         `json:"id"`
	URL         string         `json:"url"`
	Filename    string         `json:"filename"`
	OutputPath  string         `json:"output_path"`
	TotalSize   int64          `json:"total_size"`
	Downloaded  int64          `json:"downloaded"`
	Status      DownloadStatus `json:"status"`
	StartTime   time.Time      `json:"start_time"`
	EndTime     time.Time      `json:"end_time"`
	Speed       int64          `json:"speed"` // bytes per second
	Error       string         `json:"error,omitempty"`
	RetryCount  int            `json:"retry_count"`
	SupportsResume bool        `json:"supports_resume"`
	
	// Internal fields
	mutex       sync.RWMutex
	lastUpdate  time.Time
	progressCh  chan ProgressUpdate
	cancelCh    chan struct{}
}

// ProgressUpdate represents a progress update
type ProgressUpdate struct {
	JobID      string
	Downloaded int64
	TotalSize  int64
	Speed      int64
	Status     DownloadStatus
	Error      error
}

// NewDownloadJob creates a new download job
func NewDownloadJob(url, filename, outputPath string) *DownloadJob {
	return &DownloadJob{
		ID:         generateID(),
		URL:        url,
		Filename:   filename,
		OutputPath: outputPath,
		Status:     StatusPending,
		progressCh: make(chan ProgressUpdate, 100),
		cancelCh:   make(chan struct{}),
		lastUpdate: time.Now(),
	}
}

// UpdateProgress updates the download progress
func (j *DownloadJob) UpdateProgress(downloaded int64) {
	j.mutex.Lock()
	defer j.mutex.Unlock()
	
	now := time.Now()
	if j.Downloaded > 0 {
		timeDiff := now.Sub(j.lastUpdate).Seconds()
		if timeDiff > 0 {
			j.Speed = int64(float64(downloaded-j.Downloaded) / timeDiff)
		}
	}
	
	j.Downloaded = downloaded
	j.lastUpdate = now
	
	// Send progress update
	select {
	case j.progressCh <- ProgressUpdate{
		JobID:      j.ID,
		Downloaded: j.Downloaded,
		TotalSize:  j.TotalSize,
		Speed:      j.Speed,
		Status:     j.Status,
	}:
	default:
		// Channel is full, skip this update
	}
}

// SetStatus sets the download status
func (j *DownloadJob) SetStatus(status DownloadStatus) {
	j.mutex.Lock()
	defer j.mutex.Unlock()
	
	j.Status = status
	
	if status == StatusDownloading && j.StartTime.IsZero() {
		j.StartTime = time.Now()
	}
	
	if status == StatusCompleted || status == StatusFailed || status == StatusCancelled {
		j.EndTime = time.Now()
	}
}

// GetStatus returns the current status
func (j *DownloadJob) GetStatus() DownloadStatus {
	j.mutex.RLock()
	defer j.mutex.RUnlock()
	return j.Status
}

// GetProgress returns current progress information
func (j *DownloadJob) GetProgress() (downloaded, total, speed int64) {
	j.mutex.RLock()
	defer j.mutex.RUnlock()
	return j.Downloaded, j.TotalSize, j.Speed
}

// GetProgressChannel returns the progress channel
func (j *DownloadJob) GetProgressChannel() <-chan ProgressUpdate {
	return j.progressCh
}

// Cancel cancels the download
func (j *DownloadJob) Cancel() {
	j.SetStatus(StatusCancelled)
	close(j.cancelCh)
}

// IsCancelled checks if the download is cancelled
func (j *DownloadJob) IsCancelled() bool {
	select {
	case <-j.cancelCh:
		return true
	default:
		return false
	}
}

// GetCancelChannel returns the cancel channel
func (j *DownloadJob) GetCancelChannel() <-chan struct{} {
	return j.cancelCh
}

// SetError sets an error for the job
func (j *DownloadJob) SetError(err error) {
	j.mutex.Lock()
	defer j.mutex.Unlock()
	
	if err != nil {
		j.Error = err.Error()
		j.Status = StatusFailed
	}
}

// GetError returns the current error
func (j *DownloadJob) GetError() string {
	j.mutex.RLock()
	defer j.mutex.RUnlock()
	return j.Error
}

// IncrementRetry increments the retry count
func (j *DownloadJob) IncrementRetry() {
	j.mutex.Lock()
	defer j.mutex.Unlock()
	j.RetryCount++
}

// GetRetryCount returns the current retry count
func (j *DownloadJob) GetRetryCount() int {
	j.mutex.RLock()
	defer j.mutex.RUnlock()
	return j.RetryCount
}

// CalculateETA calculates estimated time of arrival
func (j *DownloadJob) CalculateETA() time.Duration {
	j.mutex.RLock()
	defer j.mutex.RUnlock()
	
	if j.Speed <= 0 || j.TotalSize <= 0 {
		return 0
	}
	
	remaining := j.TotalSize - j.Downloaded
	if remaining <= 0 {
		return 0
	}
	
	return time.Duration(remaining/j.Speed) * time.Second
}

// generateID generates a unique ID for the download job
func generateID() string {
	return time.Now().Format("20060102150405") + "-" + randomString(6)
}

// randomString generates a random string of given length
func randomString(length int) string {
	const charset = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789"
	b := make([]byte, length)
	for i := range b {
		b[i] = charset[time.Now().UnixNano()%int64(len(charset))]
	}
	return string(b)
}

// ResumeInfo contains information needed to resume a download
type ResumeInfo struct {
	URL        string `json:"url"`
	Filename   string `json:"filename"`
	OutputPath string `json:"output_path"`
	Downloaded int64  `json:"downloaded"`
	TotalSize  int64  `json:"total_size"`
	Timestamp  int64  `json:"timestamp"`
}