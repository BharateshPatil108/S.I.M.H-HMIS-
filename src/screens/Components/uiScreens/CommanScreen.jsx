import React,{useEffect, useState} from 'react';
import { View, Text, TouchableOpacity, StyleSheet, useColorScheme } from 'react-native';
import { Card } from 'react-native-paper';
import DateTimePicker from '@react-native-community/datetimepicker';
import { Picker } from '@react-native-picker/picker';
import { useTranslation } from 'react-i18next';
import AsyncStorage from '@react-native-async-storage/async-storage';

const CommonScreen = (props) => {
  const { t } = useTranslation();
  const [currentLanguage, setCurrentLanguage] = useState('en');
  const colorScheme = useColorScheme(); // Detect system theme

  const isDarkMode = colorScheme === 'dark';

  useEffect(() => {
    const loadLanguagePreference = async () => {
      const savedLanguage = await AsyncStorage.getItem('appLanguage');
      if (savedLanguage) {
        setCurrentLanguage(savedLanguage);
      }
    };
    loadLanguagePreference();
  }, [currentLanguage]);

  const months = {
    en: [
      { label: "January", value: "01" },
      { label: "February", value: "02" },
      { label: "March", value: "03" },
      { label: "April", value: "04"  },
      { label: "May", value: "05" },
      { label: "June", value: "06" },
      { label: "July", value: "07" },
      { label: "August", value: "08" },
      { label: "September", value: "09" },
      { label: "October", value: "10" },
      { label: "November", value: "11" },
      { label: "December", value: "12" },
    ],
    kn: [
      { label: "ಜನವರಿ", value: "01" },
      { label: "ಫೆಬ್ರವರಿ", value: "02" },
      { label: "ಮಾರ್ಚ್", value: "03" },
      { label: "ಎಪ್ರಿಲ್", value: "04" },
      { label: "ಮೇ", value: "05" },
      { label: "ಜೂನ್", value: "06" },
      { label: "ಜುಲೈ", value: "07" },
      { label: "ಆಗಸ್ಟ್", value: "08" },
      { label: "ಸೆಪ್ಟೆಂಬರ್", value: "09" },
      { label: "ಅಕ್ಟೋಬರ್", value: "10" },
      { label: "ನವೆಂಬರ್", value: "11" },
      { label: "ಡಿಸೆಂಬರ್", value: "12" },
    ],
  };

  const onChange = (event, selectedDate) => {
    const currentDate = selectedDate || date;
    props.setOpen(false);
    props.setDate(currentDate);
  };

  return (
        <View>
          <Card style={styles.infoCard}>

{[1, 2, 3, 4].includes(props.level_id) ? (
  <>
    <View style={styles.infoRow}>
        <Text style={styles.label}>{t('department')}</Text>
        <Text style={styles.colon}>:</Text>
        <Text style={styles.value}>{props.dept_Name}</Text>
    </View>

    {[1, 2].includes(props.level_id) ? (
      <View style={styles.pickerContainer}>
        <Text style={styles.label}>{t('district')}</Text>
        <Text style={styles.colon}>:</Text>
        <Picker
          selectedValue={props.selectedDistrict}
          onValueChange={(itemValue) => { props.setSelectedDistrict(itemValue), props.handleDistrictSelect(itemValue)}} 
          dropdownIconColor={isDarkMode ? "black" : "black"}
          style={styles.picker}
        >
          <Picker.Item label={t('select_dist')} value="" />
          {(props.districtDropDownList || [])?.map((item, index) => (
              <Picker.Item key={index} label={props.language == "en" ? item.district_ename : item.district_kname} value={item.district_id} />
          ))}

        </Picker>
      </View>
    ):(
      <View style={styles.infoRow}>
        <Text style={styles.label}>{t('district')}</Text>
        <Text style={styles.colon}>:</Text>
        <Text style={styles.value}>{props.district_Name}</Text>
      </View>
    )}

{ [1, 2, 3].includes(props.level_id) ? (
<View style={styles.pickerContainer}>
<Text style={styles.label}>{t('taluk')}</Text>
<Text style={styles.colon}>:</Text>
{ props.selectedDistrict || props.district_Name ? ( 
<Picker
selectedValue={props.selectedTaluk}
onValueChange={(itemValue) => { props.setSelectedTaluk(itemValue), props.handleTalukaSelect(itemValue)}}
dropdownIconColor={isDarkMode ? "black" : "black"}
style={styles.picker}
>
<Picker.Item label={t('select_taluk')} value="" />
{(props.talukDropDownList || [])?.map((item, index) => (
<Picker.Item key={index} label={props.language == "en" ? item.taluk_ename : item.taluk_kname} value={item.taluk_id} />
))}

</Picker>
):(
<>
<View style={styles.cardEmpty} />
</>)}

</View>
):(
<View style={styles.infoRow}>
    <Text style={styles.label}>{t('taluk')}</Text>
    <Text style={styles.colon}>:</Text>
    <Text style={styles.value}>{props.taluk_name}</Text>
</View>
)}

<View style={styles.pickerContainer}>
<Text style={styles.label}>{t('matric_Type')}</Text>
<Text style={styles.colon}>:</Text>
{([1, 2, 3].includes(props.level_id) ? props.selectedTaluk : props.taluk_name) ? (
  props.matricData && props.matricData?.length > 0 ? (
<Picker
selectedValue={props.selectedHostelType}
onValueChange={(itemValue) => {props.setSelectedHostelType(itemValue), props.setSelectedHostelCode(''), props.setHostelNameAddress('')}}
dropdownIconColor={isDarkMode ? "black" : "black"}
style={styles.picker}
>
<Picker.Item label={t('select_MT')} value="" />
{props.matricData?.map((item, index) => (
<Picker.Item key={index} label={props.language == "en" ? item.hostel_type : item.hostel_ktype} value={item.hostel_type_id} />
))}
</Picker>
) : (
<Text style={styles.noDataText}>{t('No_data_available')}</Text>
)
) : (
  <View style={styles.cardEmpty} />
)}
</View>

<View style={styles.pickerContainer}>
<Text style={styles.label}>{t('hostelcode')}</Text>
<Text style={styles.colon}>:</Text>
{props.selectedHostelType ? (
    props.matricData && props.matricData?.length > 0 && props.hostelCodeList && props.hostelCodeList?.length > 0 ? (
<Picker
selectedValue={props.selectedHostelCode}
dropdownIconColor={isDarkMode ? "black" : "black"}
onValueChange={(itemValue) => {
props.setSelectedHostelCode(itemValue)
const selectedHostel = props.hostelCodeList.find(
(hostel) => hostel.hostel_ID === itemValue
);
props.setSelectedHostelCodeAndDetails(selectedHostel);

const hostelNameAddress = `${selectedHostel?.hostel_Name}, ${selectedHostel?.hostel_Address}`;
props.setHostelNameAddress(hostelNameAddress);
}
}
style={styles.picker}
>
<Picker.Item label={t('select_HC')} value="" />
{props.hostelCodeList?.map((item, index) => (
<Picker.Item key={index} label={item.hostel_Code} value={item.hostel_ID} />
))}
</Picker>
) : (
<Text style={styles.noDataText}>{t('No_data_available')}</Text>
)
) : (
    <View style={styles.cardEmpty} />
  )}
</View>

{props.selectedHostelCodeAndDetails && props.hostelCodeList?.length > 0 ? (
<View style={styles.infoRow}>
<Text style={styles.label}>{t('hostel_Name_and_Address')}</Text>
<Text style={styles.colon}>:</Text>
<Text style={styles.value}> {props.hostelNameAddress} </Text>
</View>
) : null}
</>
) : (
    <View style={styles.infoRow}>
    <Text style={styles.label}>{t('hostelcode')}</Text>
    <Text style={styles.colon}>:</Text>
    <Text style={styles.value}>{props.hostel_Code}</Text>
    </View>
)}
 {props.showDatePicker && (
<View style={styles.pickerContainer}>
      <Text style={styles.label}>{t('select_date')}</Text>
      <Text style={styles.colon}>:</Text>

    <TouchableOpacity
      style={{marginBottom: 22}}
      onPress={() => {
        props.setOpen(true);
      }}
    >
      <Card style={styles.card}>
        <Text style={styles.dateText}>
          {props.formatDate(props.date, 'dd-mm-yyyy')}
        </Text>
      </Card>
    </TouchableOpacity>
</View>
 )}
{props.open && (
        <DateTimePicker
          value={props.date}
          mode="date"
          display="spinner"
          maximumDate={new Date()}
          onChange={onChange}
        />
      )}
{([1, 2, 3,4].includes(props.level_id) && props.show) && (
  <>
  <View style={styles.pickerContainer}>
        <Text style={styles.label}>{t('Year')}</Text>
        <Text style={styles.colon}>:</Text>
        {props.selectedHostelCode ? (
          <Picker
          selectedValue={props.selectedYear}
          dropdownIconColor={isDarkMode ? "black" : "black"}
          onValueChange={(itemValue) => {
            // console.log("Picker Value Changed:", itemValue);
            props.setSelectedYear((prev) => {
              // console.log("Previous Year:", prev, "New Year:", itemValue);
              return itemValue;
            });
          }}
          
          style={styles.picker}
        >
          <Picker.Item label={t('select_year')} value="" />
          {Array.from({ length: 10 }, (_, i) => new Date().getFullYear() - i)?.map((year) => (
            <Picker.Item key={year} label={`${year}`} value={`${year}`} />
          ))}
        </Picker>
        ) : (
          <View style={styles.cardEmpty} />
        )}
      </View>
      
      <View style={styles.pickerContainer}>
        <Text style={styles.label}>{t('Month')}</Text>
        <Text style={styles.colon}>:</Text>
        {props.selectedYear ? (
          <Picker
          selectedValue={props.selectedMonth}
          dropdownIconColor={isDarkMode ? "black" : "black"}
          onValueChange={(itemValue) => props.setSelectedMonth(itemValue)}
          style={styles.picker}
        >
          <Picker.Item label={t('select_mon')} value="" />
          {months[currentLanguage]?.map((month, index) => (
            <Picker.Item key={index} label={month.label} value={month.value} />
          ))}
        </Picker>
        ) : (
          <View style={styles.cardEmpty} />
        )}
      </View>
  </>
  
)}


</Card>
        </View>
  );
};

const styles = StyleSheet.create({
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
    flexWrap: 'wrap',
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
    marginBottom: 2,
    borderColor: '#000',
    borderWidth: 1,
    borderRadius: 10,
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
    card: {
    width: 130,
    padding: 10,
    marginTop: 20,
    alignSelf: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 10,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    borderWidth: 1,
    borderColor:'blue',
    },
    dateText: {
    fontSize: 18,
    color: '#000',
    fontWeight: '500',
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
    serialNo: {
    flex: 1.5,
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
    flex: 1,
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
    noDataText: {
    fontSize: 16,
    color: 'black',
    textAlign: 'center',
    marginTop: 10,
    },
    actionText: {
    fontSize: 14,
    color: '#2b5e94',
    textAlign: 'center',
    },
    list: {
    width: '100%',
    bottom: 10,
    },
});

export default CommonScreen;
