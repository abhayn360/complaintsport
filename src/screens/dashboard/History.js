import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
} from 'react-native';
import { ListItem, Icon } from 'react-native-elements'
import RootLayout from '../../layout/RootLayout';
import CommonHeader from '../../components/CommonHeader';
import LinearGradient from 'react-native-linear-gradient';
import ShimmerText from '../../components/ShimmerText';
import CircularChart from '../../components/CircularChart';
import APIKit from '../../global/APIKit';

export default function History() {
  const [showAlt, setShowAlt] = React.useState({});
  const [page, setPage] = useState(1);
  const [data, setData] = useState([]);
  const SIZE = 5;

  const getHistoryData = async () => {
    try {
      const response = await APIKit.get(`/history?page=${page}&itemsPerPage=${SIZE}`);
      console.log('history data:', response);
      if (response && response.status) {
        setData(response);
      }
    } catch (error) {
      console.log('Error fetching history:', error);
    }
  };

  useEffect(() => {
    getHistoryData();
  }, [page]);

  const renderPieChart = (item, index) => {
    const overallScore = parseInt(item.overallScore);
    return (
      <View style={styles.chartContainer}>
        <CircularChart
          percentage={overallScore}
          radius={30}
          strokeWidth={6}
          color="#4dabf7"
          duration={0}
          delay={0}
          textColor="#FFFFFF"
          label="Overall"
        />
      </View>
    );
  };
  return (
    <RootLayout>
      <CommonHeader title="Analysis History" />
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {data.data?.history?.map((item, index) => {
          console.log('History item:', item);
          const prediction = item?.data?.prediction || {};
          const legacy = prediction.legacy || {};
          const topPredictions = legacy.top_predictions || [];
          const topDiseases = prediction.top_diseases_in_category || [];
          const disease = prediction.disease || legacy.predicted_class || '';
          const diseaseScore = prediction.disease_percentage || (topDiseases[0]?.percentage ?? '');
          const categoryScore = prediction.category_percentage || '';
          const rank = '#1';
          const overallScore = prediction.combined_percentage || legacy.confidence_percentage || '';
          const date = prediction.timestamp ? new Date(prediction.timestamp).toLocaleString() : '';
          const alternatives = topPredictions.slice(1).map(alt => ({
            label: alt.class.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase()),
            score: alt.percentage,
          }));
          const isAltVisible = showAlt[index];
          return (
            <View
              key={index}
              style={styles.card}
            >
              <View style={styles.cardHeader}>
                <View style={styles.leftSection}>
                  <View style={styles.textSection}>
                    <ShimmerText
                      text={disease.charAt(0).toUpperCase() + disease.slice(1)}
                      style={styles.diseaseName}
                      shimmerColors={['#4dabf7', '#64B5F6', '#4dabf7']}
                    />
                    <Text style={styles.timestamp}>{date}</Text>
                  </View>
                  {item?.data?.image && (
                    <View style={styles.imageContainer}>
                      <Image 
                        source={{ uri: item.data.image }} 
                        style={styles.analysisImage}
                        resizeMode="cover"
                      />
                    </View>
                  )}
                </View>
                {renderPieChart({ overallScore: overallScore.replace('%', '') }, index)}
              </View>
              <View style={styles.divider} />
              <View style={styles.metricRow}>
                <View style={styles.metricItem}>
                  <View style={styles.metricWrapper}>
                    <Text style={styles.metricLabel}>Disease</Text>
                    <Text style={styles.metricValue}>{diseaseScore}</Text>
                  </View>
                </View>
                <View style={styles.metricItem}>
                  <View style={styles.metricWrapper}>
                    <Text style={styles.metricLabel}>Category</Text>
                    <Text style={styles.metricValue}>{categoryScore}</Text>
                  </View>
                </View>
                <View style={styles.metricItem}>
                  <View style={styles.metricWrapper}>
                    <Text style={styles.metricLabel}>Prediction</Text>
                    <Text style={styles.metricValue}>{rank}</Text>
                  </View>
                </View>
              </View>
              <ListItem
                containerStyle={[styles.altHeader, {backgroundColor: '#4dabf710', borderRadius: 12, marginLeft: 0, marginRight: 0, paddingHorizontal: 0}]}
                onPress={() => setShowAlt(prev => ({...prev, [index]: !isAltVisible}))}
                bottomDivider={false}
              >
                <ListItem.Content style={{flexDirection: 'row', alignItems: 'center'}}>
                  <ListItem.Title style={{color: '#ffffff', fontWeight: '600', fontSize: 13}}>
                    {isAltVisible ? 'Hide Alternative Predictions' : 'Show Alternative Predictions'}
                  </ListItem.Title>
                  <Icon
                    name={isAltVisible ? 'chevron-up' : 'chevron-down'}
                    type="material-community"
                    color="#4dabf7"
                    size={22}
                    containerStyle={{marginLeft: 8}}
                  />
                </ListItem.Content>
              </ListItem>
              {isAltVisible && (
                <>
                  <View style={styles.altContainer}>
                    {alternatives.map((alt, i) => (
                      <View key={i} style={styles.altRow}>
                        <View style={styles.altCircle}>
                          <Text style={styles.altIndex}>{i + 2}</Text>
                        </View>
                        <Text style={styles.altLabel}>{alt.label}</Text>
                        <View style={styles.altScoreContainer}>
                          <View
                            style={[
                              styles.altProgressBar,
                            ]}
                          />
                          <View style={styles.altScoreWrapper}>
                            <Text style={styles.altScore}>{alt.score}</Text>
                          </View>
                        </View>
                      </View>
                    ))}
                  </View>
                  <Text style={styles.footerNote}>AI Analysis · Tumors Lesions</Text>
                </>
              )}
            </View>
          );
        })}
      </ScrollView>
    </RootLayout>
  );
}

