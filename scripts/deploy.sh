#!/bin/bash

# Deploy script for URL to S3 Lambda function

echo "🚀 Deploying URL to S3 Lambda Function..."

# Check if serverless is installed
if ! command -v serverless &> /dev/null; then
    echo "❌ Serverless Framework not found. Installing..."
    npm install -g serverless
fi

# Check if AWS CLI is configured
if ! aws sts get-caller-identity &> /dev/null; then
    echo "❌ AWS CLI not configured. Please run 'aws configure' first."
    exit 1
fi

# Install dependencies
echo "📦 Installing dependencies..."
npm install

# Deploy based on stage
STAGE=${1:-dev}

echo "🌍 Deploying to stage: $STAGE"

if [ "$STAGE" = "prod" ]; then
    echo "⚠️  Deploying to PRODUCTION stage"
    read -p "Are you sure? (y/N): " -n 1 -r
    echo
    if [[ ! $REPLY =~ ^[Yy]$ ]]; then
        echo "❌ Deployment cancelled"
        exit 1
    fi
fi

# Deploy the function
serverless deploy --stage $STAGE

if [ $? -eq 0 ]; then
    echo "✅ Deployment successful!"
    echo "📋 Next steps:"
    echo "   1. Test your function with: npm test"
    echo "   2. Check the API Gateway URL in the output above"
    echo "   3. Monitor logs in AWS CloudWatch"
else
    echo "❌ Deployment failed!"
    exit 1
fi
