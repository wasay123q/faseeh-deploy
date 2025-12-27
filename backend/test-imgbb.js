// Test ImgBB Upload
const { uploadToImgBB } = require('./utils/imgbbUpload');
const fs = require('fs');

async function testUpload() {
  try {
    // Create a simple test buffer (you can replace this with actual image reading)
    const testImageBuffer = Buffer.from('test image data');
    
    console.log('Testing ImgBB upload...');
    const result = await uploadToImgBB(testImageBuffer, 'test-image');
    
    if (result.success) {
      console.log('✅ ImgBB Upload Success!');
      console.log('Image URL:', result.url);
      console.log('Display URL:', result.display_url);
    } else {
      console.log('❌ ImgBB Upload Failed:', result.error);
    }
  } catch (error) {
    console.log('❌ Test Error:', error.message);
  }
}

// Uncomment to test
// testUpload();