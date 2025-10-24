import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  FlatList,
  ScrollView 
} from 'react-native';
import { Card } from 'react-native-paper';
import LineDotsLoader from '../LineDotsLoader';
import LinearGradient from 'react-native-linear-gradient';
import { useTranslation } from 'react-i18next';
import CommanScreen from './CommanScreen';

const KitchenCleanlinessReport = (props) => {
  const { t } = useTranslation();

  const renderRow = ({ item }) => (
    <Card style={styles.cardFlatlist}>
      <View style={styles.row}>
        <Text style={[styles.column, styles.reportTime]}>
          {item.reportTime}
        </Text>
        <Text style={[styles.column, styles.status]}>{item.status}</Text>
        {item.action !== '-' ? (
          <TouchableOpacity
            style={styles.actionButton}
            onPress={() =>
              props.handlePress(
                item.action,
                item.reportTime,
                item.kcm_id,
                item.reportTime,
              )
            }>
            <Text style={styles.actionText}>{item.action}</Text>
          </TouchableOpacity>
        ) : (
          <Text style={[styles.actionText, styles.actionButton]}>
            {item.action}
          </Text>
        )}
      </View>
    </Card>
  );

  return (

    <View style={styles.container}>
          <ScrollView contentContainerStyle={styles.scrollContainer}>
          <CommanScreen
           hostel_Code={props.hostel_Code}
           user_post_name={props.user_post_name}
           formatDate={props.formatDate}
           date={props.date}
           setDate={props.setDate}
           open={props.open}
           setOpen={props.setOpen}
           matricData={props.matricData}
           hostelCodeList={props.hostelCodeList}
           selectedHostelType={props.selectedHostelType}
           setSelectedHostelType={props.setSelectedHostelType}
           selectedHostelCode={props.selectedHostelCode}
           setSelectedHostelCode={props.setSelectedHostelCode}
           selectedHostelCodeAndDetails={props.selectedHostelCodeAndDetails}
           setSelectedHostelCodeAndDetails={props.setSelectedHostelCodeAndDetails}
           hostelNameAddress={props.hostelNameAddress}
           setHostelNameAddress={props.setHostelNameAddress}
           talukDropDownList={props.talukDropDownList}
           selectedTaluk={props.selectedTaluk}
           setSelectedTaluk={props.setSelectedTaluk}
           handleTalukaSelect={props.handleTalukaSelect}
           districtDropDownList={props.districtDropDownList}
           selectedDistrict={props.selectedDistrict}
           setSelectedDistrict={props.setSelectedDistrict}
           handleDistrictSelect={props.handleDistrictSelect}
           designationId={props.designationId}
           level_id = { props.level_id }
           dept_Name={props.dept_Name}
           district_Name={props.district_Name}
           taluk_name={props.taluk_name}
           language={props.language}
           showDatePicker={true} 
           show={false}
          />

{props.loading ? (
        <View style={styles.loadContainer}>
          <LineDotsLoader
            color="#094e85"
            size={15}
            dotsNumber={7}
            betweenSpace={8}
          />
        </View>
      ) : props.rows?.length > 0 ? (
        <>
        <LinearGradient
              colors={['#094e85', '#2b5e94']}
              style={styles.header}
          >
              <Text style={[styles.headerText, styles.reportTimeHeader]}>Report time</Text>
              <Text style={[styles.headerText, styles.statusHeader]}>Status</Text>
              <Text style={[styles.headerText, styles.actionHeader]}>Action</Text>
              </LinearGradient>

              <FlatList
                data={props.rows}
                renderItem={renderRow}
                keyExtractor={(item, index) => index.toString()}
                contentContainerStyle={styles.flatListContent}
                scrollEnabled={false}
              />
        </>
        ):(
          <Text style={styles.noDataText}>{t('No data available')}</Text>
          )}
          </ScrollView>
    </View>                 
  );
};

export default KitchenCleanlinessReport;

const styles = StyleSheet.create({
    container: {
      flex: 1
    },
    scrollContainer: {
    flexGrow: 1,
    justifyContent: 'space-between',
    padding: 20,
    },
    cardFlatlist: {
    borderRadius: 10,
    elevation: 2,
    backgroundColor: 'white',
    marginBottom: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 1.41,
    },
    header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    backgroundColor: 'transparent',
    borderBottomLeftRadius: 15,
    borderBottomRightRadius: 15,
    paddingHorizontal: 10,
    marginBottom: 10,
    paddingVertical: 15,
    },
    headerText: {
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#fff',
    },
    reportTimeHeader: {
    flex: 3,
    },
    statusHeader: {
    flex: 3,
    },
    actionHeader: {
    flex: 1.8,
    },
    loadContainer: {
    flex:1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
    },
    row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 10,
    paddingHorizontal: 10,
    width: '100%',
    alignItems: 'center',
    },
    column: {
    fontSize: 14,
    textAlign: 'center',
    color: '#333',
    },
    reportTime: {
    flex: 3,
    },
    status: {
    flex: 3,
    },
    actionButton: {
    flex: 1.8,
    justifyContent: 'center',
    alignItems: 'center',
    },
    noDataText: {
    flex: 1,
    fontSize: 16,
    color: '#000',
    textAlign: 'center',
    marginBottom: 18,
    },
    actionText: {
    fontSize: 14,
    color: '#2b5e94',
    textAlign: 'center',
    },
});