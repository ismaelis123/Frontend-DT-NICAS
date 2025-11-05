import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { postsAPI } from '../../services/api';
import Reactions from './Reactions';
import CommentSection from './CommentSection';
import Button from '../ui/Button';
import { 
  MoreHorizontal, 
  Trash2, 
  User,
  Clock,
  MessageCircle
} from 'lucide-react';

const PostCard = ({ post, onDelete, onUpdate }) => {
  const { user } = useAuth();
  const [showOptions, setShowOptions] = useState(false);
  const [showComments, setShowComments] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDelete = async () => {
    if (!window.confirm('¿Estás seguro de que quieres eliminar este post?')) {
      return;
    }

    setIsDeleting(true);
    try {
      await postsAPI.deletePost(post._id);
      onDelete?.(post._id);
    } catch (error) {
      console.error('Error eliminando post:', error);
      alert('Error al eliminar el post');
    } finally {
      setIsDeleting(false);
      setShowOptions(false);
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInHours = (now - date) / (1000 * 60 * 60);

    if (diffInHours < 1) {
      const diffInMinutes = Math.floor(diffInHours * 60);
      return `Hace ${diffInMinutes} minuto${diffInMinutes !== 1 ? 's' : ''}`;
    } else if (diffInHours < 24) {
      return `Hace ${Math.floor(diffInHours)} hora${Math.floor(diffInHours) !== 1 ? 's' : ''}`;
    } else {
      return date.toLocaleDateString('es-ES', {
        day: 'numeric',
        month: 'short',
        year: 'numeric'
      });
    }
  };

  const canDelete = user?.isAdmin || post.user._id === user?.id;

  return (
    <div className="card animate-fade-in hover:shadow-md transition-shadow duration-300">
      {/* Header del Post */}
      <div className="flex items-center justify-between p-4 pb-3">
        <div className="flex items-center space-x-3">
          <Link 
            to={`/profile/${post.user._id}`}
            className="flex items-center space-x-3 hover:opacity-80 transition-opacity duration-200"
          >
            {post.user.profilePicture ? (
              <img 
                src={post.user.profilePicture} 
                alt={post.user.username}
                className="w-10 h-10 rounded-full object-cover border-2 border-white shadow-sm"
              />
            ) : (
              <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center border-2 border-white shadow-sm">
                <User className="w-5 h-5 text-primary-600" />
              </div>
            )}
            <div>
              <h3 className="font-semibold text-gray-900 hover:text-primary-600 transition-colors duration-200">
                {post.user.username}
              </h3>
              <div className="flex items-center space-x-1 text-gray-500 text-sm">
                <Clock className="w-3 h-3" />
                <span>{formatDate(post.createdAt)}</span>
              </div>
            </div>
          </Link>
        </div>

        {/* Menu de opciones */}
        {canDelete && (
          <div className="relative">
            <button
              onClick={() => setShowOptions(!showOptions)}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors duration-200"
            >
              <MoreHorizontal className="w-4 h-4 text-gray-500" />
            </button>

            {showOptions && (
              <div className="absolute right-0 top-full mt-1 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-1 z-10 animate-slide-up">
                <button
                  onClick={handleDelete}
                  disabled={isDeleting}
                  className="flex items-center space-x-2 w-full px-4 py-2 text-red-600 hover:bg-red-50 disabled:opacity-50 transition-colors duration-200"
                >
                  <Trash2 className="w-4 h-4" />
                  <span>{isDeleting ? 'Eliminando...' : 'Eliminar Post'}</span>
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Caption */}
      {post.caption && (
        <div className="px-4 pb-3">
          <p className="text-gray-800 whitespace-pre-wrap leading-relaxed">{post.caption}</p>
        </div>
      )}

      {/* Imagen */}
      <div className="border-y border-gray-100">
        <img 
          src={post.image} 
          alt="Post"
          className="w-full max-h-96 object-contain bg-gray-50"
          loading="lazy"
        />
      </div>

      {/* Stats y Actions */}
      <div className="p-4 space-y-3">
        {/* Stats */}
        <div className="flex items-center justify-between text-sm text-gray-500">
          <div className="flex items-center space-x-4">
            {(post.likesCount > 0 || post.funReactionsCount > 0) && (
              <div className="flex items-center space-x-1">
                <span>{post.likesCount + post.funReactionsCount} reacciones</span>
              </div>
            )}
            {post.commentsCount > 0 && (
              <button
                onClick={() => setShowComments(!showComments)}
                className="flex items-center space-x-1 hover:text-gray-700 transition-colors duration-200"
              >
                <MessageCircle className="w-4 h-4" />
                <span>{post.commentsCount} comentario{post.commentsCount !== 1 ? 's' : ''}</span>
              </button>
            )}
          </div>
        </div>

        {/* Reacciones */}
        <Reactions 
          post={post}
          onUpdate={onUpdate}
        />
        
        {/* Sección de comentarios */}
        {showComments && (
          <div className="mt-4 border-t border-gray-100 pt-4">
            <CommentSection 
              post={post}
              onCommentAdded={onUpdate}
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default PostCard;