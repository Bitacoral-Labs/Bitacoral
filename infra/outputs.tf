#? This file defines the outputs for the Terraform configuration. Outputs are used to expose certain values from the Terraform state, which can be useful for other configurations or for users to see important information after applying the configuration.
output "api_repository_url" {
  description = "URL to push the API image to."       #? Outputs the URL of the ECR repository created for the API, which can be used to push Docker images to the repository
  value       = aws_ecr_repository.api.repository_url #?retrieves the repository URL from the aws_ecr_repository resource created above
}

#? This output provides the public HTTPS URL of the API Gateway stage created for the API Lambda function. It can be used to access the API endpoints exposed by the Lambda function.
output "api_base_url" {
  description = "Public HTTPS URL of the API."
  value       = aws_apigatewayv2_stage.default.invoke_url
}
