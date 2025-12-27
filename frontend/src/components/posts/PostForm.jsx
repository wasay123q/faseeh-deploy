import { useState } from 'react';
import { FaTags } from 'react-icons/fa';
import Input from '../common/Input';
import Button from '../common/Button';

const PostForm = ({ initialData = {}, onSubmit, loading }) => {
  const [formData, setFormData] = useState({
    title: initialData.title || '',
    subtitle: initialData.subtitle || '',
    body: initialData.body || '',
    image: null
  });

  const [preview, setPreview] = useState(initialData.image || null);
  const [tagInput, setTagInput] = useState('');
  const [tags, setTags] = useState(initialData.tags || []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData(prev => ({ ...prev, image: file }));
      setPreview(URL.createObjectURL(file));
    }
  };

  const handleTagKeyDown = (e) => {
    if (e.key === 'Enter' && tagInput.trim() !== '') {
      e.preventDefault();
      setTags(prev => [...prev, tagInput.trim()]);
      setTagInput('');
    }
  };

  const handleTagRemove = (tagToRemove) => {
    setTags(prev => prev.filter(tag => tag !== tagToRemove));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const data = new FormData();
    data.append('title', formData.title);
    data.append('subtitle', formData.subtitle);
    data.append('body', formData.body);
    if (formData.image) {
      data.append('image', formData.image);
    }
    data.append('tags', JSON.stringify(tags));
    onSubmit(data);
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-3xl mx-auto">
      <Input
        label="Title"
        name="title"
        value={formData.title}
        onChange={handleChange}
        placeholder="Enter an engaging title"
        maxLength={100}
        required
      />

      <Input
        label="Subtitle"
        name="subtitle"
        value={formData.subtitle}
        onChange={handleChange}
        placeholder="Add a catchy subtitle (optional)"
        maxLength={200}
      />

      <div className="mb-4">
        <label className="block text-sm font-semibold mb-2 text-gray-700">
          Content <span className="text-red-500">*</span>
        </label>
        <div className="relative">
          <textarea
            name="body"
            value={formData.body}
            onChange={handleChange}
            placeholder="Write your post content..."
            required
            rows="10"
            maxLength={5000}
            className="input-field resize-none w-full"
          />
          <div className="absolute bottom-3 right-3 text-xs text-gray-500 bg-white/80 px-2 py-1 rounded">
            {formData.body.length}/5000
          </div>
        </div>
      </div>

      <div className="mb-6">
        <label className="block text-sm font-semibold mb-2 text-gray-700">
          Featured Image
        </label>
        <input
          type="file"
          accept="image/*"
          onChange={handleImageChange}
          className="input-field"
        />
        {preview && (
          <div className="mt-4">
            <img 
              src={preview} 
              alt="Preview" 
              className="max-w-full h-auto rounded-lg shadow-md"
            />
          </div>
        )}
      </div>

      {/* Tags Section */}
      <div className="mb-6">
        <label className="block text-sm font-semibold mb-2 text-gray-700 flex items-center gap-2">
          <FaTags className="text-indigo-600" />
          Tags
        </label>
        <div className="flex gap-2 flex-wrap">
          {tags.map((tag, index) => (
            <span key={index} className="bg-indigo-100 text-indigo-700 text-sm font-semibold px-3 py-1 rounded-full flex items-center gap-1">
              {tag}
              <button
                type="button"
                onClick={() => handleTagRemove(tag)}
                className="text-indigo-500 hover:text-indigo-700"
              >
                &times;
              </button>
            </span>
          ))}
        </div>
        <div className="flex gap-2 mt-2">
          <input
            type="text"
            value={tagInput}
            onChange={(e) => setTagInput(e.target.value)}
            onKeyDown={handleTagKeyDown}
            placeholder="Add a tag"
            className="input-field flex-1"
          />
          <Button
            type="button"
            onClick={() => {
              if (tagInput.trim() !== '') {
                setTags(prev => [...prev, tagInput.trim()]);
                setTagInput('');
              }
            }}
            className="whitespace-nowrap"
          >
            Add Tag
          </Button>
        </div>
      </div>

      <div className="flex gap-4">
        <Button type="submit" disabled={loading}>
          {loading ? 'Saving...' : 'Publish Post'}
        </Button>
      </div>
    </form>
  );
};

export default PostForm;