const styles = StyleSheet.create({
  container: {
    // flex: 1,
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 40,
    paddingTop: 16,
    flexGrow: 1,
    backgroundColor: '#00000090',
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: '#ffffff',
    marginBottom: 16,
    marginHorizontal: 16,
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: {width: 1, height: 1},
    textShadowRadius: 3,
  },
  card: {
    backgroundColor: '#44444420',
    borderRadius: 24,
    padding: 16,
    marginTop: 10,
    marginBottom: 18,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.3,
    shadowRadius: 5,
    // elevation: 8,
    borderLeftWidth: 1,
    borderLeftColor: '#4dabf7',
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  leftSection: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  textSection: {
    flex: 1,
  },
  imageContainer: {
    marginLeft: 12,
    borderRadius: 8,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.2,
    shadowRadius: 3,
    marginHorizontal: 10
  },
  analysisImage: {
    width: 70,
    height: 40,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: 'rgba(77, 171, 247, 0.3)',
  },
  diseaseName: {
    color: '#4dabf7',
    fontSize: 14,
    fontWeight: '600',
  },
  timestamp: {
    color: '#999',
    fontSize: 10,
    marginTop: 4,
  },
  chartContainer: {
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
    width: 60,
    height: 30,
  },
  divider: {
    height: 1,
    backgroundColor: 'rgba(255,255,255,0.1)',
    marginTop: '6%',
  },
  metricRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: '5%',
    marginTop: '5%',
    paddingHorizontal: 8,
  },
  metricItem: {
    flex: 1,
    alignItems: 'center',
    marginHorizontal: 4,
  },
  metricWrapper: {
    backgroundColor: 'rgba(77, 171, 247, 0.12)',
    borderRadius: 12,
    padding: 12,
    alignItems: 'center',
    width: '100%',
    borderWidth: 1,
    borderColor: 'rgba(77, 171, 247, 0.2)',
    shadowColor: '#4dabf7',
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  metricLabel: {
    color: '#bbb',
    fontSize: 10,
    marginBottom: 2,
    fontWeight: '500',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  metricValue: {
    color: '#64B5F6',
    fontSize: 12,
    fontWeight: '600',
  },
  altHeader: {
    color: '#ffffff',
    fontSize: 11,
    marginBottom: 8,
    fontWeight: '600',
    padding: 6,
    borderRadius: 12,
    alignSelf: 'flex-start',
    shadowColor: '#4dabf7',
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.3,
    shadowRadius: 2,
  },
  altContainer: {
    borderRadius: 8,
    padding: 12,
    marginBottom: 10,
    borderLeftWidth: 2,
    borderLeftColor: '#4dabf760',
  },
  altRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 4,
    // backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 6,
    padding: 6,
  },
  altCircle: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#2fee2f10',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.2,
    shadowRadius: 1,
  },
  altIndex: {
    color: '#fff',
    fontSize: 11,
    fontWeight: '500',
  },
  altLabel: {
    flex: 1,
    color: '#eee',
    fontSize: 13,
  },
  altScoreContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    minWidth: 60,
  },
  altProgressBar: {
    height: 4,
    backgroundColor: 'rgba(77, 171, 247, 0.7)',
    borderRadius: 2,
    marginRight: 5,
  },
  altScore: {
    color: '#4dabf7',
    fontSize: 13,
    fontWeight: '500',
  },
  altScoreWrapper: {
    backgroundColor: 'rgba(77, 171, 247, 0.12)',
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 4,
    marginLeft: 8,
  },
  footerNote: {
    fontSize: 10,
    color: '#888',
    marginTop: 10,
    textAlign: 'right',
    fontStyle: 'italic',
  },
});
