// src/utils/ShowToast.js
import {ToastAndroid, Platform, Alert} from 'react-native';

export function showToast(message, duration = 'short') {
  if (Platform.OS === 'android') {
    ToastAndroid.show(message, duration === 'long' ? ToastAndroid.LONG : ToastAndroid.SHORT);
  } else {
    // For iOS, you can use a third-party library or fallback to Alert
    // For now, fallback to Alert
    // You can replace this with a custom iOS toast implementation
    Alert.alert('', message);
  }
}
