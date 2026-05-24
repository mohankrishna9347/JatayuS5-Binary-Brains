locals {
  # Prepare metrics for all instances
  cpu_metrics = [
    for instance_id in data.aws_instances.monitored_instances.ids : 
    ["AWS/EC2", "CPUUtilization", "InstanceId", instance_id]
  ]
  
  memory_metrics = [
    for instance_id in data.aws_instances.monitored_instances.ids : 
    ["CWAgent", "mem_used_percent", "InstanceId", instance_id]
  ]
  
 disk_metrics = [
  for instance_id in data.aws_instances.monitored_instances.ids : 
  [
    "CWAgent",
    "disk_used_percent",
    "InstanceId", instance_id,
    "device", "xvda1",
    "fstype", "ext4",
    "path", "/"
  ]
]
  
  network_in_metrics = [
    for instance_id in data.aws_instances.monitored_instances.ids : 
    ["AWS/EC2", "NetworkIn", "InstanceId", instance_id]
  ]
  
  network_out_metrics = [
    for instance_id in data.aws_instances.monitored_instances.ids : 
    ["AWS/EC2", "NetworkOut", "InstanceId", instance_id]
  ]
  
  status_check_metrics = [
    for instance_id in data.aws_instances.monitored_instances.ids : 
    ["AWS/EC2", "StatusCheckFailed", "InstanceId", instance_id]
  ]
}

resource "aws_cloudwatch_dashboard" "main" {
  dashboard_name = var.dashboard_name

  dashboard_body = jsonencode({
    widgets = [
      # CPU Utilization Widget
      {
        type   = "metric"
        x      = 0
        y      = 0
        width  = 12
        height = 6
        properties = {
          metrics = local.cpu_metrics
          view    = "timeSeries"
          stacked = false
          region  = var.aws_region
          title   = "CPU Utilization - All Monitored Instances"
          period  = var.dashboard_period_seconds
          stat    = "Average"
          annotations = {
            horizontal = [
              {
                label = "High CPU Threshold"
                value = var.cpu_threshold
                fill  = "above"
                color = "#d62728"
              }
            ]
          }
          yAxis = {
            left = {
              min = 0
              max = 100
              label = "Percentage"
            }
          }
        }
      },
      
      # Memory Utilization Widget
      {
        type   = "metric"
        x      = 12
        y      = 0
        width  = 12
        height = 6
        properties = {
          metrics = local.memory_metrics
          view    = "timeSeries"
          stacked = false
          region  = var.aws_region
          title   = "Memory Utilization - All Monitored Instances"
          period  = var.dashboard_period_seconds
          stat    = "Average"
          annotations = {
            horizontal = [
              {
                label = "High Memory Threshold"
                value = var.memory_threshold
                fill  = "above"
                color = "#ff7f0e"
              }
            ]
          }
          yAxis = {
            left = {
              min = 0
              max = 100
              label = "Percentage"
            }
          }
        }
      },
      
      # Disk Space Widget
      {
        type   = "metric"
        x      = 0
        y      = 6
        width  = 12
        height = 6
        properties = {
          metrics = local.disk_metrics
          view    = "timeSeries"
          stacked = false
          region  = var.aws_region
          title   = "Disk Space Utilization - All Monitored Instances"
          period  = var.dashboard_period_seconds
          stat    = "Average"
          annotations = {
            horizontal = [
              {
                label = "Low Disk Space Threshold"
                value = var.disk_threshold
                fill  = "below"
                color = "#d62728"
              }
            ]
          }
          yAxis = {
            left = {
              min = 0
              max = 100
              label = "Percentage"
            }
          }
        }
      },
      
      # Network Traffic Widget
      {
        type   = "metric"
        x      = 12
        y      = 6
        width  = 12
        height = 6
        properties = {
          metrics = concat(local.network_in_metrics, local.network_out_metrics)
          view    = "timeSeries"
          stacked = false
          region  = var.aws_region
          title   = "Network Traffic - All Monitored Instances"
          period  = var.dashboard_period_seconds
          stat    = "Average"
          yAxis = {
            left = {
              min = 0
              label = "Bytes"
            }
          }
        }
      },
      
      # Status Checks Widget
      {
        type   = "metric"
        x      = 0
        y      = 12
        width  = 12
        height = 6
        properties = {
          metrics = local.status_check_metrics
          view    = "timeSeries"
          stacked = false
          region  = var.aws_region
          title   = "Status Check Failures - All Monitored Instances"
          period  = 300
          stat    = "Maximum"
          yAxis = {
            left = {
              min = 0
              max = 1
              label = "Failed (1) / Passed (0)"
            }
          }
        }
      },
      
      # Instance Information Widget
      {
        type   = "text"
        x      = 12
        y      = 12
        width  = 12
        height = 6
        properties = {
          markdown = join("\n", concat([
            "## Monitored Instances",
            "**Environment:** ${var.environment}",
            "**Instance Name Filter:** ${var.instance_name}",
            "**Number of Instances:** ${length(data.aws_instances.monitored_instances.ids)}",
            "",
            "### Instance IDs:"
          ], [
            for instance_id in data.aws_instances.monitored_instances.ids :
            "- `${instance_id}`"
          ]))
        }
      },
      
      # Log Insights Widget (if log group exists)
      {
        type   = "log"
        x      = 0
        y      = 18
        width  = 24
        height = 6
        properties = {
          query = join(" | ", [
            "SOURCE '${var.log_group_name}'",
            "fields @timestamp, @message",
            "filter @message like /ERROR/",
            "sort @timestamp desc",
            "limit 100"
          ])
          region = var.aws_region
          title  = "Recent Error Logs"
        }
      },
      
      # Alarms Status Widget
      {
        type   = "metric"
        x      = 0
        y      = 24
        width  = 24
        height = 4
        properties = {
          metrics = [
            for i, instance_id in data.aws_instances.monitored_instances.ids : 
            ["AWS/CloudWatch", "MetricCount", "MetricName", "CPUUtilization", "Namespace", "AWS/EC2"]
          ]
          view   = "singleValue"
          region = var.aws_region
          title  = "Monitoring Status Overview"
          period = var.dashboard_period_seconds
        }
      }
    ]
  })


}

