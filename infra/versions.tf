#? Opentofu configuration file specifying required Opentofu/Terraform version and AWS provider version.
terraform {
  required_version = ">= 1.13"

  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = "~> 6.0"
    }
  }
}
