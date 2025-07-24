package middleware

import (
	"net/http"
	"sync"
	"task-api/models"
	"time"

	"github.com/gin-gonic/gin"
	"golang.org/x/time/rate"
)

// RateLimiter holds rate limiting data for each IP
type RateLimiter struct {
	limiter  *rate.Limiter
	lastSeen time.Time
}

// RateLimitMiddleware creates a rate limiting middleware
func RateLimitMiddleware(requests int, window int) gin.HandlerFunc {
	var (
		mu      sync.Mutex
		clients = make(map[string]*RateLimiter)
	)

	// Cleanup goroutine เพื่อลบ clients ที่ไม่ได้ใช้งาน
	go func() {
		for {
			time.Sleep(time.Minute)
			mu.Lock()
			for ip, client := range clients {
				if time.Since(client.lastSeen) > time.Duration(window)*time.Second {
					delete(clients, ip)
				}
			}
			mu.Unlock()
		}
	}()

	return func(c *gin.Context) {
		ip := c.ClientIP()
		
		mu.Lock()
		if _, exists := clients[ip]; !exists {
			// สร้าง rate limiter ใหม่สำหรับ IP นี้
			clients[ip] = &RateLimiter{
				limiter: rate.NewLimiter(rate.Every(time.Duration(window)*time.Second/time.Duration(requests)), requests),
			}
		}
		clients[ip].lastSeen = time.Now()
		limiter := clients[ip].limiter
		mu.Unlock()

		if !limiter.Allow() {
			c.JSON(http.StatusTooManyRequests, models.ErrorResponse{
				Success: false,
				Error:   "Rate limit exceeded. Please try again later.",
				Code:    http.StatusTooManyRequests,
			})
			c.Abort()
			return
		}

		c.Next()
	}
}