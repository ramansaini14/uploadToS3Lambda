# URL to S3 Lambda Function

A serverless AWS Lambda function that fetches images from URLs and saves them directly to S3 without downloading them locally.

## 🚀 Features

- **Direct S3 Upload**: Fetches images from URLs and streams them directly to S3
- **No Local Storage**: Images are never stored on the Lambda function's local filesystem
- **Memory Efficient**: Uses streaming to handle large images efficiently
- **Content Type Detection**: Automatically detects and preserves image content types
- **Error Handling**: Comprehensive error handling for invalid URLs and network issues
- **RESTful API**: HTTP endpoints for easy integration

## 📁 Project Structure

```
urlToS3/
├── src/
│   └── handler.js          # Main Lambda function
├── test/
│   └── test.js            # Test script
├── package.json           # Dependencies and scripts
├── serverless.yml         # Serverless Framework configuration
├── env.example            # Environment variables template
└── README.md              # This file
```

## 🛠️ Setup

### Prerequisites

- Node.js 18.x or higher
- AWS CLI configured with appropriate permissions
- Serverless Framework installed globally

### Installation

1. **Clone and install dependencies:**
   ```bash
   npm install
   ```

2. **Install Serverless Framework globally:**
   ```bash
   npm install -g serverless
   ```

3. **Configure AWS credentials:**
   ```bash
   aws configure
   ```
   Or set environment variables:
   ```bash
   export AWS_ACCESS_KEY_ID=your_access_key
   export AWS_SECRET_ACCESS_KEY=your_secret_key
   export AWS_REGION=us-east-1
   ```

4. **Copy environment template:**
   ```bash
   cp env.example .env
   ```

## 🚀 Deployment

### Deploy to AWS

```bash
# Deploy to development
npm run deploy

# Deploy to specific stage
serverless deploy --stage production
```

### Local Development

```bash
# Install serverless-offline for local testing
npm install -g serverless-offline

# Start local server
serverless offline
```

## 📡 API Usage

### HTTP Endpoints

The function creates two HTTP endpoints:

- **POST** `/upload-image` - Upload image from URL
- **GET** `/upload-image` - Same functionality via GET (for simple testing)

### Request Format

**POST Request:**
```json
{
  "imageUrl": "https://example.com/image.jpg"
}
```

**GET Request:**
```
GET /upload-image?imageUrl=https://example.com/image.jpg
```

### Response Format

**Success Response:**
```json
{
  "success": true,
  "message": "Image successfully uploaded to S3",
  "data": {
    "originalUrl": "https://example.com/image.jpg",
    "s3Location": "https://bucket.s3.amazonaws.com/images/2023-01-01T12-00-00-000Z-image.jpg",
    "s3Key": "images/2023-01-01T12-00-00-000Z-image.jpg",
    "bucket": "your-bucket-name",
    "contentType": "image/jpeg",
    "size": 123456
  }
}
```

**Error Response:**
```json
{
  "success": false,
  "error": "Error message",
  "message": "Failed to process image"
}
```

## 🧪 Testing

### Local Testing

```bash
# Run the test script
npm test
```

### Manual Testing

```bash
# Test with curl
curl -X POST https://your-api-gateway-url/upload-image \
  -H "Content-Type: application/json" \
  -d '{"imageUrl": "https://picsum.photos/800/600"}'
```

## ⚙️ Configuration

### Environment Variables

- `S3_BUCKET_NAME`: Target S3 bucket name
- `AWS_REGION`: AWS region for deployment

### Serverless Configuration

The `serverless.yml` file includes:
- IAM permissions for S3 access
- HTTP API Gateway endpoints
- CORS configuration
- S3 bucket creation with public access

## 🔒 Security Considerations

- Images are uploaded with `public-read` ACL by default
- Consider implementing authentication for production use
- Validate image URLs to prevent SSRF attacks
- Set appropriate CORS policies for your domain

## 📊 Monitoring

The function includes comprehensive logging:
- Request/response logging
- Error tracking
- Performance metrics

Monitor your function in AWS CloudWatch for:
- Execution duration
- Memory usage
- Error rates
- Invocation counts

## 🚨 Error Handling

The function handles various error scenarios:
- Invalid URLs
- Network timeouts
- Non-image content types
- S3 upload failures
- Large file size limits

## 📈 Performance

- **Memory**: 512MB (configurable)
- **Timeout**: 30 seconds
- **Concurrent executions**: Limited by AWS Lambda limits
- **File size**: Limited by Lambda memory and timeout

## 🔧 Customization

### Modify S3 Key Structure

Edit the `s3Key` generation in `src/handler.js`:

```javascript
const s3Key = `custom/path/${timestamp}-${originalFilename}`;
```

### Change Content Type Detection

Modify the content type validation:

```javascript
const allowedTypes = ['image/jpeg', 'image/png', 'image/gif'];
if (!allowedTypes.includes(contentType)) {
    // Handle unsupported type
}
```

## 📝 License

MIT License - feel free to use this code in your projects!

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📞 Support

For issues and questions:
- Create an issue in the repository
- Check AWS Lambda documentation
- Review Serverless Framework docs
