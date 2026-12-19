#? The following resource defines the API Gateway for the application.
resource "aws_apigatewayv2_api" "api" {
  name          = "lanalog-api"
  protocol_type = "HTTP"
}

#? The following resource defines the integration between the API Gateway and the Lambda function.
resource "aws_apigatewayv2_integration" "api_lambda" {
  api_id                 = aws_apigatewayv2_api.api.id
  integration_type       = "AWS_PROXY"
  integration_uri        = aws_lambda_function.api.invoke_arn
  payload_format_version = "2.0"
}

#? The following resource defines the default route for the API Gateway, which routes all incoming requests to the Lambda function integration defined above.
resource "aws_apigatewayv2_route" "default" {
  api_id    = aws_apigatewayv2_api.api.id
  route_key = "$default"
  target    = "integrations/${aws_apigatewayv2_integration.api_lambda.id}"

}

#? The following resource defines the default stage for the API Gateway, which is automatically deployed and configured with throttling settings for rate limiting and burst control.
resource "aws_apigatewayv2_stage" "default" {
  api_id      = aws_apigatewayv2_api.api.id
  name        = "$default"
  auto_deploy = true

  default_route_settings {
    throttling_rate_limit  = 5  #? Specifies the maximum number of requests per second that the API Gateway can handle. In this case, it is set to 5 requests per second.
    throttling_burst_limit = 10 #? Specifies the maximum number of requests that can be handled in a short period of time (burst) before throttling is applied. In this case, it is set to 10 requests.
  }
}

resource "aws_lambda_permission" "api_gateway" {
  statement_id  = "AllowApiGatewayInvoke"
  action        = "lambda:InvokeFunction"
  function_name = aws_lambda_function.api.function_name
  principal     = "apigateway.amazonaws.com"
  source_arn    = "${aws_apigatewayv2_api.api.execution_arn}/*/*"
}
