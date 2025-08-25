import axios from 'axios';

const Api = axios.create({
  baseURL: 'http://localhost:5000/api',})

  //add auth token to headers
Api.interceptors.request.use((req) => {
  const token = localStorage.getItem('token');
  console.log('token :>> ', token);
  if (token) {
    req.headers.Authorization = `Bearer ${token}`;
  }
  return req;
});

export default Api;