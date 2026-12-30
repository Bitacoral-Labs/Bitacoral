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

#? Variable for the waitlist Docker image tag to be used by its Lambda function
variable "waitlist_image_tag" {
  description = "The tag for the waitlist Docker image."
  type        = string
}

#? Address of the waitlist database. It is not a secret: connecting needs AWS permissions
variable "waitlist_database_host" {
  description = "Host of the waitlist database, from the bootstrap outputs."
  type        = string
  default     = "jrulcbd7rlvi7epbrwztrcaqzm.dsql.us-east-2.on.aws"
}
