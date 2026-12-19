#? This file defines the outputs for the bootstrap module, specifically the name of the S3 bucket used for storing Opentofu/Terraform state files.
output "tofu_state_bucket_name" {
  description = "The name of the S3 bucket used for storing Opentofu/Terraform state files"
  value       = aws_s3_bucket.tofu_state.bucket

}