# Create a separate dashboard for each instance if there are multiple instances
resource "aws_cloudwatch_dashboard" "per_instance" {
  count = length(data.aws_instances.monitored_instances.ids) > 1 ? length(data.aws_instances.monitored_instances.ids) : 0
  
  dashboard_name = "${var.dashboard_name}-${substr(data.aws_instances.monitored_instances.ids[count.index], -8, 8)}"

  dashboard_body = jsonencode({
    widgets = [
      # Single instance detailed view
      {
        type   = "metric"
        x      = 0
        y      = 0
        width  = 8
        height = 6
        properties = {
          metrics = [
            ["AWS/EC2", "CPUUtilization", "InstanceId", data.aws_instances.monitored_instances.ids[count.index]]
          ]
          view    = "timeSeries"
          region  = var.aws_region
          title   = "CPU - ${data.aws_instances.monitored_instances.ids[count.index]}"
          period  = var.dashboard_period_seconds
        }
      },
      
      {
        type   = "metric"
        x      = 8
        y      = 0
        width  = 8
        height = 6
        properties = {
          metrics = [
            ["CWAgent", "mem_used_percent", "InstanceId", data.aws_instances.monitored_instances.ids[count.index]]
          ]
          view    = "timeSeries"
          region  = var.aws_region
          title   = "Memory - ${data.aws_instances.monitored_instances.ids[count.index]}"
          period  = var.dashboard_period_seconds
        }
      },
      
      {
        type   = "metric"
        x      = 16
        y      = 0
        width  = 8
        height = 6
        properties = {
          metrics = [
            ["CWAgent", "disk_used_percent", "InstanceId", data.aws_instances.monitored_instances.ids[count.index]]
          ]
          view    = "timeSeries"
          region  = var.aws_region
          title   = "Disk - ${data.aws_instances.monitored_instances.ids[count.index]}"
          period  = var.dashboard_period_seconds
        }
      }
    ]
  })


}