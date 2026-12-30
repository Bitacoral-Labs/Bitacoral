#? Trust policy for GitHub Actions
data "aws_iam_policy_document" "github_deploy_assume_role" {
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
      values   = ["${local.github_subject_prefix}:environment:production"]
    }
  }
}

#? IAM role assumed by GitHub Actions
resource "aws_iam_role" "github_deploy" {
  name                 = "lanalog-github-deploy"
  assume_role_policy   = data.aws_iam_policy_document.github_deploy_assume_role.json
  max_session_duration = 3600
}

#? Permissions granted to GitHub Actions
data "aws_iam_policy_document" "github_deploy_permissions" {
  statement {
    sid       = "ListTofuState"
    actions   = ["s3:ListBucket"]
    resources = [aws_s3_bucket.tofu_state.arn]
  }

  statement {
    sid     = "WriteTofuStateAndLock"
    actions = ["s3:GetObject", "s3:PutObject", "s3:DeleteObject"]
    resources = [
      "${aws_s3_bucket.tofu_state.arn}/dev/terraform.tfstate",
      "${aws_s3_bucket.tofu_state.arn}/dev/terraform.tfstate.tflock",
    ]
  }

  statement {
    sid       = "LogInToEcr"
    actions   = ["ecr:GetAuthorizationToken"]
    resources = ["*"]
  }

  statement {
    sid     = "ManageEcrRepository"
    actions = ["ecr:*"]
    resources = [
      "arn:aws:ecr:${local.aws_region}:${local.account_id}:repository/lanalog-*",
    ]
  }

  statement {
    sid = "PublishWaitlistImages"
    actions = [
      "ecr:BatchCheckLayerAvailability",
      "ecr:BatchGetImage",
      "ecr:CompleteLayerUpload",
      "ecr:DescribeImages",
      "ecr:DescribeRepositories",
      "ecr:GetDownloadUrlForLayer",
      "ecr:GetRepositoryPolicy",
      "ecr:InitiateLayerUpload",
      "ecr:ListTagsForResource",
      "ecr:PutImage",
      "ecr:UploadLayerPart",
    ]
    resources = [aws_ecr_repository.waitlist.arn]
  }

  statement {
    sid     = "ManageLambdaFunction"
    actions = ["lambda:*"]
    resources = [
      "arn:aws:lambda:${local.aws_region}:${local.account_id}:function:lanalog-*",
      "arn:aws:lambda:${local.aws_region}:${local.account_id}:function:bitacoral-waitlist",
    ]
  }

  statement {
    sid     = "ManageApiGateway"
    actions = ["apigateway:*"]
    resources = [
      "arn:aws:apigateway:${local.aws_region}::/apis",
      "arn:aws:apigateway:${local.aws_region}::/apis/*",
      "arn:aws:apigateway:${local.aws_region}::/tags/*",
    ]
  }

  statement {
    sid     = "ManageApiLogGroups"
    actions = ["logs:*"]
    resources = [
      "arn:aws:logs:${local.aws_region}:${local.account_id}:log-group:/aws/lambda/lanalog-*",
      "arn:aws:logs:${local.aws_region}:${local.account_id}:log-group:/aws/lambda/bitacoral-waitlist*",
    ]
  }

  statement {
    sid     = "DescribeLogGroups"
    actions = ["logs:DescribeLogGroups"]
    resources = [
      "arn:aws:logs:${local.aws_region}:${local.account_id}:log-group:*",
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
    sid     = "PassRolesToLambda"
    actions = ["iam:PassRole"]
    resources = [
      "arn:aws:iam::${local.account_id}:role/lanalog-api-*",
      aws_iam_role.waitlist_lambda.arn,
    ]

    condition {
      test     = "StringEquals"
      variable = "iam:PassedToService"
      values   = ["lambda.amazonaws.com"]
    }
  }
}

#? Attach the deployment permissions to the GitHub Actions role
resource "aws_iam_role_policy" "github_deploy" {
  name   = "deploy-lanalog"
  role   = aws_iam_role.github_deploy.id
  policy = data.aws_iam_policy_document.github_deploy_permissions.json
}
