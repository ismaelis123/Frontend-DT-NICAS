import React, { useState, useRef } from 'react';
import { postsAPI } from '../../services/api';
import Button from '../ui/Button';
import Modal from '../ui/Modal';
import { 
  Image, 
  X, 
  Smile,
  Loader
} from 'lucide-react';

const CreatePost = ({ onPostCreated }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [caption, setCaption] = useState('');
  const [image, setImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const fileInputRef = useRef(null);

  const handleImageSelect = (e) => {
    const file = e.target.files[0];
    if (file) {
      // Validar tipo de archivo
      if (!file.type.startsWith('image/')) {
        alert('Por favor selecciona un archivo de imagen válido');
        return;
      }

      // Validar tamaño (10MB)
      if (file.size > 10 * 1024 * 1024) {
        alert('La imagen debe ser menor a 10MB');
        return;
      }

      setImage(file);
      const reader = new FileReader();
      reader.onload = (e) => {
        setImagePreview(e.target.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!image) return;

    setLoading(true);
    try {
      const formData = new FormData();
      formData.append('image', image);
      formData.append('caption', caption);

      const response = await postsAPI.createPost(formData);
      onPostCreated?.(response.data.post);
      
      // Reset form
      resetForm();
    } catch (error) {
      console.error('Error creando post:', error);
      alert('Error al crear el post. Intenta de nuevo.');
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setCaption('');
    setImage(null);
    setImagePreview(null);
    setIsModalOpen(false);
  };

  return (
    <>
      {/* Botón para abrir modal */}
      <button
        onClick={() => setIsModalOpen(true)}
        className="w-full p-4 text-left card hover:shadow-md transition-all duration-300 bg-white group"
      >
        <div className="flex items-center space-x-3 text-gray-500 group-hover:text-gray-700 transition-colors duration-200">
          <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center group-hover:bg-primary-200 transition-colors duration-200">
            <Smile className="w-5 h-5 text-primary-600" />
          </div>
          <span>¿Qué quieres compartir hoy?</span>
        </div>
      </button>

      {/* Modal de crear post */}
      <Modal
        isOpen={isModalOpen}
        onClose={resetForm}
        title="Crear Nuevo Post"
        size="lg"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Área de texto */}
          <div>
            <textarea
              value={caption}
              onChange={(e) => setCaption(e.target.value)}
              placeholder="Escribe algo sobre tu publicación..."
              className="input resize-none min-h-[100px]"
              maxLength={1000}
            />
            <div className="text-xs text-gray-500 text-right mt-1">
              {caption.length}/1000
            </div>
          </div>

          {/* Vista previa de imagen */}
          {imagePreview && (
            <div className="relative">
              <img 
                src={imagePreview} 
                alt="Preview" 
                className="w-full max-h-80 object-contain rounded-lg border border-gray-200 shadow-sm"
              />
              <button
                type="button"
                onClick={() => {
                  setImage(null);
                  setImagePreview(null);
                }}
                className="absolute top-2 right-2 p-2 bg-red-500 text-white rounded-full hover:bg-red-600 transition-colors duration-200 shadow-lg"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          )}

          {/* Botones de acción */}
          <div className="flex items-center justify-between pt-4 border-t border-gray-200">
            <div className="flex items-center space-x-4">
              <input
                type="file"
                ref={fileInputRef}
                onChange={handleImageSelect}
                accept="image/*"
                className="hidden"
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="flex items-center space-x-2 text-gray-600 hover:text-gray-800 transition-colors duration-200 p-2 rounded-lg hover:bg-gray-100"
              >
                <Image className="w-5 h-5" />
                <span className="font-medium">Agregar Imagen</span>
              </button>
            </div>

            <div className="flex items-center space-x-3">
              <Button
                type="button"
                variant="secondary"
                onClick={resetForm}
                disabled={loading}
              >
                Cancelar
              </Button>
              <Button
                type="submit"
                disabled={!image || loading}
                loading={loading}
              >
                Publicar
              </Button>
            </div>
          </div>

          {!image && (
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3 animate-fade-in">
              <p className="text-yellow-800 text-sm flex items-center">
                <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                </svg>
                Debes seleccionar una imagen para publicar
              </p>
            </div>
          )}
        </form>
      </Modal>
    </>
  );
};

export default CreatePost;