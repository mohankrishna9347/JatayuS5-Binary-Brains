# Dashboard URLs
output "dashboard_url" {
  description = "URL of the main CloudWatch dashboard"
  value       = "https://console.aws.amazon.com/cloudwatch/home?region=${var.aws_region}#dashboards:name=${aws_cloudwatch_dashboard.main.dashboard_name}"
}

output "per_instance_dashboard_urls" {
  description = "URLs of per-instance dashboards (if multiple instances)"
  value = length(data.aws_instances.monitored_instances.ids) > 1 ? [
    for i, dashboard in aws_cloudwatch_dashboard.per_instance :
    "https://console.aws.amazon.com/cloudwatch/home?region=${var.aws_region}#dashboards:name=${dashboard.dashboard_name}"
  ] : []
}

# SNS Topics
output "sns_topic_arns" {
  description = "ARNs of SNS topics for alerts"
  value = {
    critical = aws_sns_topic.critical_alerts.arn
    warning  = aws_sns_topic.warning_alerts.arn
  }
}

output "sns_topic_names" {
  description = "Names of SNS topics for alerts"
  value = {
    critical = aws_sns_topic.critical_alerts.name
    warning  = aws_sns_topic.warning_alerts.name
  }
}

# IAM Resources
output "cloudwatch_role_arn" {
  description = "ARN of CloudWatch IAM role"
  value       = aws_iam_role.cloudwatch_role.arn
}

output "cloudwatch_instance_profile_name" {
  description = "Name of IAM instance profile for CloudWatch"
  value       = aws_iam_instance_profile.cloudwatch_profile.name
}

# Instance Information
output "monitored_instances" {
  description = "Information about monitored instances"
  value = {
    count        = length(data.aws_instances.monitored_instances.ids)
    instance_ids = data.aws_instances.monitored_instances.ids
    filter_name  = var.instance_name
  }
}

# Alarm Information
output "created_alarms" {
  description = "Information about created CloudWatch alarms"
  value = {
    cpu_alarms = [
      for i, alarm in aws_cloudwatch_metric_alarm.high_cpu :
      {
        name        = alarm.alarm_name
        instance_id = data.aws_instances.monitored_instances.ids[i]
        threshold   = var.cpu_threshold
        arn        = alarm.arn
      }
    ]
    memory_alarms = [
      for i, alarm in aws_cloudwatch_metric_alarm.high_memory :
      {
        name        = alarm.alarm_name
        instance_id = data.aws_instances.monitored_instances.ids[i]
        threshold   = var.memory_threshold
        arn        = alarm.arn
      }
    ]
    disk_alarms = [
      for i, alarm in aws_cloudwatch_metric_alarm.low_disk_space :
      {
        name        = alarm.alarm_name
        instance_id = data.aws_instances.monitored_instances.ids[i]
        threshold   = var.disk_threshold
        arn        = alarm.arn
      }
    ]
  }
}