import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
  useColorScheme,
  ScrollView,
  Image,
} from 'react-native';
import UploadService from '../../global/UploadService';
import {launchCamera, launchImageLibrary} from 'react-native-image-picker';
import {useNavigation, useTheme} from '@react-navigation/native';
import LinearGradient from 'react-native-linear-gradient';
import CommonHeader from '../../components/CommonHeader';
import SvgIcons from '../../assets/icons/SvgIcons';
import RootLayout from '../../layout/RootLayout';
import FormItem from '../../components/FormItem';
import ShimmerText from '../../components/ShimmerText';
import { showToast } from '../../global/ShowToast';

export default function UploadImage() {
  const {colors} = useTheme();
  const scheme = useColorScheme();
  const isDarkMode = scheme === 'dark';
  const navigation = useNavigation();
  const [scanning, setScanning] = useState(false);

  const [uploadImage, setUploadImage] = useState(null);

  const studyOptions = [
    {label: 'Chest X-ray', value: 1},
    {label: 'CT Scan', value: 2},
    {label: 'MRI', value: 3},
    {label: 'Ultrasound', value: 4},
    {label: 'Mammography', value: 5},
  ];

  const skinType = [
    {label: 'Very fair skin (always burns, never tans)', value: 1},
    {label: 'Fair skin (usually burns, tans minimally)', value: 2},
    {label: 'Medium skin (sometimes burns, tans uniformly)', value: 3},
    {label: 'Olive skin (burns minimally, always tans well)', value: 4},
    {label: 'Brown skin (rarely burns, tans profusely)', value: 5},
    {label: 'Dark brown/black skin (never burns, always tans darkly)', value: 6},

    //  payload : fitzpatrickskin_type
  ]

  const bodySite = [
    {label: "Head", value: "head"},
    {label: "Neck", value: "neck"},
    {label: "Chest", value: "chest"},
    {label: "Abdomen", value: "abdomen"},
    {label: "Back", value: "back"},
    {label: "Upper Arms", value: "upper_arms"},
    {label: "Forearms", value: "forearms"},
    {label: "Hands", value: "hands"},
    {label: "Thighs", value: "thighs"},
    {label: "Lower Legs", value: "lower_legs"},
    {label: "Feet", value: "feet"},
    {label: "Genitalia", value: "genitalia"},
    {label: "Buttocks", value: "buttocks"},
    {label: "Unknown", value: "unknown"},

    // payload : body_site
  ];

  const localization = [
    {label: "Upper Extremity", value: "upper_extremity"},
    {label: "Lower Extremity", value: "lower_extremity"},
    {label: "Trunk", value: "trunk"},
    {label: "Face", value: "face"},
    {label: "Hand", value: "hand"},
    {label: "Foot", value: "foot"},
    {label: "Nail", value: "nail"},
    {label: "Scalp", value: "scalp"}
  ]

  const dataset = [
    {label: "SCIN", value: "scin"},
    {label: "HAM10000", value: "ham10000"},
    {label: "ISIC", value: "isic"},
    {label: "Other", value: "other"}
  ]

  const conditionSymptoms = [
    {label: "Condition Symptoms 0", value: 1},
    {label: "Condition Symptoms 1", value: 0},
    {label: "Condition Symptoms 2", value: 1},
    {label: "Condition Symptoms 3", value: 0},
    {label: "Condition Symptoms 4", value: 1},
    {label: "Condition Symptoms 5", value: 0},
    {label: "Condition Symptoms 6", value: 0},
    {label: "Condition Symptoms 7", value: 1},
    {label: "Condition Symptoms 8", value: 0},
    {label: "Condition Symptoms 9", value: 0},
    {label: "Condition Symptoms 10", value: 1},
    {label: "Condition Symptoms 11", value: 0},
    {label: "Condition Symptoms 12", value: 0},
    {label: "Condition Symptoms 13", value: 1},
    {label: "Condition Symptoms 14", value: 0},
    {label: "Condition Symptoms 15", value: 0},
    {label: "Condition Symptoms 16", value: 0},
    {label: "Condition Symptoms 17", value: 1},
    {label: "Condition Symptoms 18", value: 0},
    {label: "Condition Symptoms 19", value: 0}
  ]

  const initialFormState = [
    {
      type: 'text',
      placeholder: 'Enter patient name',
      title: 'Patient Name',
      code: 'patientName',
      value: '',
      editable: true,
    },
    {
      type: 'number',
      placeholder: 'Enter patient age',
      title: 'Patient Age',
      code: 'patientAge',
      value: '',
      editable: true,
    },
    {
      type: 'select',
      placeholder: 'Select study type',
      enabled: true,
      title: 'Study Type',
      code: 'studyType',
      value: '',
      options: studyOptions.map(item => ({
        title: item.label,
        value: item.value,
      })),
      editable: true,
    },
    {
      type: 'select',
      placeholder: 'Select skin type',
      enabled: true,
      title: 'Skin Type',
      code: 'skinType',
      value: '',
      options: skinType.map(item => ({
        title: item.label,
        value: item.value,
      })),
      editable: true,
    },
    {
      type: 'select',
      placeholder: 'Select body site',
      enabled: true,
      title: 'Body Site',
      code: 'bodySite',
      value: '',
      options: bodySite.map(item => ({
        title: item.label,
        value: item.value,
      })),
      editable: true,
    },
    {
      type: 'select',
      placeholder: 'Select localization',
      enabled: true,
      title: 'Localization',
      code: 'localization',
      value: '',
      options: localization.map(item => ({
        title: item.label,
        value: item.value,
      })),
      editable: true,
    },
    {
      type: 'select',
      placeholder: 'Select dataset',
      enabled: true,
      title: 'Dataset',
      code: 'dataset',
      value: '',
      options: dataset.map(item => ({
        title: item.label,
        value: item.value,
      })),
      editable: true,
    },
    // {
    //   type: 'select',
    //   placeholder: 'Select condition symptoms',
    //   enabled: true,
    //   title: 'Condition Symptoms',
    //   code: 'conditionSymptoms',
    //   value: '',
    //   options: conditionSymptoms.map(item => ({
    //     title: item.label,
    //     value: item.value,
    //   })),
    //   editable: true,
    // },
    {
      type: 'text',
      placeholder: 'Enter additional notes',
      title: 'Additional Notes',
      code: 'additionalNotes',
      value: '',
      editable: true,
    },
  ];

  const [formItem, setFormItem] = useState(initialFormState);

  const handleCamera = () => {
    launchCamera(
      {
        mediaType: 'photo',
        cameraType: 'back',
        quality: 0.8,
      },
      response => {
        console.log('Camera response:', response);
        if (response.didCancel) return;
        if (response.errorCode) {
          Alert.alert('Camera error', response.errorMessage || 'Unknown error');
        } else {
          const asset = response.assets?.[0];
          if (asset && asset.uri) {
            console.log('Camera image selected:', asset);
            setUploadImage(asset);
          } else {
            console.warn('No valid image from camera');
          }
        }
      },
    );
  };  

  const handleGallery = () => {
    launchImageLibrary(
      {
        mediaType: 'photo',
        // quality: 0.8,
      },
      response => {
        console.log('Gallery response:', response);
        if (response.didCancel) return;
        if (response.errorCode) {
          Alert.alert(
            'Gallery error',
            response.errorMessage || 'Unknown error',
          );
        } else {
          const asset = response.assets?.[0];
          if (asset && asset.uri) {
            console.log('Gallery image selected:', asset);
            setUploadImage(asset);
          } else {
            console.warn('No valid image from gallery');
          }
        }
      },
    );
  };

  useEffect(() => {
    console.log('formItem value changes', formItem);
    
  }, [formItem])

  const handleChange = (code, val) => {
    setFormItem(prevFormItem =>
      prevFormItem.map(item =>
        item.code === code ? { ...item, value: val } : item
      )
    );
  };

  // Remove uploaded image
  const handleRemoveImage = () => {
    setUploadImage(null);
    setScanning(false); // This will reset the button to 'Start Analysis'
  };
  console.log(uploadImage, 'uploadImage is null');

  // Start Analysis API call
  const handleStartAnalysis = async () => {
    if (!uploadImage) {
      showToast('Please upload an image first.');
      return;
    }

    const allowedMimeTypes = [
      'image/png',
      'image/jpeg',
      'image/jpg',
      'image/bmp',
      'image/gif',
      'image/tiff',
    ];
    const allowedExtensions = [
      '.png',
      '.jpg',
      '.jpeg',
      '.bmp',
      '.gif',
      '.tiff',
    ];

    const fileType = uploadImage.type?.toLowerCase() || '';
    const fileName = uploadImage.fileName?.toLowerCase() || '';

    // Check MIME type and extension
    const isValidMime = allowedMimeTypes.includes(fileType);
    const isValidExtension = allowedExtensions.some(ext =>
      fileName.endsWith(ext),
    );

    if (!isValidMime && !isValidExtension) {
      showToast('Invalid file type. Please use JPG, PNG, GIF, BMP, or TIFF.');
      return;
    }

    console.log('Starting analysis with:', uploadImage);
    setScanning(true);

    setTimeout(async () => {
      try {
        // Create params with form data
        const params = new FormData();
        params.append('file', {
          uri: uploadImage.uri,
          type: fileType || 'image/jpeg',
          name: uploadImage.fileName || 'image.jpg',
        });

        // Map formItem values to API keys
        const formMap = {
          sex: '',
          age: '',
          fitzpatrick_skin_type: '',
          body_site: '',
          localization: '',
          dataset: '',
        };
        formItem.forEach(item => {
          console.log('itemmmmmmmmmmm', item);
          
          switch (item.code) {
            case 'sex':
              formMap.sex = item.value;
              break;
            case 'patientAge':
              formMap.age = item.value;
              break;
            case 'skinType':
              formMap.fitzpatrick_skin_type = item.value;
              break;
            case 'bodySite':
              formMap.body_site = item.value;
              break;
            case 'localization':
              formMap.localization = item.value;
              break;
            case 'dataset':
              formMap.dataset = item.value;
              break;
            default:
              break;
          }
        });

        // Append mapped values to params
        params.append('sex', formMap.sex);
        params.append('age', formMap.age);
        params.append('fitzpatrick_skin_type', formMap.fitzpatrick_skin_type);
        params.append('body_site', formMap.body_site);
        params.append('localization', formMap.localization);
        params.append('dataset', formMap.dataset);

        console.log('params.append', params);
        
        // Make API call using UploadService
        const result = await UploadService.post('/predict', params);
        console.log('Analysis API response:', result);

        if (result.success) {
          navigation.navigate('analysis-result', {result});
        } else {
          showToast(result.message || 'Image analysis failed.');
        }
      } catch (error) {
        console.error('Analysis error:', error);
        showToast(error.message || 'Failed to analyze image.', 'long');
      } finally {
        setScanning(false);
      }
    }, 2000);
  };

  return (
    <RootLayout>
      <CommonHeader title="Upload Image" showLogout />
      <ScrollView
        contentContainerStyle={{flexGrow: 1, paddingBottom: 40}}
        showsVerticalScrollIndicator={false}>
        <View style={styles.container}>
          <View style={styles.card}>
            <Text style={styles.title}>
              Upload Image
            </Text>
            <Text style={styles.subtitle}>
              Please upload or capture an image for analysis
            </Text>

            <View style={styles.uploadOptionsContainer}>
              <TouchableOpacity 
                style={styles.uploadOption} 
                onPress={handleCamera}
                activeOpacity={0.7}>
                <View style={styles.iconCircle}>
                  <SvgIcons icon={'camera'} size={30} fill={'#3b82f6'} />
                </View>
                <Text style={styles.optionTitle}>Camera</Text>
                <Text style={styles.optionSubtitle}>Take a new photo</Text>
              </TouchableOpacity>

              <TouchableOpacity 
                style={styles.uploadOption} 
                onPress={handleGallery}
                activeOpacity={0.7}>
                <View style={styles.iconCircle}>
                  <SvgIcons icon={'upload'} size={30} fill={'#3b82f6'} />
                </View>
                <Text style={styles.optionTitle}>Gallery</Text>
                <Text style={styles.optionSubtitle}>Choose existing photo</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.fileInfoContainer}>
              <SvgIcons icon={'info'} size={16} fill={'#3b82f680'} />
              <Text style={styles.fileInfoText}>
                JPG, PNG, GIF, BMP, TIFF • Max 15MB
              </Text>
            </View>
          </View>
        </View>

        {/* Modal-like view for uploaded image */}
        {uploadImage && (
          <View style={styles.uploadedImageContainer}>
            <View style={styles.uploadedImageContent}>
              <View style={styles.imagePreviewWrapper}>
                <Image
                  source={{uri: uploadImage.uri}}
                  style={styles.imagePreview}
                />
              </View>
              <View style={styles.imageInfoContainer}>
                <View style={styles.statusContainer}>
                  <SvgIcons icon="checkCircle" size={18} fill="#4ade80" style={styles.statusIcon} />
                  <Text style={styles.statusText}>Ready for analysis</Text>
                </View>
                <Text style={styles.imageInfoText}>
                  {uploadImage.fileName || 'Selected image'}
                </Text>
                <TouchableOpacity
                  onPress={handleRemoveImage}
                  style={styles.removeButton}>
                  <SvgIcons icon="trash" size={14} fill="#ef4444" style={{marginRight: 4}} />
                  <Text style={styles.removeButtonText}>Remove</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        )}

        <View style={styles.formContainer}>
          <View style={styles.formHeader}>
            <View style={styles.formTitleContainer}>
              <SvgIcons icon={'user'} size={18} fill={'#3b82f6'} style={styles.formTitleIcon} />
              <Text style={styles.formTitle}>
                Patient Information
              </Text>
            </View>
            <View style={styles.optionalBadge}>
              <Text style={styles.optionalBadgeText}>
                Optional
              </Text>
            </View>
          </View>

          <ScrollView
            contentContainerStyle={styles.formScrollContent}>
            <View style={styles.formFieldsContainer}>
              {formItem.map((item, index) => (
                <View key={item.code} style={styles.formFieldWrapper}>
                  <FormItem
                    type={item.type}
                    code={item.code}
                    title={item.title}
                    placeholder={item.placeholder}
                    value={item.value}
                    options={item.options}
                    enabled={true}
                    editable={true}
                    onChangeData={(code, val) => handleChange(code, val)}
                  />
                </View>
              ))}
            </View>
          </ScrollView>
        </View>
      </ScrollView>

      {/* Start Analysis Button or Scanning Animation */}
      {uploadImage && (
        <View style={styles.analysisButtonContainer}>
          {scanning ? (
            <LinearGradient
              colors={['#5C50D6', '#4C3FC9', '#3D33A8']}
              start={{x: 0, y: 0}}
              end={{x: 1, y: 0}}
              style={styles.analysingGradient}>
              <SvgIcons
                icon="analysis"
                size={22}
                fill={'#ffffff'}
                style={{marginRight: 10}}
              />
              <ShimmerText
                text="Analyzing image..."
                style={styles.analysingText}
              />
            </LinearGradient>
          ) : (
            <TouchableOpacity
              activeOpacity={0.85}
              style={styles.analysisButton}
              onPress={() => handleStartAnalysis()}>
              <LinearGradient
                colors={['#5C50D6', '#4C3FC9', '#3D33A8']}
                start={{x: 0, y: 0}}
                end={{x: 1, y: 0}}
                style={styles.gradientButton}>
                <SvgIcons
                  icon="analysis"
                  size={20}
                  fill="#fff"
                  style={{marginRight: 8}}
                />
                <Text style={styles.analysisBtnText}>Start Analysis</Text>
              </LinearGradient>
            </TouchableOpacity>
          )}
        </View>
      )}
    </RootLayout>
  );
}

