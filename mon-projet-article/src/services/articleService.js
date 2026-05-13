import axios from 'axios';

// L'adresse de ton serveur NestJS
const API_URL = 'http://localhost:3000/articles';

export const articleService = {
  // Récupérer tous les articles
  getAll: () => axios.get(API_URL),
  
  // Créer un article
  create: (data) => axios.post(API_URL, data),
  
  // Supprimer un article par ID
  delete: (id) => axios.delete(`${API_URL}/${id}`),
  
  // Tout supprimer
  deleteAll: () => axios.delete(API_URL)
};