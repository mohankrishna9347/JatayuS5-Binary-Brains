terraform {
  required_version = ">= 1.0"
  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = "~> 5.0"
    }
  }
}

provider "aws" {
  region = var.aws_region
}

# Data sources
data "aws_caller_identity" "current" {}
data "aws_region" "current" {}

# Find existing instance by name tag
data "aws_instances" "monitored_instances" {
  filter {
    name   = "tag:Name"
    values = [var.instance_name]
  }
  
  filter {
    name   = "instance-state-name"
    values = ["running"]
  }
}