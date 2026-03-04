output "api_endpoint" {
  description = "HTTP API Gateway URL"
  value       = aws_apigatewayv2_api.http_api.api_endpoint
}

output "cognito_user_pool_id" {
  description = "Id for the Cognito User Pool"
  value       = aws_cognito_user_pool.user_pool.id
}

output "cognito_client_id" {
  description = "Client ID for Cognito"
  value       = aws_cognito_user_pool_client.client.id
}

output "cognito_hosted_ui_domain" {
  description = "Hosted UI domain"
  value       = "https://${aws_cognito_user_pool_domain.main.domain}.auth.${var.aws_region}.amazoncognito.com"
}

output "website_url" {
  description = "CloudFront Website URL"
  value       = "https://${aws_cloudfront_distribution.cdn.domain_name}"
}
