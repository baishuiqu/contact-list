import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:3000/api/contacts', // 后端接口地址
  timeout: 5000
});

export const getContacts = () => api.get('');
export const getContact = (id) => api.get(`/${id}`);
export const addContact = (data) => api.post('', data);
export const updateContact = (id, data) => api.put(`/${id}`, data);
export const deleteContact = (id) => api.delete(`/${id}`);