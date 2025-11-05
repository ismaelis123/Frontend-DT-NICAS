export const API_BASE_URL = 'https://td-nicas-backend.onrender.com/api';

export const APP_CONFIG = {
  name: 'TD-NICAS',
  description: 'Red Social de la Comunidad Nicaragüense',
  version: '1.0.0',
  company: 'IARS Solutions'
};

export const STORAGE_KEYS = {
  TOKEN: 'tdnicas_token',
  USER: 'tdnicas_user'
};

export const REACTIONS = {
  LIKE: 'like',
  FUN: 'fun'
};

export const USER_ROLES = {
  ADMIN: 'admin',
  USER: 'user'
};

export const POST_SETTINGS = {
  MAX_CAPTION_LENGTH: 1000,
  MAX_COMMENT_LENGTH: 500,
  MAX_IMAGE_SIZE: 10 * 1024 * 1024, // 10MB
  ACCEPTED_IMAGE_TYPES: ['image/jpeg', 'image/png', 'image/gif', 'image/webp']
};

export const PAGINATION = {
  POSTS_PER_PAGE: 10,
  USERS_PER_PAGE: 20,
  COMMENTS_PER_PAGE: 50
};