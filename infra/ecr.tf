resource "aws_ecr_repository" "api" {
  name                 = "lanalog-api"
  image_tag_mutability = "IMMUTABLE" #? Prevents overwriting existing image tags in the repository
  image_scanning_configuration {
    scan_on_push = true #? Enables image scanning for vulnerabilities when images are pushed to the repository
  }

  encryption_configuration {
    encryption_type = "AES256" #? Encrypts images in the repository using AES-256 encryption
  }

}

resource "aws_ecr_lifecycle_policy" "api" {
  repository = aws_ecr_repository.api.name #? Associates the lifecycle policy with the ECR repository created above

  policy = jsonencode({
    rules = [
      {
        rulePriority = 1
        description  = "Only keep the 10 most recent images"
        selection = {
          tagStatus   = "any"
          countType   = "imageCountMoreThan"
          countNumber = 10
        }
        action = {
          type = "expire"
        }
      }
    ]
  })
}
