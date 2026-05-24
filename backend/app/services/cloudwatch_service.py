import boto3
from datetime import datetime, timedelta

cloudwatch = boto3.client(
    "cloudwatch",
    region_name="us-east-1"
)

INSTANCE_ID = "i-0a181c1097354fdb7"


def get_metric(metric_name, namespace):

    end_time = datetime.utcnow()

    start_time = end_time - timedelta(minutes=10)

    response = cloudwatch.get_metric_statistics(

        Namespace=namespace,

        MetricName=metric_name,

        Dimensions=[
            {
                "Name": "InstanceId",
                "Value": INSTANCE_ID
            }
        ],

        StartTime=start_time,

        EndTime=end_time,

        Period=300,

        Statistics=["Average"]
    )

    datapoints = response.get("Datapoints", [])

    if not datapoints:
        return 0

    latest = sorted(
        datapoints,
        key=lambda x: x["Timestamp"]
    )[-1]

    return round(latest["Average"], 2)


def get_live_metrics():

    cpu = get_metric(
        "CPUUtilization",
        "AWS/EC2"
    )

    memory = get_metric(
        "mem_used_percent",
        "CWAgent"
    )

    disk = get_metric(
        "disk_used_percent",
        "CWAgent"
    )

    return {
        "cpu": cpu,
        "memory": memory,
        "disk": disk,
        "network": 420
    }