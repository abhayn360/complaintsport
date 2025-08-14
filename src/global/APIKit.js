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

// Step 0: Create Axios instance
let APIKit = Axios.create({
  baseURL: Utils.getConstants().BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
    // Authorization header will be set dynamically in the interceptor
  },
  
});
  // console.log('APIKit initialized with base URL:', Utils.getConstants().BASE_URL)

// ==========================
// 🔁 Request Interceptor
// ==========================
APIKit.interceptors.request.use(
  async config => {
    // Step 1: Initialize custom headers
    let headers = {};

    // Step 2: Get API key from MMKV or Constants
    const apiKey = await Utils.getApiKey();
    if (apiKey) {
      headers['api-key'] = apiKey; // Attach API key to headers
      console.log('✅ API Key added:', apiKey);
    }

    // Step 3: Get access token from MMKV storage
    const token = await getToken();
    const currentUsername = getUsername(); // Remove await since it's synchronous
    if (token) {
      console.log('if token:', token);
      // Attach Bearer token to Authorization header for every request
      headers['Authorization'] = 'Bearer ' + token;
      // headers['access-token'] = token; // (if your backend still expects this)
      console.log('✅ Authorization header added:', 'Bearer ' + token);
    }
    
    console.log('🔍 Current stored username:', currentUsername);

        // 🔍 Add this log to track username conflict check
    console.log('🔍 Checking for session switch:', {
      requestUsername: config.data?.username,
      currentUsername: currentUsername,
      tokenExists: !!token,
    });

    // Step 3.2: Ensure only one user session is active
    // if (
    //   config.data &&
    //   config.data.username &&
    //   currentUsername &&
    //   config.data.username !== currentUsername &&
    //   token && // Only check if there's an active session
    //   !config.url?.includes('/login') && // Don't block login requests
    //   !config.url?.includes('/register') // Don't block register requests
    // ) {
    //   console.log('🔄 Switching user session. Logging out previous session.');
    //   console.log('Previous user:', currentUsername, 'New user:', config.data.username);
    //   await clearSession();
    //   showToast(
    //     'You have been logged out. Your account was used on another device.'
    //   );
    //   NavigationService.navigate('login');
    //   return Promise.reject({
    //     message: 'Session expired: another user logged in.',
    //   });
    // }

    // Step 4: Merge with existing headers
    config.headers = {...config.headers, ...headers};

    // Step 5: Return the modified config
    return config;
  },
  error => {
    // If error before sending request
    console.error('❌ Request Interceptor Error:', error);
    return Promise.reject(error);
  },
);

// ==========================
// ✅ Response Interceptor
// ==========================
APIKit.interceptors.response.use(
  // Step 6: If request succeeds (status code 2xx)
  async response => {
    console.log('✅ API Response:', response);
    
    // Store username after successful login/register
    if (
      (response.config?.url?.includes('/login') || 
       response.config?.url?.includes('/register')) &&
      response.data?.status &&
      response.config?.data
    ) {
      try {
        let requestData;
        if (typeof response.config.data === 'string') {
          requestData = JSON.parse(response.config.data);
        } else if (response.config.data instanceof FormData) {
          // Handle FormData case
          requestData = {};
          for (let [key, value] of response.config.data.entries()) {
            requestData[key] = value;
          }
        } else {
          requestData = response.config.data;
        }
        
        if (requestData?.username) {
          console.log('🔄 Storing username after successful login/register:', requestData.username);
          storeUsername(requestData.username);
        }
      } catch (error) {
        console.log('Error parsing request data for username storage:', error);
      }
    }
    
    return response.data;
  },

  // Step 7: If request fails (non-2xx)
  async error => {
    const {response} = error;

    if (response) {
      console.log('APIKIT DATA RESPONE', response);
      console.log('❌ API Error Response:', response.status, response.data);

      // Step 8: Handle session expired (401 or JWT expired)
      const errorDesc = response.data?.description;
      const errorType = response.data?.error;
      if (
        response.status === 401 ||
        errorDesc === 'jwt expired' ||
        errorType === 'TokenExpiredError'
      ) {
        console.log('Session expired. Logging out...');
        await clearSession();
        showToast('Session expired');
        NavigationService.navigate('login');
        return Promise.reject(response.data);
      }

      // Step 9: Show error message from API 
      // else if (response.data?.error?.description) {
      //   showToast(response.data.error.description);
      // }

      // Step 10: Return the error response data
      return Promise.reject(response.data);
    } else {
      // Step 11: Handle no response (e.g., network error)
      console.error(' ', error.message);
      showToast('Network error occurred');
      return Promise.reject(error);
    }
  },
);

export default APIKit;
