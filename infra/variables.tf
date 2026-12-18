#? Variable for AWS region to rehuse in the provider configuration
variable "aws_region" {
  description = "The AWS region to deploy lanalog resources in"
  type        = string
  default     = "us-east-2"

}
