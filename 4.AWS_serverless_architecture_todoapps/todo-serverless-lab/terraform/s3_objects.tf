locals {
  frontend_dir = "${path.module}/../frontend"
}

resource "aws_s3_object" "index_html" {
  bucket       = aws_s3_bucket.website.id
  key          = "index.html"
  source       = "${local.frontend_dir}/index.html"
  content_type = "text/html"
  source_hash  = filemd5("${local.frontend_dir}/index.html")
}

resource "aws_s3_object" "styles_css" {
  bucket       = aws_s3_bucket.website.id
  key          = "styles.css"
  source       = "${local.frontend_dir}/styles.css"
  content_type = "text/css"
  source_hash  = filemd5("${local.frontend_dir}/styles.css")
}

resource "aws_s3_object" "app_js" {
  bucket       = aws_s3_bucket.website.id
  key          = "app.js"
  source       = "${local.frontend_dir}/app.js"
  content_type = "application/javascript"
  source_hash  = filemd5("${local.frontend_dir}/app.js")
}

resource "aws_s3_object" "config_js" {
  bucket       = aws_s3_bucket.website.id
  key          = "config.js"
  content_type = "application/javascript"

  content = <<EOF
const CONFIG = {
    AUTHORITY: "https://cognito-idp.${var.aws_region}.amazonaws.com/${aws_cognito_user_pool.user_pool.id}",
    COGNITO_DOMAIN: "https://${aws_cognito_user_pool_domain.main.domain}.auth.${var.aws_region}.amazoncognito.com",
    CLIENT_ID: "${aws_cognito_user_pool_client.client.id}",
    REDIRECT_URI: "https://${aws_cloudfront_distribution.cdn.domain_name}/",
    LOGOUT_URI: "https://${aws_cloudfront_distribution.cdn.domain_name}/",
    API_URL: "${aws_apigatewayv2_stage.default.invoke_url}"
};
EOF
}
