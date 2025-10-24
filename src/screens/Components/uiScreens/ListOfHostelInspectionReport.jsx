import { StyleSheet, Text, View, FlatList, TouchableOpacity, SafeAreaView, ScrollView } from 'react-native'
import React from 'react';
import { Card } from 'react-native-paper';
import LineDotsLoader from '../LineDotsLoader';
import LinearGradient from 'react-native-linear-gradient';
import { useTranslation } from 'react-i18next';
import CommonScreen from './CommanScreen';

const ListOfHostelInspectionReport = (props) => {
  const { t } = useTranslation();

  const renderItem = ({ item }) => (
    <Card style={styles.cardFlatlist}>
      <View style={styles.row}>
        <Text style={[styles.column, styles.serialNo]}>{item.slNo}</Text>
        <Text style={[styles.column, styles.inspectedByHeader]}>{item.post_name}</Text>
        <Text style={[styles.column, styles.inspectionDateHeader]}>{item.inspectionDate}</Text>
        <Text style={[styles.column, styles.inspectionHostelCodeHeader]}>{item.hostel_code}</Text>
        <TouchableOpacity style={styles.inspectionReportHeader} onPress ={() => {
          props.handlePress(item.inspectionReport, item.dwhir_id, item.inspectionDate, item.hostel_code, item.hostel_id);
          }}>
        <Text style={styles.actionText}>{item.inspectionReport}</Text>
        </TouchableOpacity>
      </View>
      </Card>
  );

  return (
  <SafeAreaView style={styles.container}>
<ScrollView contentContainerStyle={styles.scrollContainer}>
    <CommonScreen
      hostel_Code={props.hostel_Code}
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
      selectedYear={props.selectedYear}
      setSelectedYear= {props.setSelectedYear}
      selectedMonth={props.selectedMonth}
      setSelectedMonth={props.setSelectedMonth}
      showDatePicker={false} 
      show={true}
    />
       {props.loading ? (
        <View style={styles.loadContainer}>
             <LineDotsLoader color="#094e85" size={15} dotsNumber={7} betweenSpace={8} />
        </View>
            ) : props.listOfAllInspectionReports?.length > 0 ?
              <>
              <LinearGradient
                colors={['#094e85', '#2b5e94']}
                style={styles.headerContainer}
              >
                <Text style={styles.noteText}>{t('I_H_Info')}</Text>
                <View style={styles.headerRow}>
                  <Text style={[styles.headerText, styles.serialNo]}>{t('Sl_no')}</Text>
                  <Text style={[styles.headerText, styles.inspectedByHeader]}>{t('Inspected_By')}</Text>
                  <Text style={[styles.headerText, styles.inspectionDateHeader]}>{t('Inspection_Date_header')}</Text>
                  <Text style={[styles.headerText, styles.inspectionHostelCodeHeader]}>{t('Inspection_HostelCode')}</Text>
                  <Text style={[styles.headerText, styles.inspectionReportHeader]}>{t('Inspection_Report')}</Text>
                </View>
              </LinearGradient>

        <FlatList
        data={props.listOfAllInspectionReports}
        renderItem={renderItem}
        keyExtractor={(item, index) => index.toString()}
        scrollEnabled={false}
        />
</>
      :<>
      <Text style={styles.noDataText}>{t('No_data_available')}</Text>
      </>
}
</ScrollView>
    </SafeAreaView>
);
};

export default ListOfHostelInspectionReport

const styles = StyleSheet.create({
  scrollContainer: {
    flexGrow: 1,
    justifyContent: 'space-between',
  },
    infoCard: {
      borderRadius: 10,
      elevation: 3,
      backgroundColor: '#fff',
      padding: 15,
      marginBottom: 20,
      },
      infoRow: {
        flexDirection: 'row',
        marginBottom: 5,
        },
      pickerContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 5,
      },
      label: {
      fontSize: 16,
      color: 'blue',
      fontWeight: '600',
      width: 120,
      lineHeight: 24,
      },
      value: {
      fontSize: 16,
      flex: 1,
      color: '#000',
      lineHeight: 24,
      },
      colon: {
      marginHorizontal: 10,
      color: '#000',
      fontSize: 16,
      fontWeight: 'bold',
      lineHeight: 24,
      },
      picker: {
      flex: 1,
      borderRadius: 8,
      color: '#000',
      backgroundColor: '#fff',
      marginBottom: 1,
      },
      noDataText: {
        fontSize: 16,
        color: '#000',
        textAlign: 'center',
        marginBottom: 18,
        },
    container: {
        padding: 20,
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
      headerContainer: {
      width: '100%',
      borderBottomLeftRadius: 15,
      borderBottomRightRadius: 15,
      marginBottom: 10,
      paddingVertical: 5,
      },
      headerRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 10,
      },
      cardFlatlist:{
        borderRadius: 10,
        elevation: 2,
        backgroundColor: 'white',
        padding: 5,
        marginBottom: 5,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.2,
        shadowRadius: 1.41,
    },
    cardEmpty: {
      flex: 1,
      width: 180,
      height: 40,
      backgroundColor: '#f3f3f3',
      borderRadius: 10,
      marginBottom: 8,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.2,
      shadowRadius: 5,
      elevation: 5,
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
      headerText: {
        fontSize: 16,
        fontWeight: 'bold',
        textAlign: 'center',
        color: '#fff',
      },
      noteText: {
        color: '#fff',
        fontSize: 15,
        textAlign: 'center',
        fontWeight: 'bold',
        marginBottom: 5,
        fontWeight: '500',
        lineHeight: 20,
      },
      serialNo: {
        flex: 0.8,
      },
      inspectedByHeader: {
        flex: 3,
      },
      inspectionDateHeader: {
        flex: 3,
      },
      inspectionReportHeader: {
        flex: 1.5,
      },
      inspectionHostelCodeHeader: {
        flex: 3,
      },
      actionText: {
        fontSize: 14,
        color: '#2b5e94',
        textAlign: 'center',
      },
      loadContainer:{
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#fff',
      },
})