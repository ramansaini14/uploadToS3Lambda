const { handler } = require('../src/handler');

/**
 * Test function to verify the Lambda handler
 */
async function testHandler() {
    console.log('Testing Lambda handler...\n');

    // Test with a valid image URL
    const testEvent = {
        imageUrl: 'https://kooie-realestate.s3.ap-southeast-2.amazonaws.com/tmp-2/1754985541992-4836.jpg' // Random image from Lorem Picsum
    };

    const testContext = {
        functionName: 'test-function',
        functionVersion: '1',
        invokedFunctionArn: 'arn:aws:lambda:us-east-1:123456789012:function:test',
        memoryLimitInMB: '512',
        awsRequestId: 'test-request-id',
        logGroupName: '/aws/lambda/test',
        logStreamName: '2023/01/01/[$LATEST]test',
        getRemainingTimeInMillis: () => 30000,
        done: () => {},
        fail: () => {},
        succeed: () => {}
    };

    try {
        console.log('Test Event:', JSON.stringify(testEvent, null, 2));
        console.log('\nExecuting handler...\n');
        
        const result = await handler(testEvent, testContext);
        
        console.log('Result:', JSON.stringify(result, null, 2));
        
        if (result.statusCode === 200) {
            console.log('\n✅ Test passed! Image successfully processed.');
        } else {
            console.log('\n❌ Test failed with status:', result.statusCode);
        }
        
    } catch (error) {
        console.error('❌ Test error:', error.message);
    }
}

// Run the test
testHandler();
