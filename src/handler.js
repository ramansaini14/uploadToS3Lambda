const AWS = require('aws-sdk');
const axios = require('axios');
const mime = require('mime-types');

const s3 = new AWS.S3();

/**
 * AWS Lambda function to fetch images from URLs and save directly to S3
 * @param {Object} event - Lambda event object
 * @param {Object} context - Lambda context object
 * @returns {Object} Response object
 */
exports.handler = async (event, context) => {
    try {
        console.log('Event received:', JSON.stringify(event, null, 2));
        
        // Extract image URL from event
        const imageUrl = event.imageUrl || event.body?.imageUrl;
        
        if (!imageUrl) {
            return {
                statusCode: 400,
                body: JSON.stringify({
                    error: 'imageUrl is required',
                    message: 'Please provide a valid image URL'
                })
            };
        }

        // Validate URL format
        try {
            new URL(imageUrl);
        } catch (error) {
            return {
                statusCode: 400,
                body: JSON.stringify({
                    error: 'Invalid URL format',
                    message: 'Please provide a valid URL'
                })
            };
        }

        // Fetch image from URL
        console.log(`Fetching image from: ${imageUrl}`);
        const response = await axios.get(imageUrl, {
            responseType: 'arraybuffer',
            timeout: 30000, // 30 seconds timeout
            headers: {
                'User-Agent': 'Mozilla/5.0 (compatible; Lambda-Image-Fetcher/1.0)'
            }
        });

        // Get content type from response headers
        const contentType = response.headers['content-type'] || 'application/octet-stream';
        
        // Validate if it's an image
        if (!contentType.startsWith('image/')) {
            return {
                statusCode: 400,
                body: JSON.stringify({
                    error: 'Invalid content type',
                    message: 'URL does not point to an image file'
                })
            };
        }

        // Generate S3 key (filename)
        const urlParts = imageUrl.split('/');
        const originalFilename = urlParts[urlParts.length - 1];
        const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
        const extension = mime.extension(contentType) || 'jpg';
        const s3Key = `images/${timestamp}-${originalFilename || 'image'}.${extension}`;

        // Upload to S3
        const bucketName = process.env.S3_BUCKET_NAME || 'your-bucket-name';
        
        const uploadParams = {
            Bucket: bucketName,
            Key: s3Key,
            Body: response.data,
            ContentType: contentType,
            ACL: 'public-read' // Make the image publicly accessible
        };

        console.log(`Uploading to S3: ${bucketName}/${s3Key}`);
        const uploadResult = await s3.upload(uploadParams).promise();

        console.log('Upload successful:', uploadResult.Location);

        return {
            statusCode: 200,
            body: JSON.stringify({
                success: true,
                message: 'Image successfully uploaded to S3',
                data: {
                    originalUrl: imageUrl,
                    s3Location: uploadResult.Location,
                    s3Key: s3Key,
                    bucket: bucketName,
                    contentType: contentType,
                    size: response.data.length
                }
            })
        };

    } catch (error) {
        console.error('Error processing image:', error);
        
        return {
            statusCode: 500,
            body: JSON.stringify({
                success: false,
                error: error.message,
                message: 'Failed to process image'
            })
        };
    }
};
