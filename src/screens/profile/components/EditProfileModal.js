import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TouchableWithoutFeedback,
  Image,
  Modal,
  Platform,
  ActivityIndicator,
} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import LinearGradient from 'react-native-linear-gradient';
import FormItem from '../../../components/FormItem';
import {showToast} from '../../../global/ShowToast';
import {launchCamera, launchImageLibrary} from 'react-native-image-picker';
import UploadService from '../../../global/UploadService';

const primaryColor = '#4dabf7';

export default function EditProfileModal({visible, onClose, userData}) {
  const navigation = useNavigation();
  const [loading, setLoading] = useState(false);
  const [profileImage, setProfileImage] = useState(null);

  const genderOptions = [
    {label: 'Male', value: 'male'},
    {label: 'Female', value: 'female'},
    {label: 'Other', value: 'other'},
  ];

  console.log('EditProfileModal userData:', userData);

  const initialFormState = [
    {
      type: 'text',
      title: 'Username',
      placeholder: 'Enter your username',
      code: 'username',
      value: userData?.username || '',
      error: '',
    },
    {
      type: 'text',
      title: 'Name',
      placeholder: 'Enter your full name',
      code: 'fullname',
      value: userData?.fullname || '',
      error: '',
    },
    {
      type: 'select',
      title: 'Gender',
      placeholder: 'Select gender',
      code: 'gender',
      value: userData?.gender || '',
      options: genderOptions.map(item => ({
        title: item.label,
        value: item.value,
      })),
      error: '',
    },
    {
      type: 'text',
      title: 'Email Address',
      placeholder: 'Enter your email address',
      code: 'email',
      value: userData?.email || '',
      error: '',
    },
    {
      type: 'number',
      title: 'Phone',
      placeholder: 'Enter your phone number',
      code: 'phone',
      value: userData?.phone || '',
      error: '',
    },
  ];

  const [formState, setFormState] = useState(initialFormState);

  useEffect(() => {
    if (visible && userData) {
      // Reset form state with user data when modal becomes visible
      setFormState(
        initialFormState.map(field => ({
          ...field,
          value: userData[field.code] || '',
          error: '',
        })),
      );
      // Reset profile image when modal opens
      setProfileImage(null);
    }
  }, [visible, userData]);

  const handleChange = (code, value) => {
    setFormState(
      formState.map(field =>
        field.code === code ? {...field, value, error: ''} : field,
      ),
    );
  };

  const validateForm = () => {
    let isValid = true;
    const updatedFormState = formState.map(field => {
      let error = '';
      if (!field.value && field.code !== 'phone') {
        error = `${field.title} is required`;
        isValid = false;
      }

      if (field.code === 'email' && field.value) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(field.value)) {
          error = 'Please enter a valid email address';
          isValid = false;
        }
      }

      return {...field, error};
    });

    setFormState(updatedFormState);
    return isValid;
  };

  const handlePickImage = () => {
    launchImageLibrary(
      {
        mediaType: 'photo',
        quality: 0.8,
      },
      response => {
        if (response.didCancel) return;
        if (response.errorCode) {
          showToast(response.errorMessage || 'Error selecting image');
          return;
        }

        const asset = response.assets?.[0];

        if (asset && asset.uri) {
          // Validate image type
          const allowedTypes = ['image/jpeg', 'image/png', 'image/gif'];
          const fileType = asset.type?.toLowerCase();

          if (!allowedTypes.includes(fileType)) {
            showToast('Invalid file type. Allowed types: JPEG, PNG, GIF');
            return;
          }

          // Validate file size (5MB = 5 * 1024 * 1024 bytes)
          const maxSize = 5 * 1024 * 1024; // 5MB in bytes
          if (asset.fileSize && asset.fileSize > maxSize) {
            showToast('File size too large. Maximum allowed: 5MB');
            return;
          }

          setProfileImage(asset);
        }
      },
    );
  };

  const handleTakePhoto = () => {
    launchCamera(
      {
        mediaType: 'photo',
        quality: 0.8,
      },
      response => {
        if (response.didCancel) return;
        if (response.errorCode) {
          showToast(response.errorMessage || 'Error capturing image');
          return;
        }

        const asset = response.assets?.[0];
        console.log('asset:', asset);
        if (asset && asset.uri) {
          // Validate image type
          const allowedTypes = [
            'image/jpeg',
            'image/png',
            'image/gif',
            'image/jpg',
          ];
          const fileType = asset.type?.toLowerCase();

          if (!allowedTypes.includes(fileType)) {
            showToast('Invalid file type. Allowed types: JPEG, PNG, GIF');
            return;
          }

          // Validate file size (5MB = 5 * 1024 * 1024 bytes)
          const maxSize = 5 * 1024 * 1024; // 5MB in bytes
          if (asset.fileSize && asset.fileSize > maxSize) {
            showToast('File size too large. Maximum allowed: 5MB');
            return;
          }

          setProfileImage(asset);
        }
      },
    );
  };

  const handleUpdateProfile = async () => {
    if (!validateForm()) return;

    setLoading(true);

    try {
      // Create form data for API request
      const formData = new FormData();

      // Add form fields
      formState.forEach(field => {
        if (field.code === 'fullname') {
          formData.append('name', field.value); // send as 'name'
        } else {
          formData.append(field.code, field.value);
        }
      });

      // Add profile image if selected
      if (profileImage) {
        formData.append('file', {
          uri: profileImage.uri,
          type: profileImage.type || 'image/jpeg',
          name: profileImage.fileName || 'profile.jpg',
        });
      }

      console.log('Updating profile with data:', formData);

      // Call API to update profile
      const response = await UploadService.post('/update-profile', formData);
      console.log('update profile response:', response);

      if (response?.status) {
        showToast('Profile updated successfully');
        onClose(true); // Close modal and indicate successful update
      } else {
        showToast(response?.message || 'Failed to update profile');
      }
    } catch (error) {
      console.error('Update profile error:', error);

      // Handle specific error codes
      const errorCode = error?.data?.code;
      if (errorCode === 1001) {
        showToast('Email already in use');
      } else if (errorCode === 1002) {
        showToast('Username already in use');
      } else {
        showToast(error?.message || 'Failed to update profile');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent={true}
      onRequestClose={() => onClose(false)}>
      <TouchableWithoutFeedback onPress={() => onClose(false)}>
        <View style={styles.modalContainer}>
          {/* Backdrop for dismissing modal */}
          <TouchableOpacity
            style={styles.backdrop}
            activeOpacity={1}
            onPress={() => onClose(false)}
          />

          <TouchableWithoutFeedback onPress={() => {}}>
            <View style={styles.modalContent}>
              {/* Swipe indicator */}
              <View style={styles.swipeIndicatorContainer}>
                <View style={styles.swipeIndicator} />
              </View>

              {/* <View style={styles.header}>
                <Text style={styles.headerText}>Edit Profile</Text>
                <TouchableOpacity
                  style={styles.closeButton}
                  onPress={() => onClose(false)}>
                  <Text style={styles.closeButtonText}>✕</Text>
                </TouchableOpacity>
              </View> */}
              <ScrollView
                style={styles.scrollView}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.scrollContent}>
                {/* Form Fields - Now first to start from bottom */}
                <View style={styles.formContainer}>
                  {formState.map((field, index) => (
                    <View key={index} style={styles.inputWrapper}>
                      <FormItem
                        type={field.type}
                        title={field.title}
                        code={field.code}
                        placeholder={field.placeholder}
                        value={field.value}
                        options={field.options}
                        error={field.error}
                        onChangeData={handleChange}
                        enabled={true}
                        editable={true}
                      />
                    </View>
                  ))}
                </View>

                {/* Profile Image Section - Now after form */}
                <View style={styles.imageSection}>
                  <View style={styles.profileImageContainer}>
                    {profileImage ? (
                      <Image
                        source={{uri: profileImage.uri}}
                        style={styles.profileImage}
                      />
                    ) : userData?.profileImage ? (
                      <Image
                        source={{uri: userData.profileImage}}
                        style={styles.profileImage}
                      />
                    ) : (
                      <Image
                        source={require('../../../assets/image/young_avatar.jpg')}
                        style={styles.profileImage}
                      />
                    )}
                  </View>

                  <View style={styles.imageButtonsContainer}>
                    <TouchableOpacity
                      style={styles.imageButton}
                      onPress={handlePickImage}>
                      <Text style={styles.imageButtonText}>Gallery</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                      style={styles.imageButton}
                      onPress={handleTakePhoto}>
                      <Text style={styles.imageButtonText}>Camera</Text>
                    </TouchableOpacity>
                  </View>

                  <Text style={styles.imageHelpText}>
                    Allowed: JPEG, PNG, GIF • Max: 5MB
                  </Text>
                </View>
              </ScrollView>

              {/* Action Buttons */}
              <View style={styles.buttonContainer}>
                <TouchableOpacity
                  style={styles.cancelButton}
                  onPress={() => onClose(false)}
                  disabled={loading}>
                  <Text style={styles.cancelButtonText}>Cancel</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  onPress={handleUpdateProfile}
                  disabled={loading}
                  activeOpacity={0.85}
                  style={styles.updateButtonWrapper}>
                  <LinearGradient
                    colors={['#5C50D6', '#4C3FC9', '#3D33A8']}
                    start={{x: 0, y: 0}}
                    end={{x: 1, y: 0}}
                    style={styles.updateButton}>
                    {loading ? (
                      <ActivityIndicator size="small" color="#fff" />
                    ) : (
                      <Text style={styles.updateButtonText}>
                        Update Profile
                      </Text>
                    )}
                  </LinearGradient>
                </TouchableOpacity>
              </View>
            </View>
          </TouchableWithoutFeedback>
        </View>
      </TouchableWithoutFeedback>
    </Modal>
  );
}

