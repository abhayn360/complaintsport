import { storage } from '../global/mmkvStorage/Storage';

import * as Constants from '../global/Constants';

export const getStorage = () => Storage;

export const getConstants = () => Constants;

export const getApiKey = async () => {
  const storedKey = storage.getApiKey ? storage.getApiKey() : null;
  if (storedKey) {
    return storedKey;
  }

  console.log('[getApiKey] Using fallback key from constants');
  return Constants.API_KEY;
};
