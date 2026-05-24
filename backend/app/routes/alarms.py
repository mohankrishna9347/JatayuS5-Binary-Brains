from fastapi import APIRouter
import boto3

router = APIRouter()

cloudwatch = boto3.client(
    "cloudwatch",
    region_name="us-east-1"
)


@router.get("/")
def get_alarms():

    response = cloudwatch.describe_alarms()

    alarms = []

    for alarm in response["MetricAlarms"]:

        alarms.append({

            "name": alarm["AlarmName"],

            "state": alarm["StateValue"],

            "reason": alarm["StateReason"]
        })

    return {
        "count": len(alarms),
        "alarms": alarms
    }