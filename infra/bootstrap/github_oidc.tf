#? This file defines the resources and configurations for setting up GitHub OIDC integration with AWS, allowing GitHub Actions to assume an IAM role for managing infrastructure.
locals {
  github_subject_prefix = "repo:Bitacoral-Labs@372050923/Bitacoral@1502440787"
  aws_region            = "us-east-2"
  account_id            = data.aws_caller_identity.current.account_id
}

#? Create an IAM OpenID Connect (OIDC) provider for GitHub Actions, enabling secure authentication and authorization for GitHub workflows to interact with AWS resources.
resource "aws_iam_openid_connect_provider" "github" {
  url            = "https://token.actions.githubusercontent.com"
  client_id_list = ["sts.amazonaws.com"]
}

#? Create an IAM policy document that defines the permissions for GitHub Actions to assume the "github_plan" role, allowing it to perform infrastructure management tasks in AWS.
data "aws_iam_policy_document" "github_plan_assume_role" {
  statement {
    actions = ["sts:AssumeRoleWithWebIdentity"]

    principals {
      type        = "Federated"
      identifiers = [aws_iam_openid_connect_provider.github.arn]
    }

    condition {
      test     = "StringEquals"
      variable = "token.actions.githubusercontent.com:aud"
      values   = ["sts.amazonaws.com"]
    }

    condition {
      test     = "StringEquals"
      variable = "token.actions.githubusercontent.com:sub"
      values   = ["${local.github_subject_prefix}:pull_request"]
    }
  }
}

#? Create an IAM role named "github_plan" that GitHub Actions can assume, granting it the necessary permissions to manage infrastructure resources in AWS.
resource "aws_iam_role" "github_plan" {
  name                 = "lanalog-github-plan"
  assume_role_policy   = data.aws_iam_policy_document.github_plan_assume_role.json
  max_session_duration = 3600
}

#? Create an IAM policy document that defines the specific permissions for GitHub Actions to read and manage the Terraform state stored in the S3 bucket, as well as access other AWS resources like ECR, Lambda, API Gateway, IAM roles, and CloudWatch logs.
data "aws_iam_policy_document" "github_plan_permissions" {
  statement {
    sid       = "ReadTofuState"
    actions   = ["s3:ListBucket"]
    resources = [aws_s3_bucket.tofu_state.arn]
  }

  statement {
    sid       = "ReadTofuStateFile"
    actions   = ["s3:GetObject"]
    resources = ["${aws_s3_bucket.tofu_state.arn}/dev/terraform.tfstate"]
  }

  statement {
    sid       = "ManageTofuStateLock"
    actions   = ["s3:GetObject", "s3:PutObject", "s3:DeleteObject"]
    resources = ["${aws_s3_bucket.tofu_state.arn}/dev/terraform.tfstate.tflock"]
  }

  statement {
    sid     = "ReadEcrRepository"
    actions = ["ecr:Describe*", "ecr:Get*", "ecr:List*"]
    resources = [
      "arn:aws:ecr:${local.aws_region}:${local.account_id}:repository/lanalog-*",
      aws_ecr_repository.waitlist.arn,
    ]
  }

  statement {
    sid     = "ReadLambdaFunction"
    actions = ["lambda:Get*", "lambda:List*"]
    resources = [
      "arn:aws:lambda:${local.aws_region}:${local.account_id}:function:lanalog-*",
      "arn:aws:lambda:${local.aws_region}:${local.account_id}:function:bitacoral-waitlist",
    ]
  }

  statement {
    sid     = "ReadApiGateway"
    actions = ["apigateway:GET"]
    resources = [
      "arn:aws:apigateway:${local.aws_region}::/apis",
      "arn:aws:apigateway:${local.aws_region}::/apis/*",
      "arn:aws:apigateway:${local.aws_region}::/tags/*",
    ]
  }

  statement {
    sid     = "ReadIamRoles"
    actions = ["iam:Get*", "iam:List*"]
    resources = [
      "arn:aws:iam::${local.account_id}:role/lanalog-*",
      aws_iam_role.waitlist_lambda.arn,
    ]
  }

  statement {
    sid     = "ReadLogGroups"
    actions = ["logs:Describe*", "logs:List*"]
    resources = [
      "arn:aws:logs:${local.aws_region}:${local.account_id}:log-group:*",
    ]
  }
}

#? Attach the permissions policy to the "github_plan" IAM role, granting GitHub Actions the defined permissions for managing infrastructure resources in AWS.
resource "aws_iam_role_policy" "github_plan" {
  name   = "read-lanalog-infrastructure"
  role   = aws_iam_role.github_plan.id
  policy = data.aws_iam_policy_document.github_plan_permissions.json
}
