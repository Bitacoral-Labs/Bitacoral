provider "aws" {
  region = var.aws_region #? Region to deploy lanalog resources in 

  default_tags {
    tags = {
      "Project"   = "lanalog"
      Environment = "dev"
      ManagedBy   = "opentofu"
    }
  }
}
