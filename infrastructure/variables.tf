variable "aws_region" {
  description = "AWS region for resources"
  type        = string
  default     = "us-west-2"
  
  validation {
    condition = can(regex("^[a-z]{2}-[a-z]+-[0-9]$", var.aws_region))
    error_message = "AWS region must be in format like us-west-2."
  }
}

variable "environment" {
  description = "Environment name (production, staging, development)"
  type        = string
  default     = "production"
  
  validation {
    condition = contains(["production", "staging", "development", "test"], var.environment)
    error_message = "Environment must be one of: production, staging, development, test."
  }
}

variable "alert_email" {
  description = "Email address for receiving CloudWatch alerts"
  type        = string
  
  validation {
    condition = can(regex("^[^@]+@[^@]+\\.[^@]+$", var.alert_email))
    error_message = "Alert email must be a valid email address."
  }
}

variable "dashboard_name" {
  description = "Name for the CloudWatch dashboard"
  type        = string
  default     = "monitoring-dashboard"
  
  validation {
    condition = can(regex("^[a-zA-Z0-9_-]+$", var.dashboard_name))
    error_message = "Dashboard name can only contain alphanumeric characters, hyphens, and underscores."
  }
}

variable "instance_name" {
  description = "Name tag of the EC2 instance(s) to monitor"
  type        = string
  default     = "MyWebServer"
}

# Alarm threshold variables
variable "cpu_threshold" {
  description = "CPU utilization threshold percentage (0-100)"
  type        = number
  default     = 80
  
  validation {
    condition = var.cpu_threshold >= 0 && var.cpu_threshold <= 100
    error_message = "CPU threshold must be between 0 and 100."
  }
}

variable "memory_threshold" {
  description = "Memory utilization threshold percentage (0-100)"
  type        = number
  default     = 85
  
  validation {
    condition = var.memory_threshold >= 0 && var.memory_threshold <= 100
    error_message = "Memory threshold must be between 0 and 100."
  }
}

variable "disk_threshold" {
  description = "Minimum free disk space percentage (0-100)"
  type        = number
  default     = 20
  
  validation {
    condition = var.disk_threshold >= 0 && var.disk_threshold <= 100
    error_message = "Disk threshold must be between 0 and 100."
  }
}

variable "network_in_threshold" {
  description = "Network input threshold in bytes per second"
  type        = number
  default     = 100000000  # 100MB
}

# Evaluation periods for alarms
variable "cpu_evaluation_periods" {
  description = "Number of periods for CPU alarm evaluation"
  type        = number
  default     = 2
  
  validation {
    condition = var.cpu_evaluation_periods >= 1 && var.cpu_evaluation_periods <= 5
    error_message = "CPU evaluation periods must be between 1 and 5."
  }
}

variable "memory_evaluation_periods" {
  description = "Number of periods for memory alarm evaluation"
  type        = number
  default     = 2
  
  validation {
    condition = var.memory_evaluation_periods >= 1 && var.memory_evaluation_periods <= 5
    error_message = "Memory evaluation periods must be between 1 and 5."
  }
}

variable "disk_evaluation_periods" {
  description = "Number of periods for disk alarm evaluation"
  type        = number
  default     = 1
  
  validation {
    condition = var.disk_evaluation_periods >= 1 && var.disk_evaluation_periods <= 5
    error_message = "Disk evaluation periods must be between 1 and 5."
  }
}

# Feature toggles
variable "enable_detailed_monitoring" {
  description = "Enable detailed CloudWatch monitoring for EC2 instances"
  type        = bool
  default     = true
}

variable "enable_network_monitoring" {
  description = "Enable network traffic monitoring"
  type        = bool
  default     = false
}

variable "enable_status_checks" {
  description = "Enable EC2 status check monitoring"
  type        = bool
  default     = true
}

# SNS configuration
variable "sns_protocol" {
  description = "SNS subscription protocol (email, sms, etc.)"
  type        = string
  default     = "email"
  
  validation {
    condition = contains(["email", "email-json", "sms", "sqs", "application", "lambda", "firehose"], var.sns_protocol)
    error_message = "SNS protocol must be one of: email, email-json, sms, sqs, application, lambda, firehose."
  }
}

variable "additional_alert_endpoints" {
  description = "Additional endpoints for alerts (slack webhooks, etc.)"
  type        = list(string)
  default     = []
}

# Dashboard configuration
variable "dashboard_period_seconds" {
  description = "Default period for dashboard widgets in seconds"
  type        = number
  default     = 300
  
  validation {
    condition = contains([60, 300, 900, 3600, 21600, 86400], var.dashboard_period_seconds)
    error_message = "Dashboard period must be one of: 60, 300, 900, 3600, 21600, 86400 seconds."
  }
}

variable "log_group_name" {
  description = "CloudWatch log group name for dashboard log widget"
  type        = string
  default     = "/aws/ec2/cloudwatch"
}

# Cost optimization
variable "alarm_period_seconds" {
  description = "Period for alarm evaluation in seconds"
  type        = number
  default     = 300
  
  validation {
    condition = contains([60, 300, 900, 3600], var.alarm_period_seconds)
    error_message = "Alarm period must be one of: 60, 300, 900, 3600 seconds."
  }
}

variable "enable_ok_actions" {
  description = "Enable OK state actions for alarms (increases costs)"
  type        = bool
  default     = true
}

# Tags
variable "additional_tags" {
  description = "Additional tags to apply to all resources"
  type        = map(string)
  default     = {}
}

variable "project_name" {
  description = "Name of the project for resource tagging"
  type        = string
  default     = "ec2-monitoring"
}