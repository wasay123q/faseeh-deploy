import PostCard from './PostCard';
import Loader from '../common/Loader';

const PostList = ({ posts, loading }) => {
  if (loading) {
    return <Loader />;
  }

  if (!posts || posts.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-xl text-gray-600">No posts found.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {posts.map(post => (
        <PostCard key={post._id} post={post} />
      ))}
    </div>
  );
};

export default PostList;