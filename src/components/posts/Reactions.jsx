import React, { useState } from 'react';
import { postsAPI } from '../../services/api';
import { ThumbsUp, Laugh } from 'lucide-react';

const Reactions = ({ post, onUpdate }) => {
  const [isLoading, setIsLoading] = useState(false);

  const handleReaction = async (type) => {
    if (isLoading) return;
    
    setIsLoading(true);
    try {
      let response;
      if (type === 'like') {
        response = await postsAPI.likePost(post._id);
      } else {
        response = await postsAPI.funReaction(post._id);
      }
      
      onUpdate?.(response.data);
    } catch (error) {
      console.error('Error actualizando reacción:', error);
      alert('Error al actualizar reacción');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex items-center space-x-6">
      {/* Me gusta */}
      <button
        onClick={() => handleReaction('like')}
        disabled={isLoading}
        className={`flex items-center space-x-2 transition-all duration-200 ${
          post.hasLiked 
            ? 'text-primary-600 scale-110' 
            : 'text-gray-500 hover:text-primary-600 hover:scale-105'
        }`}
      >
        <ThumbsUp className="w-5 h-5" />
        <span className="text-sm font-medium">
          Me gusta {post.likesCount > 0 && `(${post.likesCount})`}
        </span>
      </button>

      {/* Me divierte */}
      <button
        onClick={() => handleReaction('fun')}
        disabled={isLoading}
        className={`flex items-center space-x-2 transition-all duration-200 ${
          post.hasFunReacted 
            ? 'text-yellow-600 scale-110' 
            : 'text-gray-500 hover:text-yellow-600 hover:scale-105'
        }`}
      >
        <Laugh className="w-5 h-5" />
        <span className="text-sm font-medium">
          Me divierte {post.funReactionsCount > 0 && `(${post.funReactionsCount})`}
        </span>
      </button>
    </div>
  );
};

export default Reactions;