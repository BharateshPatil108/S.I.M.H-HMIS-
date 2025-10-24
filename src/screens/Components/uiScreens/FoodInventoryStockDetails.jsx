import { StyleSheet, Text, View, ScrollView } from 'react-native';
import React from 'react';
import QuickLinksData from '../QuickLinksData';
import { Card } from 'react-native-paper';
import { Picker } from '@react-native-picker/picker';
import { useTranslation } from 'react-i18next';
import CommonScreen from './CommanScreen';

const FoodInventoryStockDetails = (props) => {
  const { t } = useTranslation();
  return (
    <ScrollView contentContainerStyle={styles.scrollContainer}>
    <View style={styles.container}>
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
      showDatePicker={false} 
      show={false}
    />

        {[1, 2, 3, 4].includes(props.level_id) && props.selectedHostelCode ? (
  <QuickLinksData
    groupList={props.groupList}
    selectedGroupId={props.selectedGroupId}
    setSelectedGroupId={props.setSelectedGroupId}
    handlePress={props.handlePress}
  />
) : [5].includes(props.level_id) && props.hostel_Code ? (
  <QuickLinksData
    groupList={props.groupList}
    selectedGroupId={props.selectedGroupId}
    setSelectedGroupId={props.setSelectedGroupId}
    handlePress={props.handlePress}
  />
) : null}
    </View>
    </ScrollView>
  )
}

export default FoodInventoryStockDetails

const styles = StyleSheet.create({
    container: {
        flex: 1,
      },
    scrollContainer: {
        padding: 10,
      },
    infoCard: {
        borderRadius: 10,
        elevation: 3,
        backgroundColor: '#fff',
        padding: 15,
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
})