import {MMKV} from 'react-native-mmkv';



export const storage = new MMKV();

export const USERNAME = '@username';
export const TOKEN = '@token';
export const KEY = '@key';

// Generic Set

export const setKey = (key, value) => {
  try {
    storage.set(key, value);
    return true;
  } catch (e) {
    console.log('[MMKV setKey ERROR]', e);
    return false;
  }
};

// Generic Get

export const getKey = (key) => {
  try {
    return storage.getString(key);
  } catch (e) {
    console.log('[MMKV getKey ERROR]', e);
    return null;
  }
};

// Token helpers
export const setToken = (token) => setKey(TOKEN, token);
export const getToken = () => {
  const token = getKey(TOKEN);
  console.log('[MMKV getToken] Token:', token);
  return token;
};

// API Key
export const setApiKey = (key) => setKey(KEY, key);
export const getApiKey = () => getKey(KEY);

// Username
export const storeUsername = (username) => {
  const result = setKey(USERNAME, username);
  console.log('[MMKV storeUsername] Username stored:', username);
  return result;
};
export const getUsername = () => {
  const username = getKey(USERNAME);
  console.log('[MMKV getUsername] Username retrieved:', username);
  return username;
};

// Session clear

export const clearSession = () => {
  storage.delete(USERNAME);
  storage.delete(TOKEN);
  storage.delete(KEY);
  console.log('[MMKV clearSession] Session cleared:', {
    username: storage.getString(USERNAME),
    token: storage.getString(TOKEN),
    key: storage.getString(KEY),
  });
};
