import requests
import random
import time

from datetime import datetime


INCIDENTS = [

    {
        "alarm_name": "high-cpu-utilization",
        "metric": "CPUUtilization",
        "value": random.randint(91, 99),
        "threshold": 80,
        "resource_name": "DynamicOrchestratorServer",
        "severity": "Critical"
    },

    {
        "alarm_name": "memory-pressure-detected",
        "metric": "MemoryUtilization",
        "value": random.randint(84, 92),
        "threshold": 80,
        "resource_name": "DynamicOrchestratorServer",
        "severity": "High"
    },

    {
        "alarm_name": "disk-space-warning",
        "metric": "DiskSpaceUtilization",
        "value": random.randint(70, 84),
        "threshold": 65,
        "resource_name": "DynamicOrchestratorServer",
        "severity": "Medium"
    },

    {
        "alarm_name": "nginx-service-failure",
        "metric": "ServiceHealth",
        "value": 1,
        "threshold": 0,
        "resource_name": "DynamicOrchestratorServer",
        "severity": "Critical"
    },

    {
        "alarm_name": "network-traffic-spike",
        "metric": "NetworkIn",
        "value": random.randint(75, 88),
        "threshold": 70,
        "resource_name": "DynamicOrchestratorServer",
        "severity": "Medium"
    }
]


while True:

    incident = random.choice(INCIDENTS)

    payload = {

        **incident,

        "timestamp": str(datetime.utcnow())
    }

    try:

        response = requests.post(

            "http://127.0.0.1:8000/incidents/analyze",

            json=payload
        )

        print("\n==============================")
        print("INCIDENT GENERATED")
        print("==============================")

        print(f"Alarm: {incident['alarm_name']}")
        print(f"Severity: {incident['severity']}")
        print(f"Metric: {incident['metric']}")
        print(f"Value: {incident['value']}")

        print("==============================\n")

    except Exception as e:

        print(e)

    time.sleep(15)