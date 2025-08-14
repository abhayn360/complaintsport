import Axios from 'axios';
import * as Utils from '../global/Utils';
import NavigationService from '../global/NavigationService';
import {
  clearSession,
  getToken,
  getUsername,
  storeUsername,
} from '../global/mmkvStorage/Storage';
import {showToast} from './ShowToast';

// Axios instance for file uploads
let UploadService = Axios.create({
  baseURL: Utils.getConstants().BASE_URL,
  timeout: 20000,
  headers: {
    'Content-Type': 'multipart/form-data',
    Accept: 'application/json',
    // Authorization header will be set dynamically in the interceptor
  },
});

// Request Interceptor
UploadService.interceptors.request.use(
  async config => {
    let headers = {};
    const apiKey = await Utils.getApiKey();
    if (apiKey) {
      headers['api-key'] = apiKey;
    }
    const token = await getToken();
    const currentUsername = getUsername();
    if (token) {
      headers['Authorization'] = 'Bearer ' + token;
    }
    if (
      config.data &&
      config.data.username &&
      currentUsername &&
      config.data.username !== currentUsername
    ) {
      await clearSession();
      showToast(
        'You’ve been logged out. Your account was used on another device.'
      );
      NavigationService.navigate('login');
      return Promise.reject({
        message: 'Session expired: another user logged in.',
      });
    }
    config.headers = { ...config.headers, ...headers };
    return config;
  },
  error => {
    return Promise.reject(error);
  }
);

// Response Interceptor
UploadService.interceptors.response.use(
  async response => {
    return response.data;
  },
  async error => {
    const { response } = error;
    if (response) {
      if (response.status === 401) {
        await clearSession();
        showToast('Session expired');
        NavigationService.navigate('login');
      } else if (response.data?.error?.description) {
        showToast(response.data.error.description);
      }
      return Promise.reject(response.data);
    } else {
      showToast('Network error occurred');
      return Promise.reject(error);
    }
  }
);

export default UploadService;
