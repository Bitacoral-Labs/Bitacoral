#? AWS provider configuration for shared resources
data "aws_caller_identity" "current" {}

#? S3 bucket for storing Opentofu/Terraform state files
resource "aws_s3_bucket" "tofu_state" {
  bucket = "lanalog-tofu-state-${data.aws_caller_identity.current.account_id}"

  lifecycle {
    prevent_destroy = true
  }
}

#? Enable versioning for the S3 bucket to allow for state file versioning
resource "aws_s3_bucket_versioning" "tofu_state" {
  bucket = aws_s3_bucket.tofu_state.id

  versioning_configuration {
    status = "Enabled"
  }
}

#? Enable server-side encryption for the S3 bucket to ensure state files are encrypted at rest
resource "aws_s3_bucket_server_side_encryption_configuration" "tofu_state" {
  bucket = aws_s3_bucket.tofu_state.id

  rule {
    apply_server_side_encryption_by_default {
      sse_algorithm = "AES256"
    }
  }
}

#? Configure public access block settings for the S3 bucket to prevent public access to state files
resource "aws_s3_bucket_public_access_block" "tofu_state" {
  bucket = aws_s3_bucket.tofu_state.id

  block_public_acls       = true
  block_public_policy     = true
  ignore_public_acls      = true
  restrict_public_buckets = true
}

#? Create an IAM policy document to enforce TLS-only access to the S3 bucket, denying any requests that do not use secure transport (HTTPS)
data "aws_iam_policy_document" "tofu_state_tls_only" {
  statement {
    sid     = "DenyInsecureTransport"
    effect  = "Deny"
    actions = ["s3:*"]
    resources = [
      aws_s3_bucket.tofu_state.arn,
      "${aws_s3_bucket.tofu_state.arn}/*",
    ]

    principals {
      type        = "*"
      identifiers = ["*"]
    }

    condition {
      test     = "Bool"
      variable = "aws:SecureTransport"
      values   = ["false"]
    }
  }
}

#? Attach the TLS-only policy to the S3 bucket to enforce secure access
resource "aws_s3_bucket_policy" "tofu_state" {
  bucket = aws_s3_bucket.tofu_state.id
  policy = data.aws_iam_policy_document.tofu_state_tls_only.json

  depends_on = [aws_s3_bucket_public_access_block.tofu_state]
}

#? Configure lifecycle rules for the S3 bucket to automatically expire noncurrent versions of state files after 90 days, helping to manage storage costs and maintain a clean state history
resource "aws_s3_bucket_lifecycle_configuration" "tofu_state" {
  bucket = aws_s3_bucket.tofu_state.id

  rule {
    id     = "expire-old-state-versions"
    status = "Enabled"

    filter {}

    noncurrent_version_expiration {
      noncurrent_days = 90
    }
  }
}
