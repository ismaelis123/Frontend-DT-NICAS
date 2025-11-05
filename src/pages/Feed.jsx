import React, { useState, useEffect } from 'react';
import { useApi } from '../hooks/useApi';
import { postsAPI } from '../services/api';
import CreatePost from '../components/posts/CreatePost';
import PostCard from '../components/posts/PostCard';
import LoadingSpinner from '../components/ui/LoadingSpinner';
import Button from '../components/ui/Button';
import { RefreshCw } from 'lucide-react';

const Feed = () => {
  const [page, setPage] = useState(1);
  const [allPosts, setAllPosts] = useState([]);
  const { data, loading, error, refetch } = useApi(() => postsAPI.getPosts(page, 10));

  useEffect(() => {
    if (data?.posts) {
      if (page === 1) {
        setAllPosts(data.posts);
      } else {
        setAllPosts(prev => [...prev, ...data.posts]);
      }
    }
  }, [data, page]);

  const handlePostCreated = (newPost) => {
    setAllPosts(prev => [newPost, ...prev]);
  };

  const handlePostDeleted = (postId) => {
    setAllPosts(prev => prev.filter(post => post._id !== postId));
  };

  const handlePostUpdate = () => {
    refetch();
  };

  const handleLoadMore = () => {
    setPage(prev => prev + 1);
  };

  const handleRefresh = () => {
    setPage(1);
    refetch();
  };

  return (
    <div className="w-full max-w-2xl mx-auto space-y-3 xs:space-y-4 sm:space-y-6 px-3 xs:px-4 sm:px-0">
      {/* CREAR POST */}
      <CreatePost onPostCreated={handlePostCreated} />

      {/* CONTROLES MEJORADOS */}
      <div className="flex flex-col xs:flex-row justify-between items-start xs:items-center gap-2 xs:gap-3 sm:gap-0">
        <h2 className="text-lg xs:text-xl sm:text-2xl font-bold text-gray-900 mobile-optimized">
          Feed de Publicaciones
        </h2>
        <Button
          variant="secondary"
          onClick={handleRefresh}
          loading={loading}
          size="sm"
          className="w-full xs:w-auto mt-2 xs:mt-0"
        >
          <RefreshCw className="w-3 h-3 xs:w-4 xs:h-4 mr-1 xs:mr-2" />
          <span className="text-xs xs:text-sm">Actualizar</span>
        </Button>
      </div>

      {/* LOADING MEJORADO */}
      {loading && page === 1 && (
        <div className="flex justify-center py-6 xs:py-8 sm:py-12">
          <LoadingSpinner size="lg" />
        </div>
      )}

      {/* ERROR MEJORADO */}
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-3 xs:px-4 py-2 xs:py-3 rounded-lg animate-fade-in">
          <p className="text-xs xs:text-sm sm:text-base">Error cargando publicaciones: {error}</p>
          <Button
            variant="secondary"
            size="sm"
            onClick={handleRefresh}
            className="mt-2 w-full xs:w-auto text-xs"
          >
            Reintentar
          </Button>
        </div>
      )}

      {/* LISTA DE POSTS */}
      <div className="space-y-3 xs:space-y-4 sm:space-y-6">
        {allPosts.map((post) => (
          <PostCard
            key={post._id}
            post={post}
            onDelete={handlePostDeleted}
            onUpdate={handlePostUpdate}
          />
        ))}
      </div>

      {/* NO HAY POSTS MEJORADO */}
      {!loading && allPosts.length === 0 && (
        <div className="text-center py-8 xs:py-10 sm:py-12">
          <div className="text-gray-500 text-base xs:text-lg sm:text-xl mb-2 xs:mb-3 sm:mb-4">
            Aún no hay publicaciones
          </div>
          <p className="text-gray-400 text-sm xs:text-base sm:text-lg">
            Sé el primero en compartir algo con la comunidad
          </p>
        </div>
      )}

      {/* LOAD MORE MEJORADO */}
      {data?.pagination?.hasNext && (
        <div className="flex justify-center pt-3 xs:pt-4 sm:pt-6">
          <Button
            onClick={handleLoadMore}
            loading={loading && page > 1}
            variant="outline"
            className="w-full xs:w-auto text-xs xs:text-sm"
          >
            Cargar más publicaciones
          </Button>
        </div>
      )}
    </div>
  );
};

export default Feed;