import React, {useRef, useEffect} from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  FlatList,
  Animated,
  useColorScheme,
} from 'react-native';
import RootLayout from '../../layout/RootLayout';
import CommonHeader from '../../components/CommonHeader';
import SvgIcons from '../../assets/icons/SvgIcons';
import CircularPieBar from '../../components/CircularPieBar';

export default function AnalysisResults({route}) {
  const data = route?.params?.result;
  console.log('DATA ANALYSIS RESULTS', data);
  const scheme = useColorScheme();

  const confidenceLabel = () => {
    const confidenceStr = data?.prediction?.combined_percentage || data?.prediction?.confidence_percentage || '0%';
    const confidence = parseFloat(confidenceStr.replace('%', '')) || 0;

    if (confidence >= 70) {
      return 'High Confidence';
    } else if (confidence >= 40) {
      return 'Moderate Confidence';
    } else {
      return 'Low Confidence';
    }
  };

  const translateY = useRef(new Animated.Value(40)).current;

  useEffect(() => {
    Animated.timing(translateY, {
      toValue: 0,
      duration: 900,
      useNativeDriver: true,
    }).start();
  }, []);

  return (
    <RootLayout>
      <CommonHeader title="Analysis Results" showLogout />
      <ScrollView
        style={[
          styles.container,
          {
            // backgroundColor: scheme === 'dark' ? '#000000' : '#fff',
            backgroundColor: '#00000090',
          },
        ]}
        contentContainerStyle={styles.content}>
        {/* Analysis Warning */}
        <View style={styles.warningBox}>
          <View style={{flexDirection: 'row', alignItems: 'flex-start'}}>
            <SvgIcons icon={'warning-icon'} size={22} fill={'#FFA500'} />
            <View style={{flex: 1, paddingLeft: 6}}>
              <Text
                style={[
                  styles.warningTitle,
                  {
                    // color: scheme === 'dark' ? '#fff' : '#000',
                    color: '#fff',
                  },
                ]}>
                Analysis Note
              </Text>
              <Text
                style={[
                  styles.warningText,
                  {
                    // color: scheme === 'dark' ? '#ccc' : '#444',
                    color: '#ccc',
                  },
                ]}>
                {data?.prediction?.warning || 'This analysis uses advanced AI technology for medical research purposes.'}
              </Text>
            </View>
          </View>
        </View>

        {/* Analysis Results */}
        <View style={styles.resultBox}>
          <Text
            style={[
              styles.sectionTitle,
              {
                // color: scheme === 'dark' ? '#fff' : '#000',
                color: '#fff',
              },
            ]}>
            Analysis Results
          </Text>

          <View style={styles.diagnosisBox}>
            <Text
              style={[
                styles.diagnosisTitle,
                {
                  // color: scheme === 'dark' ? '#e8e8e8' : '#000',
                  color: '#fff',
                },
              ]}>
              {data?.prediction?.disease || data?.prediction?.legacy?.predicted_class
                ? (data?.prediction?.disease || data.prediction.legacy?.predicted_class)
                    .split('_')
                    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
                    .join(' ')
                : ''}
            </Text>
            <View style={styles.confidenceRow}>
              <Text
                style={[
                  styles.confidenceText,
                  {
                    // color: scheme === 'dark' ? 'gray' : '#444',
                    color: '#e8e8e8',
                  },
                ]}>{`Confidence: ${data?.prediction?.combined_percentage || data?.prediction?.confidence_percentage}`}</Text>
              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  paddingHorizontal: 8,
                  backgroundColor: '#2fee2f10',
                  paddingVertical: 4,
                  borderRadius: 12,
                  borderWidth: 0.1,
                  borderColor: '#24f31cff',
                  maxWidth: '50%',
                  marginLeft: 10,
                }}>
                <Text style={styles.modelType} numberOfLines={2} ellipsizeMode="tail">
                  {`Model: ${
                    data?.prediction?.model_type
                      ? data.prediction.model_type
                          .split('_')
                          .map(
                            word =>
                              word.charAt(0).toUpperCase() + word.slice(1),
                          )
                          .join(' ')
                      : ''
                  }`}
                </Text>
              </View>
            </View>
            <Text style={styles.lowConfidence}>{confidenceLabel()}</Text>
          </View>

          {/* Category Classification */}
          {data?.prediction?.category && (
            <>
              <Text
                style={[
                  styles.subTitle,
                  {
                    color: '#fff',
                    marginLeft: 5,
                    marginTop: 20,
                  },
                ]}>
                Category Classification
              </Text>
              <View style={{
                backgroundColor: '#ffffff10',
                padding: 16,
                borderRadius: 12,
                marginTop: 12,
                marginBottom: 15,
              }}>
                <View style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  // marginBottom: 10,
                }}>
                  <Text style={{
                    color: '#fff',
                    fontSize: 18,
                    fontWeight: 'bold',
                  }}>
                    {data.prediction.category
                      .split('_')
                      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
                      .join(' ')}
                  </Text>
                  <Text style={{
                    color: '#4caf50',
                    fontSize: 16,
                    fontWeight: '600',
                  }}>
                    {data.prediction.category_percentage}
                  </Text>
                </View>
                <View style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  marginTop: 8,
                }}>
                  <Text style={{
                    color: '#94a3b8',
                    fontSize: 12,
                    marginRight: 10,
                  }}>
                    Hierarchical Classification
                  </Text>
                  <View style={{
                    backgroundColor: '#3b82f6',
                    paddingHorizontal: 8,
                    paddingVertical: 4,
                    borderRadius: 8,
                  }}>
                    <Text style={{
                      color: '#fff',
                      fontSize: 11,
                      fontWeight: '600',
                    }}>
                      {data.prediction.hierarchical_structure?.diseases_in_category} diseases in category
                    </Text>
                  </View>
                </View>
              </View>
            </>
          )}

          {/* All Category Probabilities */}
          {data?.prediction?.all_category_probabilities && (
            <>
              <Text
                style={[
                  styles.subTitle,
                  {
                    color: '#fff',
                    marginLeft: 5,
                    marginTop: 20,
                  },
                ]}>
                All Category Probabilities
              </Text>
              <View style={{marginTop: 12}}>
                {Object.entries(data.prediction.all_category_probabilities)
                  .sort(([,a], [,b]) => b - a) // Sort by probability descending
                  .map(([category, probability], index) => {
                    const percent = Math.round(probability * 10000) / 100; // Convert to percentage with 2 decimals
                    const colorArr = ['#4caf50', '#2196f3', '#ff9800', '#f44336'];
                    const color = colorArr[index] || '#9e9e9e';
                    
                    return (
                      <View
                        key={`category-${index}`}
                        style={{
                          flexDirection: 'row',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          paddingVertical: 14,
                          paddingHorizontal: 14,
                          marginBottom: 8,
                          backgroundColor: '#ffffff10',
                          borderRadius: 12,
                        }}>
                        <View style={{
                          flexDirection: 'row',
                          alignItems: 'center',
                          flex: 1,
                        }}>
                          <View style={{
                            height: 24,
                            width: 24,
                            borderRadius: 12,
                            backgroundColor: color + '20',
                            borderColor: color + '50',
                            borderWidth: 1,
                            alignItems: 'center',
                            justifyContent: 'center',
                            marginRight: 12,
                          }}>
                            <View style={{
                              height: 8,
                              width: 8,
                              borderRadius: 4,
                              backgroundColor: color,
                            }} />
                          </View>
                          <Text style={{
                            color: '#fff',
                            fontSize: 15,
                            fontWeight: '500',
                            flexShrink: 1,
                          }}>
                            {category.split('_').map(word => 
                              word.charAt(0).toUpperCase() + word.slice(1)
                            ).join(' ')}
                          </Text>
                        </View>
                        <Text style={{
                          color: color,
                          fontWeight: '600',
                          fontSize: 14,
                        }}>
                          {percent}%
                        </Text>
                      </View>
                    );
                  })}
              </View>
            </>
          )}

          {/* Top Predictions */}
          <Text
            style={[
              styles.subTitle,
              {
                // color: scheme === 'dark' ? '#fff' : '#000',
                color: '#fff',
                marginLeft: 5,
              },
            ]}>
            Top Predictions
          </Text>
          <View style={{marginTop: '5%'}}>
            {data?.prediction?.legacy?.top_predictions?.map((item, index) => {
              // Parse percentage and round to 1 decimal place maximum
              const percentStr = item.percentage.replace('%', '');
              const percentValue = parseFloat(percentStr);
              const percent = percentValue % 1 === 0 ? 
                Math.round(percentValue) : 
                Math.round(percentValue * 10) / 10;
              
              const colorArr = ['#ffc107', '#3b82f6', '#9D4EDD'];
              const color = colorArr[index] || '#9D4EDD';

              const CardView = (
                <View
                  key={index}
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding:14,
                    marginBottom: 8,
                    backgroundColor: '#ffffff10',
                    borderRadius: 12,
                  }}>
                  {/* Left: Index + Label */}
                  <View
                    style={{
                      flexDirection: 'row',
                      alignItems: 'center',
                      flex: 1,
                    }}>
                    <View
                      style={{
                        height: 28,
                        width: 28,
                        borderRadius: 14,
                        backgroundColor: '#2d2d2d',
                        borderColor: '#444',
                        borderWidth: 0.6,
                        alignItems: 'center',
                        justifyContent: 'center',
                        marginRight: 12,
                      }}>
                      <Text
                        style={{
                          color: '#fff',
                          fontWeight: 'bold',
                          fontSize: 13,
                        }}>
                        {index + 1}
                      </Text>
                    </View>
                    <Text
                      style={{
                        color: '#fff',
                        fontSize: 15,
                        fontWeight: '500',
                        flexShrink: 1,
                      }}>
                      {item.class
                        ? item.class
                            .split('_')
                            .map(
                              word =>
                                word.charAt(0).toUpperCase() + word.slice(1),
                            )
                            .join(' ')
                        : ''}
                    </Text>
                  </View>

                  {/* Right: Percentage + Mini Graph */}
                  <View style={{flexDirection: 'row', alignItems: 'center'}}>
                    <Text
                      style={{
                        color: '#fff',
                        fontWeight: '600',
                        fontSize: 12,
                        marginRight: 20,
                      }}>
                      {percent}%
                    </Text>
                    <CircularPieBar
                      percent={percent}
                      size={45}
                      color={color}
                      bgColor={'#cccccc40'}
                    />
                  </View>
                </View>
              );

              if (index === 0) {
                return (
                  <Animated.View
                    key={index}
                    style={{transform: [{translateY}]}}>
                    {CardView}
                  </Animated.View>
                );
              }

              return CardView;
            })}
          </View>

          {/* Top Diseases in Category */}
          {data?.prediction?.top_diseases_in_category && data.prediction.top_diseases_in_category.length > 0 && (
            <>
              <Text
                style={[
                  styles.subTitle,
                  {
                    color: '#fff',
                    marginLeft: 5,
                    marginTop: 25,
                  },
                ]}>
                Top Diseases in Category
              </Text>
              <View style={{marginTop: '5%'}}>
                {data.prediction.top_diseases_in_category.map((item, index) => {
                  // Parse percentage and round to 1 decimal place maximum
                  const percentStr = item.percentage.replace('%', '');
                  const percentValue = parseFloat(percentStr);
                  const percent = percentValue % 1 === 0 ? 
                    Math.round(percentValue) : 
                    Math.round(percentValue * 10) / 10;
                    
                  const colorArr = ['#ff9800', '#4caf50', '#e91e63'];
                  const color = colorArr[index] || '#e91e63';

                  return (
                    <View
                      key={`disease-${index}`}
                      style={{
                        flexDirection: 'row',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        padding: 14,
                        marginBottom: 8,
                        backgroundColor: '#ffffff10',
                        borderRadius: 12,
                      }}>
                      {/* Left: Index + Label */}
                      <View
                        style={{
                          flexDirection: 'row',
                          alignItems: 'center',
                          flex: 1,
                        }}>
                        <View
                          style={{
                            height: 28,
                            width: 28,
                            borderRadius: 14,
                            backgroundColor: color + '20',
                            borderColor: color + '50',
                            borderWidth: 0.6,
                            alignItems: 'center',
                            justifyContent: 'center',
                            marginRight: 12,
                          }}>
                          <Text
                            style={{
                              color: color,
                              fontWeight: 'bold',
                              fontSize: 13,
                            }}>
                            {index + 1}
                          </Text>
                        </View>
                        <Text
                          style={{
                            color: '#fff',
                            fontSize: 15,
                            fontWeight: '500',
                            flexShrink: 1,
                          }}>
                          {item.disease
                            ? item.disease
                                .split('_')
                                .map(
                                  word =>
                                    word.charAt(0).toUpperCase() + word.slice(1),
                                )
                                .join(' ')
                            : ''}
                        </Text>
                      </View>

                      {/* Right: Percentage + Mini Graph */}
                      <View style={{flexDirection: 'row', alignItems: 'center'}}>
                        <Text
                          style={{
                            color: '#fff',
                            fontWeight: '600',
                            fontSize: 12,
                            marginRight: 20,
                          }}>
                          {percent}%
                        </Text>
                        <CircularPieBar
                          percent={percent}
                          size={45}
                          color={color}
                          bgColor={'#cccccc40'}
                        />
                      </View>
                    </View>
                  );
                })}
              </View>
            </>
          )}

          {/* Patient History */}
          {data?.history && (
            <>
              <Text
                style={[
                  styles.subTitle,
                  {
                    color: '#fff',
                    marginLeft: 5,
                    marginTop: 25,
                  },
                ]}>
                Patient History
              </Text>
              <View style={styles.historyContainer}>
                {Object.entries(data.history).map(([key, value], index) => {
                  if (value && value !== '' && key !== 'created_at' && key !== 'updated_at') {
                    return (
                      <View key={`history-${index}`} style={styles.historyItem}>
                        <Text style={styles.historyLabel}>
                          {key.split('_').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')}:
                        </Text>
                        <Text style={styles.historyValue}>
                          {typeof value === 'string' 
                            ? value.split('_').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')
                            : value.toString()}
                        </Text>
                      </View>
                    );
                  }
                  return null;
                })}
              </View>
            </>
          )}

          {/* Medical Disclaimer */}
          <View style={styles.disclaimerBox}>
            <View style={{flexDirection: 'row', alignItems: 'flex-start'}}>
              <SvgIcons icon={'warning-icon'} size={22} fill={'#FFA500'} />
              <View style={{flex: 1, paddingLeft: 6}}>
                <Text
                  style={[
                    styles.warningTitle,
                    // {color: scheme === 'dark' ? '#fff' : '#000'},
                    {color: '#fff'},
                  ]}>
                  Medical Disclaimer
                </Text>
                <Text
                  style={[
                    styles.warningText,
                    // {color: scheme === 'dark' ? '#ccc' : '#444'},
                    {color: '#ccc'},
                  ]}>
                  {data?.disclaimer || 'This analysis is for research purposes only. Please consult a healthcare professional for medical advice.'}
                </Text>
              </View>
            </View>
          </View>
        </View>
      </ScrollView>
    </RootLayout>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 5,
  },
  content: {
    // padding: 2,
    marginTop: '5%',
  },
  warningBox: {
    padding: 10,
    borderRadius: 12,
    marginBottom: 15,
    marginHorizontal: 15,
    paddingTop: 10,
    paddingBottom: 10,
    borderLeftWidth: 3,
    borderLeftColor: '#FFA50080',
  },

  warningTitle: {
    fontWeight: '500',
    fontSize: 12,
    top: 2,
  },

  warningText: {
    fontSize: 10,
    marginTop: 5,
    lineHeight: 15,
  },

  resultBox: {
    // backgroundColor: '#1E1E3F',
    padding: 16,
    borderRadius: 12,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 10,
    paddingLeft: 5,
  },
  diagnosisBox: {
    backgroundColor: '#ffffff10',
    padding: 12,
    borderRadius: 12,
    marginBottom: 12,
    // borderWidth: 0.2,
    // borderColor: '#cccccc90',
    marginTop: 10,
  },
  diagnosisTitle: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  confidenceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  confidenceText: {
    fontWeight: '500',
    fontSize: 14,
    flex: 0.9,
  },
  modelType: {
    color: '#24f31c90',
    fontSize: 11,
    fontWeight: '600',
    flexWrap: 'wrap',
    textAlign: 'center',
  },
  lowConfidence: {
    color: '#FFA500',
    fontSize: 13,
    // marginTop: 4,
    fontWeight: '600',
    bottom: 3,
  },
  subTitle: {
    fontSize: 20,
    fontWeight: '600',
    marginTop: 16,
    // marginBottom: 8,
  },
  predictionRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    // backgroundColor: '#2D2D5A',
    // borderWidth: 0.3,
    // borderColor: '#cccccc90',
    alignItems: 'center',
    padding: 10,
    borderRadius: 8,
    marginBottom: 6,
    marginTop: 5,
  },
  predictionIndex: {
    color: '#fff',
    fontWeight: 'bold',
    marginRight: 8,
  },
  predictionLabel: {
    flex: 1,
    color: '#fff',
    marginTop: 5,
  },
  predictionValue: {
    color: '#9D4EDD',
    fontWeight: 'bold',
  },
  disclaimerBox: {
    padding: 10,
    borderRadius: 12,
    marginBottom: 25,
    marginHorizontal: 5,
    // borderWidth: 0.4,
    marginTop: '4%',
    // borderColor: '#FFA50090',
    // paddingTop: 10,
    // paddingBottom: 10,
    borderLeftWidth: 3,
    borderLeftColor: '#FFA50080',
  },
  historyContainer: {
    backgroundColor: '#ffffff10',
    borderRadius: 12,
    padding: 16,
    marginTop: 12,
    marginBottom: 15,
  },
  historyItem: {
    flexDirection: 'row',
    marginBottom: 10,
    paddingBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.1)',
  },
  historyLabel: {
    color: '#94a3b8',
    fontSize: 14,
    fontWeight: '600',
    width: '40%',
  },
  historyValue: {
    color: '#fff',
    fontSize: 14,
    flex: 1,
    fontWeight: '500',
  },
});
