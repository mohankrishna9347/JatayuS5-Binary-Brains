# SNS topic for critical alerts
resource "aws_sns_topic" "critical_alerts" {
  name = "critical-alerts"
  
  tags = {
    Environment = var.environment
    Purpose     = "monitoring"
  }
}

# Email subscription
resource "aws_sns_topic_subscription" "email_alerts" {
  topic_arn = aws_sns_topic.critical_alerts.arn
  protocol  = "email"
  endpoint  = var.alert_email
}

# SNS topic for warnings
resource "aws_sns_topic" "warning_alerts" {
  name = "warning-alerts"
  
  tags = {
    Environment = var.environment
    Purpose     = "monitoring"
  }
}

resource "aws_sns_topic_subscription" "email_warnings" {
  topic_arn = aws_sns_topic.warning_alerts.arn
  protocol  = "email"
  endpoint  = var.alert_email
}