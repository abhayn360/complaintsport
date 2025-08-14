import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
  Image,
} from 'react-native';
import React, {useState} from 'react';
import {useNavigation} from '@react-navigation/native';
import RootLayout from '../../../layout/RootLayout';
import CommonHeader from '../../../components/CommonHeader';
import FormItem from '../../../components/FormItem';
import APIKit from '../../../global/APIKit';
import {showToast} from '../../../global/ShowToast';
import LinearGradient from 'react-native-linear-gradient';

export default function ChangePassword(props) {
  const navigation = useNavigation();
  const [loading, setLoading] = useState(false);
  const [formState, setFormState] = useState([
    {
      type: 'text',
      title: 'Current Password',
      code: 'currentPassword',
      placeholder: 'Enter your current password',
      secureText: 'password',
      value: '',
      error: '',
    },
    {
      type: 'text',
      title: 'New Password',
      code: 'newPassword',
      placeholder: 'Enter your new password',
      secureText: 'password',
      value: '',
      error: '',
    },
    {
      type: 'text',
      title: 'Confirm New Password',
      code: 'confirmPassword',
      placeholder: 'Confirm your new password',
      secureText: 'password',
      value: '',
      error: '',
    },
  ]);

  const handleChange = (code, value) => {
    setFormState(prevState =>
      prevState.map(item =>
        item.code === code ? {...item, value, error: ''} : item,
      ),
    );
  };

  const validateForm = () => {
    let isValid = true;
    let updatedForm = [...formState];

    // Check if any field is empty
    formState.forEach((field, index) => {
      if (!field.value.trim()) {
        updatedForm[index] = {
          ...field,
          error: `${field.title} is required`,
        };
        isValid = false;
      }
    });

    // Get field values
    const currentPassword = formState.find(
      f => f.code === 'currentPassword',
    )?.value;
    const newPassword = formState.find(f => f.code === 'newPassword')?.value;
    const confirmPassword = formState.find(
      f => f.code === 'confirmPassword',
    )?.value;

    // Check if new password and confirm password match
    if (newPassword && confirmPassword && newPassword !== confirmPassword) {
      const confirmIndex = updatedForm.findIndex(
        f => f.code === 'confirmPassword',
      );
      updatedForm[confirmIndex] = {
        ...updatedForm[confirmIndex],
        error: 'Passwords do not match',
      };
      isValid = false;
    }

    // Check if new password is same as current password
    if (currentPassword && newPassword && currentPassword === newPassword) {
      const newPasswordIndex = updatedForm.findIndex(
        f => f.code === 'newPassword',
      );
      updatedForm[newPasswordIndex] = {
        ...updatedForm[newPasswordIndex],
        error: 'New password cannot be the same as current password',
      };
      isValid = false;
    }

    setFormState(updatedForm);
    return isValid;
  };

  const handleSubmit = async () => {
    if (!validateForm()) {
      return;
    }

    setLoading(true);

    try {
      // Prepare payload
      const payload = {
        oldPassword: formState.find(f => f.code === 'currentPassword')?.value,
        newPassword: formState.find(f => f.code === 'newPassword')?.value,
        confirmPassword: formState.find(f => f.code === 'confirmPassword')
          ?.value,
      };

      // Call API
      const response = await APIKit.post('/update-password', payload);
      console.log('Change password response:', response);
      
      if (response.status) {
        setLoading(false);
        showToast('Password updated successfully');
        navigation.goBack();
      } else {
        handleApiError(response);
      }
    } catch (error) {
      setLoading(false);
      console.error('Change password error:', error);
      handleApiError(error.data);
    }
  };

  const handleApiError = response => {
    console.log('api error handling:', response);
    
    const errorCode = response?.code;
    let errorMessage = response?.error?.message || 'Failed to change password';
    let updatedForm = [...formState];

    switch (errorCode) {
      case 1000:
        // Update confirmPassword field with error
        const confirmIndex = updatedForm.findIndex(
          f => f.code === 'confirmPassword',
        );
        updatedForm[confirmIndex] = {
          ...updatedForm[confirmIndex],
          error: 'Password and Confirm Password are not same',
        };
        break;
      case 1011:
        // Update currentPassword field with error
        const currentIndex = updatedForm.findIndex(
          f => f.code === 'currentPassword',
        );
        updatedForm[currentIndex] = {
          ...updatedForm[currentIndex],
          error: 'Current password is incorrect',
        };
        break;
      case 1012:
        // Update newPassword field with error
        const newPasswordIndex = updatedForm.findIndex(
          f => f.code === 'newPassword',
        );
        updatedForm[newPasswordIndex] = {
          ...updatedForm[newPasswordIndex],
          error: 'New password cannot be the same as current password',
        };
        break;
      case 1006:
        showToast('No such user');
        break;
      default:
        showToast(errorMessage);
        break;
    }

    setFormState(updatedForm);
  };

  return (
    <RootLayout>
      <CommonHeader title="Change Password" />

      <ScrollView
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}>
        <View
          style={{
            paddingHorizontal: 24,
            alignItems: 'center',
          }}>
          <View style={styles.logoCircle}>
            <View style={styles.logoImageWrapper}>
              <Image
                source={require('../../../assets/image/transparent-logo.png')}
                style={styles.logoImage}
              />
            </View>
          </View>

          <Text style={styles.title}>Change Password</Text>
          <Text style={styles.subtitle}>Keep your account secure</Text>

          <Text style={styles.description}>
            Please enter your current password and choose a new secure password.
          </Text>
        </View>

        <View>
          {formState.map((field, index) => (
            <View key={index} style={styles.inputWrapper}>
              <FormItem
                type={field.type}
                title={field.title}
                code={field.code}
                placeholder={field.placeholder}
                value={field.value}
                password={field.secureText}
                error={field.error}
                onChangeData={handleChange}
                enabled={true}
                editable={true}
              />
            </View>
          ))}

          {loading ? (
            <View style={styles.loadingContainer}>
              <ActivityIndicator size="small" color="#4dabf7" />
            </View>
          ) : (
            <TouchableOpacity
              style={styles.buttonWrapper}
              onPress={handleSubmit}
              activeOpacity={0.85}>
              <LinearGradient
                colors={['#5C50D6', '#4C3FC9', '#3D33A8']}
                start={{x: 0, y: 0}}
                end={{x: 1, y: 0}}
                style={styles.gradientButton}>
                <Text style={styles.buttonText}>Update Password</Text>
              </LinearGradient>
            </TouchableOpacity>
          )}
        </View>
      </ScrollView>
    </RootLayout>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 24,
    paddingTop: 20,
    // alignItems: 'center',
    paddingBottom: 40,
    marginTop: '10%',
  },
  logoCircle: {
    padding: 20,
    borderRadius: 20,
    backgroundColor: 'rgba(17, 24, 39, 1)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 0.2,
    borderColor: '#3b82f6',
  },
  logoImageWrapper: {
    width: 30,
    height: 30,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 16,
  },
  logoImage: {
    width: 75,
    height: 75,
    resizeMode: 'contain',
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginTop: 16,
    color: '#FFFFFF',
  },
  subtitle: {
    fontSize: 13,
    color: '#94A3B8',
    marginTop: 5,
    marginBottom: 20,
  },
  description: {
    fontSize: 13,
    textAlign: 'center',
    marginBottom: 25,
    color: '#CBD5E1',
  },
  inputWrapper: {
    width: '100%',
    marginBottom: 20,
  },
  label: {
    color: '#FFFFFF',
    fontSize: 13,
    marginBottom: 8,
  },
  inputContainer: {
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 5,
    backgroundColor: '#1E293B',
  },
  input: {
    fontSize: 14,
    color: '#FFFFFF',
    paddingVertical: 10,
  },
  errorText: {
    color: '#ef4444',
    fontSize: 12,
    marginTop: 4,
    marginLeft: 4,
  },
  buttonWrapper: {
    width: '100%',
    marginTop: 10,
    shadowColor: '#3B82F6',
    shadowOffset: {width: 0, height: 6},
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  gradientButton: {
    width: '100%',
    alignItems: 'center',
    borderRadius: 8,
    paddingVertical: 14,
  },
  buttonText: {
    color: '#FFFFFF',
    fontWeight: '600',
    fontSize: 15,
  },
  loadingContainer: {
    width: '100%',
    alignItems: 'center',
    marginVertical: 15,
  },
  logoImage: {
    width: 75,
    height: 75,
    resizeMode: 'contain',
  },
});
