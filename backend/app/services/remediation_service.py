import boto3

ssm_client = boto3.client(
    "ssm",
    region_name="us-east-1"
)

def restart_nginx(instance_id):

    response = ssm_client.send_command(
        InstanceIds=[instance_id],

        DocumentName="AWS-RunShellScript",

        Parameters={
            "commands": [
                "sudo systemctl restart nginx"
            ]
        }
    )

    return response


def cleanup_logs(instance_id):

    response = ssm_client.send_command(
        InstanceIds=[instance_id],

        DocumentName="AWS-RunShellScript",

        Parameters={
            "commands": [
                "sudo journalctl --vacuum-time=1d",
                "sudo rm -rf /var/log/*.gz"
            ]
        }
    )

    return response


def reboot_instance(instance_id):

    response = ssm_client.send_command(
        InstanceIds=[instance_id],

        DocumentName="AWS-RunShellScript",

        Parameters={
            "commands": [
                "sudo reboot"
            ]
        }
    )

    return response