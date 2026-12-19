#? AWS provider configuration for shared resources
provider "aws" {
  region = "us-east-2"

  default_tags {
    tags = {
      Project     = "lanalog"
      Environment = "shared"
      ManagedBy   = "opentofu"
    }
  }
}
