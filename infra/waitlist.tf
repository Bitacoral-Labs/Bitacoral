#? Lambda function of the waitlist service.
#? Its role, its image repository and its database are in bootstrap/waitlist.tf.

data "aws_iam_role" "waitlist_lambda" {
  name = "bitacoral-waitlist-role"
}

data "aws_ecr_repository" "waitlist" {
  name = "bitacoral-waitlist"
}

#? Logs of the service, deleted after 14 days
resource "aws_cloudwatch_log_group" "waitlist_lambda" {
  name              = "/aws/lambda/bitacoral-waitlist"
  retention_in_days = 14
}

resource "aws_lambda_function" "waitlist" {
  function_name = "bitacoral-waitlist"
  role          = data.aws_iam_role.waitlist_lambda.arn
  package_type  = "Image"
  image_uri     = "${data.aws_ecr_repository.waitlist.repository_url}:${var.waitlist_image_tag}"
  architectures = ["arm64"]
  memory_size   = 1024
  timeout       = 10

  environment {
    variables = {
      DATABASE_URL = "auroradsql+psycopg://waitlist@${var.waitlist_database_host}/postgres"
    }
  }

  logging_config {
    log_format = "Text"
    log_group  = aws_cloudwatch_log_group.waitlist_lambda.name
  }
}

#? Connects the API Gateway with the waitlist function
resource "aws_apigatewayv2_integration" "waitlist_lambda" {
  api_id                 = aws_apigatewayv2_api.api.id
  integration_type       = "AWS_PROXY"
  integration_uri        = aws_lambda_function.waitlist.invoke_arn
  payload_format_version = "2.0"
}

#? ANY includes OPTIONS, the request that the browser sends first to check CORS.
#? The request limit of the stage (api_gateway.tf) also protects this route.
resource "aws_apigatewayv2_route" "waitlist" {
  api_id    = aws_apigatewayv2_api.api.id
  route_key = "ANY /waitlist"
  target    = "integrations/${aws_apigatewayv2_integration.waitlist_lambda.id}"
}

#? Only this API can call the function, and only through its route
resource "aws_lambda_permission" "waitlist_api_gateway" {
  statement_id  = "AllowApiGatewayInvoke"
  action        = "lambda:InvokeFunction"
  function_name = aws_lambda_function.waitlist.function_name
  principal     = "apigateway.amazonaws.com"
  source_arn    = "${aws_apigatewayv2_api.api.execution_arn}/*/*/waitlist"
}
