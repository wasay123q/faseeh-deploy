const axios = require('axios');
const FormData = require('form-data');

const uploadToImgBB = async (imageBuffer, imageName) => {
  try {
    console.log('ImgBB: Starting upload for image:', imageName);
    console.log('ImgBB: API Key present:', !!process.env.IMGBB_API_KEY);
    
    const formData = new FormData();
    formData.append('image', imageBuffer.toString('base64'));
    formData.append('name', imageName);
    
    const response = await axios.post(
      `https://api.imgbb.com/1/upload?key=${process.env.IMGBB_API_KEY}`,
      formData,
      {
        headers: {
          ...formData.getHeaders(),
        },
      }
    );

    console.log('ImgBB: Upload response:', {
      success: response.data.success,
      url: response.data.data?.url,
      display_url: response.data.data?.display_url,
      size: response.data.data?.size
    });

    if (response.data.success) {
      // Use display_url as it's more reliable for direct viewing
      const imageUrl = response.data.data.display_url || response.data.data.url;
      
      return {
        success: true,
        url: imageUrl,
        original_url: response.data.data.url,
        display_url: response.data.data.display_url,
        delete_url: response.data.data.delete_url
      };
    } else {
      throw new Error('ImgBB upload failed');
    }
  } catch (error) {
    console.error('ImgBB upload error:', error.response?.data || error.message);
    return {
      success: false,
      error: error.response?.data?.error?.message || error.message
    };
  }
};

module.exports = { uploadToImgBB };