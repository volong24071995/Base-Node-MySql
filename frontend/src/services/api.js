import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE || 'http://localhost:3000/api',
  timeout: 5000,
});

let isRefreshing = false;
let queue = [];

function processQueue(error, token = null) {
  queue.forEach(prom => {
    if (error) prom.reject(error);
    else prom.resolve(token);
  })
  queue = [];
}

api.interceptors.request.use(config => {
  const token = localStorage.getItem('accessToken');
  if (token) config.headers['Authorization'] = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(response => response, async (error) => {
  const originalRequest = error.config;
  if (error.response && error.response.status === 403 && !originalRequest._retry) {
    originalRequest._retry = true;
    if (isRefreshing) {
      return new Promise(function(resolve, reject){
        queue.push({resolve, reject});
      }).then(token => {
        originalRequest.headers['Authorization'] = 'Bearer ' + token;
        return api(originalRequest);
      }).catch(err => Promise.reject(err));
    }
    isRefreshing = true;
    const refreshToken = localStorage.getItem('refreshToken');
    try {
      const res = await axios.post((import.meta.env.VITE_API_BASE || 'http://localhost:3000/api') + '/auth/refresh', { refreshToken });
      localStorage.setItem('accessToken', res.data.accessToken);
      localStorage.setItem('refreshToken', res.data.refreshToken);
      api.defaults.headers['Authorization'] = 'Bearer ' + res.data.accessToken;
      processQueue(null, res.data.accessToken);
      return api(originalRequest);
    } catch (err) {
      processQueue(err, null);
      localStorage.removeItem('accessToken');
      localStorage.removeItem('refreshToken');
      window.location.href = '/';
      return Promise.reject(err);
    } finally {
      isRefreshing = false;
    }
  }
  return Promise.reject(error);
});

export default api;
