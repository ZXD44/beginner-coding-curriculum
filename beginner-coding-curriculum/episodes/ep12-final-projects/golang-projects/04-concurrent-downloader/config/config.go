package config

import (
	"fmt"
	"time"

	"github.com/spf13/viper"
)

// Config holds all configuration for the downloader
type Config struct {
	Downloader DownloaderConfig `mapstructure:"downloader"`
	Logging    LoggingConfig    `mapstructure:"logging"`
	Progress   ProgressConfig   `mapstructure:"progress"`
	Network    NetworkConfig    `mapstructure:"network"`
}

// DownloaderConfig contains downloader-specific settings
type DownloaderConfig struct {
	MaxWorkers    int           `mapstructure:"max_workers"`
	Timeout       time.Duration `mapstructure:"timeout"`
	RetryCount    int           `mapstructure:"retry_count"`
	RetryDelay    time.Duration `mapstructure:"retry_delay"`
	OutputDir     string        `mapstructure:"output_dir"`
	ResumeEnabled bool          `mapstructure:"resume_enabled"`
	ChunkSize     int64         `mapstructure:"chunk_size"`
}

// LoggingConfig contains logging settings
type LoggingConfig struct {
	Level      string `mapstructure:"level"`
	File       string `mapstructure:"file"`
	MaxSize    int    `mapstructure:"max_size"`
	MaxBackups int    `mapstructure:"max_backups"`
	MaxAge     int    `mapstructure:"max_age"`
}

// ProgressConfig contains progress display settings
type ProgressConfig struct {
	UpdateInterval time.Duration `mapstructure:"update_interval"`
	ShowSpeed      bool          `mapstructure:"show_speed"`
	ShowETA        bool          `mapstructure:"show_eta"`
}

// NetworkConfig contains network-related settings
type NetworkConfig struct {
	UserAgent    string `mapstructure:"user_agent"`
	MaxRedirects int    `mapstructure:"max_redirects"`
	KeepAlive    bool   `mapstructure:"keep_alive"`
}

var globalConfig *Config

// Load loads configuration from file and environment variables
func Load(configPath string) (*Config, error) {
	viper.SetConfigName("config")
	viper.SetConfigType("yaml")
	
	if configPath != "" {
		viper.SetConfigFile(configPath)
	} else {
		viper.AddConfigPath("./config")
		viper.AddConfigPath(".")
	}

	// Set default values
	setDefaults()

	// Enable environment variable support
	viper.AutomaticEnv()
	viper.SetEnvPrefix("DOWNLOADER")

	// Read config file
	if err := viper.ReadInConfig(); err != nil {
		if _, ok := err.(viper.ConfigFileNotFoundError); !ok {
			return nil, fmt.Errorf("error reading config file: %w", err)
		}
		// Config file not found, use defaults
	}

	var config Config
	if err := viper.Unmarshal(&config); err != nil {
		return nil, fmt.Errorf("error unmarshaling config: %w", err)
	}

	globalConfig = &config
	return &config, nil
}

// Get returns the global configuration
func Get() *Config {
	if globalConfig == nil {
		// Load default config if not loaded
		config, _ := Load("")
		return config
	}
	return globalConfig
}

// setDefaults sets default configuration values
func setDefaults() {
	// Downloader defaults
	viper.SetDefault("downloader.max_workers", 3)
	viper.SetDefault("downloader.timeout", "30s")
	viper.SetDefault("downloader.retry_count", 3)
	viper.SetDefault("downloader.retry_delay", "5s")
	viper.SetDefault("downloader.output_dir", "./downloads")
	viper.SetDefault("downloader.resume_enabled", true)
	viper.SetDefault("downloader.chunk_size", 1048576) // 1MB

	// Logging defaults
	viper.SetDefault("logging.level", "info")
	viper.SetDefault("logging.file", "downloader.log")
	viper.SetDefault("logging.max_size", 10)
	viper.SetDefault("logging.max_backups", 3)
	viper.SetDefault("logging.max_age", 28)

	// Progress defaults
	viper.SetDefault("progress.update_interval", "1s")
	viper.SetDefault("progress.show_speed", true)
	viper.SetDefault("progress.show_eta", true)

	// Network defaults
	viper.SetDefault("network.user_agent", "Concurrent-Downloader/1.0")
	viper.SetDefault("network.max_redirects", 10)
	viper.SetDefault("network.keep_alive", true)
}

// Validate validates the configuration
func (c *Config) Validate() error {
	if c.Downloader.MaxWorkers <= 0 {
		return fmt.Errorf("max_workers must be greater than 0")
	}
	if c.Downloader.MaxWorkers > 100 {
		return fmt.Errorf("max_workers should not exceed 100")
	}
	if c.Downloader.RetryCount < 0 {
		return fmt.Errorf("retry_count cannot be negative")
	}
	if c.Downloader.ChunkSize <= 0 {
		return fmt.Errorf("chunk_size must be greater than 0")
	}
	return nil
}