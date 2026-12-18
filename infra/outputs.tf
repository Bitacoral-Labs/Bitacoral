output "api_repository_url" {
  description = "URL to push the API image to."       #? Outputs the URL of the ECR repository created for the API, which can be used to push Docker images to the repository
  value       = aws_ecr_repository.api.repository_url #?retrieves the repository URL from the aws_ecr_repository resource created above
}
