output "ec2_public_ip" {
  value = aws_instance.backend.public_ip
}

output "backend_api_url" {
  value = "http://${aws_instance.backend.public_ip}:5000"
}

output "rds_endpoint" {
  value = aws_db_instance.mysql.endpoint
}

output "s3_bucket_name" {
  value = aws_s3_bucket.frontend.bucket
}

output "cloudfront_url" {
  value = aws_cloudfront_distribution.frontend_cf.domain_name
}

output "api_gateway_url" {
  value = aws_apigatewayv2_api.backend_api.api_endpoint
}