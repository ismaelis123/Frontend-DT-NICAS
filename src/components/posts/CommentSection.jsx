import React, { useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { postsAPI } from '../../services/api';
import Button from '../ui/Button';
import { Send, User, Trash2 } from 'lucide-react';

const CommentSection = ({ post, onCommentAdded }) => {
  const { user } = useAuth();
  const [commentText, setCommentText] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmitComment = async (e) => {
    e.preventDefault();
    if (!commentText.trim() || isSubmitting) return;

    setIsSubmitting(true);
    try {
      const response = await postsAPI.addComment(post._id, commentText);
      onCommentAdded?.(response.data);
      setCommentText('');
    } catch (error) {
      console.error('Error agregando comentario:', error);
      alert('Error al agregar comentario');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeleteComment = async (commentId) => {
    if (!window.confirm('¿Estás seguro de que quieres eliminar este comentario?')) {
      return;
    }

    try {
      await postsAPI.deleteComment(post._id, commentId);
      onCommentAdded?.(); // Recargar comentarios
    } catch (error) {
      console.error('Error eliminando comentario:', error);
      alert('Error al eliminar comentario');
    }
  };

  const canDeleteComment = (comment) => {
    return user?.isAdmin || comment.user._id === user?.id;
  };

  const formatCommentDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('es-ES', {
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="space-y-4">
      {/* Lista de comentarios */}
      <div className="space-y-3 max-h-60 overflow-y-auto">
        {post.comments?.map((comment) => (
          <div key={comment._id} className="flex items-start space-x-3 animate-fade-in">
            {comment.user.profilePicture ? (
              <img 
                src={comment.user.profilePicture} 
                alt={comment.user.username}
                className="w-8 h-8 rounded-full object-cover flex-shrink-0 border border-gray-200"
              />
            ) : (
              <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center flex-shrink-0 border border-gray-200">
                <User className="w-4 h-4 text-primary-600" />
              </div>
            )}
            
            <div className="flex-1 min-w-0">
              <div className="bg-gray-50 rounded-lg p-3">
                <div className="flex items-center justify-between mb-1">
                  <div className="flex items-center space-x-2">
                    <span className="font-medium text-sm text-gray-900">
                      {comment.user.username}
                    </span>
                    <span className="text-xs text-gray-500">
                      {formatCommentDate(comment.createdAt)}
                    </span>
                  </div>
                  {canDeleteComment(comment) && (
                    <button
                      onClick={() => handleDeleteComment(comment._id)}
                      className="p-1 hover:bg-red-100 rounded transition-colors duration-200"
                      title="Eliminar comentario"
                    >
                      <Trash2 className="w-3 h-3 text-red-500" />
                    </button>
                  )}
                </div>
                <p className="text-gray-800 text-sm">{comment.text}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Formulario de comentario */}
      <form onSubmit={handleSubmitComment} className="flex items-start space-x-3">
        {user?.profilePicture ? (
          <img 
            src={user.profilePicture} 
            alt={user.username}
            className="w-8 h-8 rounded-full object-cover flex-shrink-0 border border-gray-200"
          />
        ) : (
          <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center flex-shrink-0 border border-gray-200">
            <User className="w-4 h-4 text-primary-600" />
          </div>
        )}
        
        <div className="flex-1">
          <input
            type="text"
            value={commentText}
            onChange={(e) => setCommentText(e.target.value)}
            placeholder="Escribe un comentario..."
            className="input"
            maxLength={500}
          />
        </div>
        
        <Button
          type="submit"
          disabled={!commentText.trim() || isSubmitting}
          size="sm"
          loading={isSubmitting}
        >
          <Send className="w-4 h-4" />
        </Button>
      </form>
    </div>
  );
};

export default CommentSection;