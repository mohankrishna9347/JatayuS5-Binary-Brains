# Get count of instances for iteration
locals {
  instance_count = length(data.aws_instances.monitored_instances.ids)
  instance_ids   = data.aws_instances.monitored_instances.ids
}

# Validation to ensure instances are found
resource "null_resource" "validate_instances" {
  count = local.instance_count > 0 ? 0 : 1
  
  provisioner "local-exec" {
    command = "echo 'Error: No running instances found with name tag: ${var.instance_name}' && exit 1"
  }
}

# High CPU utilization alarm - supports multiple instances
resource "aws_cloudwatch_metric_alarm" "high_cpu" {
  count = local.instance_count
  
  alarm_name          = "high-cpu-utilization-${substr(local.instance_ids[count.index], -8, 8)}"
  comparison_operator = "GreaterThanThreshold"
  evaluation_periods  = var.cpu_evaluation_periods
  metric_name         = "CPUUtilization"
  namespace           = "AWS/EC2"
  period              = "300"
  statistic           = "Average"
  threshold           = var.cpu_threshold
  alarm_description   = "This metric monitors EC2 CPU utilization for instance ${local.instance_ids[count.index]}"
  alarm_actions       = [aws_sns_topic.critical_alerts.arn]
  ok_actions          = [aws_sns_topic.critical_alerts.arn]
  treat_missing_data  = "breaching"

  dimensions = {
    InstanceId = local.instance_ids[count.index]
  }

  tags = {
    Environment = var.environment
    InstanceId  = local.instance_ids[count.index]
    AlertType   = "Critical"
  }
}

# Memory utilization alarm - Fixed with dimensions
resource "aws_cloudwatch_metric_alarm" "high_memory" {
  count = local.instance_count
  
  alarm_name          = "high-memory-utilization-${substr(local.instance_ids[count.index], -8, 8)}"
  comparison_operator = "GreaterThanThreshold"
  evaluation_periods  = var.memory_evaluation_periods
  metric_name         = "MemoryUtilization"
  namespace           = "CWAgent"
  period              = "300"
  statistic           = "Average"
  threshold           = var.memory_threshold
  alarm_description   = "This metric monitors memory utilization for instance ${local.instance_ids[count.index]}"
  alarm_actions       = [aws_sns_topic.warning_alerts.arn]
  ok_actions          = [aws_sns_topic.warning_alerts.arn]
  treat_missing_data  = "notBreaching"

  dimensions = {
    InstanceId = local.instance_ids[count.index]
  }

  tags = {
    Environment = var.environment
    InstanceId  = local.instance_ids[count.index]
    AlertType   = "Warning"
  }
}

# Disk space alarm - Fixed with dimensions and improved configuration
resource "aws_cloudwatch_metric_alarm" "low_disk_space" {
  count = local.instance_count
  
  alarm_name          = "low-disk-space-${substr(local.instance_ids[count.index], -8, 8)}"
  comparison_operator = "LessThanThreshold"
  evaluation_periods  = var.disk_evaluation_periods
  metric_name         = "DiskSpaceUtilization"
  namespace           = "CWAgent"
  period              = "300"
  statistic           = "Average"
  threshold           = var.disk_threshold
  alarm_description   = "This metric monitors available disk space for instance ${local.instance_ids[count.index]}"
  alarm_actions       = [aws_sns_topic.critical_alerts.arn]
  ok_actions          = [aws_sns_topic.critical_alerts.arn]
  treat_missing_data  = "notBreaching"

  dimensions = {
    InstanceId = local.instance_ids[count.index]
  }

  tags = {
    Environment = var.environment
    InstanceId  = local.instance_ids[count.index]
    AlertType   = "Critical"
  }
}

# Additional monitoring - Network traffic
resource "aws_cloudwatch_metric_alarm" "high_network_in" {
  count = var.enable_network_monitoring ? local.instance_count : 0
  
  alarm_name          = "high-network-in-${substr(local.instance_ids[count.index], -8, 8)}"
  comparison_operator = "GreaterThanThreshold"
  evaluation_periods  = "3"
  metric_name         = "NetworkIn"
  namespace           = "AWS/EC2"
  period              = "300"
  statistic           = "Average"
  threshold           = var.network_in_threshold
  alarm_description   = "High network input traffic for instance ${local.instance_ids[count.index]}"
  alarm_actions       = [aws_sns_topic.warning_alerts.arn]
  treat_missing_data  = "notBreaching"

  dimensions = {
    InstanceId = local.instance_ids[count.index]
  }

  tags = {
    Environment = var.environment
    InstanceId  = local.instance_ids[count.index]
    AlertType   = "Warning"
  }
}

# Instance status check monitoring
resource "aws_cloudwatch_metric_alarm" "instance_status_check" {
  count = local.instance_count
  
  alarm_name          = "instance-status-check-failed-${substr(local.instance_ids[count.index], -8, 8)}"
  comparison_operator = "GreaterThanThreshold"
  evaluation_periods  = "2"
  metric_name         = "StatusCheckFailed"
  namespace           = "AWS/EC2"
  period              = "60"
  statistic           = "Maximum"
  threshold           = "0"
  alarm_description   = "Instance status check failed for ${local.instance_ids[count.index]}"
  alarm_actions       = [aws_sns_topic.critical_alerts.arn]
  treat_missing_data  = "breaching"

  dimensions = {
    InstanceId = local.instance_ids[count.index]
  }

  tags = {
    Environment = var.environment
    InstanceId  = local.instance_ids[count.index]
    AlertType   = "Critical"
  }
}

# System status check monitoring
resource "aws_cloudwatch_metric_alarm" "system_status_check" {
  count = local.instance_count
  
  alarm_name          = "system-status-check-failed-${substr(local.instance_ids[count.index], -8, 8)}"
  comparison_operator = "GreaterThanThreshold"
  evaluation_periods  = "2"
  metric_name         = "StatusCheckFailed_System"
  namespace           = "AWS/EC2"
  period              = "60"
  statistic           = "Maximum"
  threshold           = "0"
  alarm_description   = "System status check failed for ${local.instance_ids[count.index]}"
  alarm_actions       = [aws_sns_topic.critical_alerts.arn]
  treat_missing_data  = "breaching"

  dimensions = {
    InstanceId = local.instance_ids[count.index]
  }

  tags = {
    Environment = var.environment
    InstanceId  = local.instance_ids[count.index]
    AlertType   = "Critical"
  }
}