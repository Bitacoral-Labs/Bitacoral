#? Database that stores the waitlist entries
resource "aws_dsql_cluster" "waitlist" {
  deletion_protection_enabled = true

  tags = {
    Name = "bitacoral-waitlist"
  }

  lifecycle {
    prevent_destroy = true
  }
}

#? Repository for the Docker images of the service
resource "aws_ecr_repository" "waitlist" {
  name                 = "bitacoral-waitlist"
  image_tag_mutability = "IMMUTABLE"

  image_scanning_configuration {
    scan_on_push = true
  }
}

#? Keep only the last 10 images in the repository
resource "aws_ecr_lifecycle_policy" "waitlist" {
  repository = aws_ecr_repository.waitlist.name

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

#? Only the waitlist Lambda function can read the images
data "aws_iam_policy_document" "waitlist_repository" {
  statement {
    sid     = "ReadImageFromLambda"
    actions = ["ecr:BatchGetImage", "ecr:GetDownloadUrlForLayer"]

    principals {
      type        = "Service"
      identifiers = ["lambda.amazonaws.com"]
    }

    condition {
      test     = "StringLike"
      variable = "aws:SourceArn"
      values   = ["arn:aws:lambda:${local.aws_region}:${local.account_id}:function:bitacoral-waitlist*"]
    }
  }
}

resource "aws_ecr_repository_policy" "waitlist" {
  repository = aws_ecr_repository.waitlist.name
  policy     = data.aws_iam_policy_document.waitlist_repository.json
}

#? Only the Lambda service can use the role of the waitlist service
data "aws_iam_policy_document" "waitlist_lambda_assume_role" {
  statement {
    actions = ["sts:AssumeRole"]

    principals {
      type        = "Service"
      identifiers = ["lambda.amazonaws.com"]
    }
  }
}

#? Role that the waitlist Lambda function uses
resource "aws_iam_role" "waitlist_lambda" {
  name               = "bitacoral-waitlist-role"
  assume_role_policy = data.aws_iam_policy_document.waitlist_lambda_assume_role.json
}

#? Everything that the waitlist Lambda function can do in AWS
data "aws_iam_policy_document" "waitlist_lambda_permissions" {
  statement {
    sid       = "ConnectToDatabase"
    actions   = ["dsql:DbConnect"]
    resources = [aws_dsql_cluster.waitlist.arn]
  }

  statement {
    sid     = "WriteLogs"
    actions = ["logs:CreateLogStream", "logs:PutLogEvents"]
    resources = [
      "arn:aws:logs:${local.aws_region}:${local.account_id}:log-group:/aws/lambda/bitacoral-waitlist:*",
    ]
  }
}

#? Attach the permissions to the role
resource "aws_iam_role_policy" "waitlist_lambda" {
  name   = "run-waitlist"
  role   = aws_iam_role.waitlist_lambda.id
  policy = data.aws_iam_policy_document.waitlist_lambda_permissions.json
}
