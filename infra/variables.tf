#? Variable for AWS region to rehuse in the provider configuration
variable "aws_region" {
  description = "The AWS region to deploy lanalog resources in"
  type        = string
  default     = "us-east-2"

}

#? Variable for the API Docker image tag to be used when pushing the image to ECR
variable "api_image_tag" {
  description = "The tag for the API Docker image."
  type        = string
}
