#? This file configures the backend for Terraform to use an S3 bucket for storing state files. It specifies the bucket name, key (path within the bucket), region, encryption settings, and whether to use a lockfile for state management.
terraform {
  backend "s3" {
    bucket       = "lanalog-tofu-state-244250203330"
    key          = "dev/terraform.tfstate"
    region       = "us-east-2"
    encrypt      = true
    use_lockfile = true
  }
}