const styles = StyleSheet.create({
  // Container styles
  container: {
    alignItems: 'center',
    paddingVertical: 15,
  },
  card: {
    width: '92%',
    padding: 25,
    alignItems: 'center',
    borderRadius: 20,
    backgroundColor: 'rgba(30, 41, 59, 0.5)',
    // borderWidth: 1,
    borderColor: 'rgba(59, 130, 246, 0.15)',
    elevation: 2,
  },
  
  // Title and text styles
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: '#fff',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: '#94a3b8',
    marginBottom: 20,
    textAlign: 'center',
  },
  
  // Upload options
  uploadOptionsContainer: {
    flexDirection: 'row',
    marginTop: 15,
    marginBottom: 15,
    width: '100%',
    justifyContent: 'space-around',
  },
  uploadOption: {
    width: '45%',
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
    backgroundColor: 'rgba(30, 41, 59, 0.7)',
    borderWidth: 1,
    borderColor: 'rgba(59, 130, 246, 0.2)',
  },
  iconCircle: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: 'rgba(59, 130, 246, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  optionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 4,
  },
  optionSubtitle: {
    fontSize: 12,
    color: '#94a3b8',
    textAlign: 'center',
  },
  
  // File info
  fileInfoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 16,
  },
  fileInfoText: {
    fontSize: 12,
    color: '#94a3b8',
    marginLeft: 6,
  },
  
  // Uploaded image
  uploadedImageContainer: {
    marginHorizontal: 15,
    marginVertical: 15,
    borderRadius: 16,
    backgroundColor: 'rgba(30, 41, 59, 0.6)',
    borderWidth: 1,
    borderColor: 'rgba(59, 130, 246, 0.2)',
    elevation: 2,
  },
  uploadedImageContent: {
    flexDirection: 'row',
    padding: 15,
    alignItems: 'center',
  },
  imagePreviewWrapper: {
    borderRadius: 12,
    overflow: 'hidden',
    borderWidth: 2,
    borderColor: 'rgba(59, 130, 246, 0.3)',
  },
  imagePreview: {
    width: 100,
    height: 100,
    resizeMode: 'cover',
  },
  imageInfoContainer: {
    flex: 1,
    marginLeft: 15,
  },
  statusContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 5,
  },
  statusIcon: {
    marginRight: 6,
  },
  statusText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
  },
  imageInfoText: {
    fontSize: 12,
    color: '#94a3b8',
    marginBottom: 10,
  },
  removeButton: {
    backgroundColor: 'rgba(239, 68, 68, 0.2)',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 8,
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
  },
  removeButtonText: {
    color: '#ef4444',
    fontSize: 12,
    fontWeight: '600',
  },
  
  // Form styles
  formContainer: {
    marginHorizontal: 15,
    marginTop: 5,
    marginBottom: 20,
    borderRadius: 16,
    backgroundColor: 'rgba(30, 41, 59, 0.5)',
    // borderWidth: 1,
    borderColor: 'rgba(59, 130, 246, 0.15)',
    paddingBottom: 15,
  },
  formHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(59, 130, 246, 0.1)',
  },
  formTitleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  formTitleIcon: {
    marginRight: 8,
  },
  formTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#fff',
  },
  optionalBadge: {
    paddingVertical: 4,
    paddingHorizontal: 10,
    backgroundColor: 'rgba(59, 130, 246, 0.15)',
    borderRadius: 8,
  },
  optionalBadgeText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#3b82f6',
  },
  formScrollContent: {
    paddingHorizontal: 16,
    paddingTop: 15,
  },
  formFieldsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  formFieldWrapper: {
    width: '48%',
    marginBottom: 16,
  },
  
  // Analysis button
  analysisButtonContainer: {
    paddingHorizontal: 20,
    marginTop: 15,
    marginBottom: 30,
  },
  analysisButton: {
    borderRadius: 12,
    overflow: 'hidden',
    width: '100%',
    elevation: 4,
  },
  gradientButton: {
    paddingVertical: 16,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 12,
    flexDirection: 'row',
  },
  analysisBtnText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 17,
    letterSpacing: 0.5,
  },
  analysingGradient: {
    borderRadius: 12,
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    elevation: 4,
  },
  analysingText: {
    color: '#ffffff',
    fontSize: 17,
    fontWeight: '600',
    letterSpacing: 0.5,
  },
});
