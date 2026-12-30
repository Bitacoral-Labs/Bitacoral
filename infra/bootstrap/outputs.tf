#? This file defines the outputs for the bootstrap module, specifically the name of the S3 bucket used for storing Opentofu/Terraform state files.
output "tofu_state_bucket_name" {
  description = "The name of the S3 bucket used for storing Opentofu/Terraform state files"
  value       = aws_s3_bucket.tofu_state.bucket

}

#? This output provides the ARN of the S3 bucket used for storing Opentofu/Terraform state files, which can be useful for referencing the bucket in other modules or resources.
output "github_plan_role_arn" {
  description = "Role that GitHub Actions assumes to run tofu plan on every pr"
  value       = aws_iam_role.github_plan.arn

}

#? This output provides the ARN of the IAM role that GitHub Actions assumes to deploy to AWS, allowing for secure and controlled access to AWS resources during deployment processes.
output "github_deploy_role_arn" {
  description = "Role that GitHub Actions assumes to deploy to AWS"
  value       = aws_iam_role.github_deploy.arn

}

#? Address of the waitlist database, needed to run the migrations and to configure the Lambda function
output "waitlist_database_host" {
  description = "Host of the waitlist database"
  value       = "${aws_dsql_cluster.waitlist.identifier}.dsql.${local.aws_region}.on.aws"
}

#? Role that receives permission to use the database
output "waitlist_lambda_role_arn" {
  description = "Role that the waitlist Lambda function uses"
  value       = aws_iam_role.waitlist_lambda.arn
}