const styles = StyleSheet.create({
  modalContainer: {
    flex: 1,
    justifyContent: 'flex-end',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
  },
  modalContent: {
    width: '100%',
    maxHeight: '75%',
    backgroundColor: '#0A0F1C',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(77, 171, 247, 0.3)',
    shadowColor: '#4dabf7',
    shadowOffset: {width: 0, height: -3},
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 12,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 14,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(77, 171, 247, 0.2)',
    backgroundColor: 'rgba(77, 171, 247, 0.05)',
  },
  headerText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
    letterSpacing: 0.3,
  },
  closeButton: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  closeButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  backdrop: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'transparent',
  },
  swipeIndicatorContainer: {
    width: '100%',
    alignItems: 'center',
    paddingTop: 8,
  },
  swipeIndicator: {
    width: 40,
    height: 4,
    backgroundColor: 'rgba(255, 255, 255, 0.4)',
    borderRadius: 2,
  },
  scrollView: {
    maxHeight: '100%',
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 20,
    flexDirection: 'column-reverse',
    justifyContent: 'flex-end',
  },
  imageSection: {
    alignItems: 'center',
    marginTop: 16,
    paddingTop: 8,
  },
  profileImageContainer: {
    width: 90,
    height: 90,
    borderRadius: 45,
    overflow: 'hidden',
    borderWidth: 2,
    borderColor: primaryColor,
    marginBottom: 12,
    shadowColor: primaryColor,
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.2,
    shadowRadius: 3,
    elevation: 4,
  },
  profileImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  imageButtonsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 10,
  },
  imageButton: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    backgroundColor: 'rgba(77, 171, 247, 0.15)',
    borderRadius: 20,
    marginHorizontal: 8,
    borderWidth: 1,
    borderColor: 'rgba(77, 171, 247, 0.3)',
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  imageButtonText: {
    color: primaryColor,
    fontSize: 14,
    fontWeight: '500',
  },
  imageHelpText: {
    color: '#94a3b8',
    fontSize: 11,
    textAlign: 'center',
    marginTop: 6,
    fontStyle: 'italic',
  },
  formContainer: {
    marginBottom: 12,
    marginTop: '5%',
  },
  inputWrapper: {
    marginBottom: 2,
    marginHorizontal: 10,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 16,
    paddingBottom: Platform.OS === 'ios' ? 24 : 16,
    backgroundColor: 'rgba(10, 15, 28, 0.95)',
  },
  cancelButton: {
    flex: 1,
    paddingVertical: 12,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: 'rgba(255, 59, 48, 0.6)',
    marginRight: 8,
    backgroundColor: 'rgba(255, 59, 48, 0.08)',
  },
  cancelButtonText: {
    color: 'rgba(255, 59, 48, 0.9)',
    fontSize: 16,
    fontWeight: '600',
  },
  updateButtonWrapper: {
    flex: 1,
    borderRadius: 10,
    overflow: 'hidden',
    shadowColor: '#3b82f6',
    shadowOffset: {width: 0, height: 3},
    shadowOpacity: 0.4,
    shadowRadius: 5,
    elevation: 5,
    marginLeft: 8,
  },
  updateButton: {
    width: '100%',
    paddingVertical: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  updateButtonText: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '600',
    letterSpacing: 0.2,
  },
});
