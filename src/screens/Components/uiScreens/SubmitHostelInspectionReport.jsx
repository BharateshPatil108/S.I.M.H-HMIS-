import { StyleSheet, Text, View, ScrollView, TouchableOpacity, useColorScheme, ActivityIndicator } from 'react-native'
import React from 'react'
import { Card } from 'react-native-paper';
import { Picker } from '@react-native-picker/picker';
import { useTranslation } from 'react-i18next';

const SubmitHostelInspectionReport = (props) => {
    const { t } = useTranslation();
    const colorScheme = useColorScheme(); // Detect system theme

  const isDarkMode = colorScheme === 'dark';

    return (
      <ScrollView contentContainerStyle={styles.scrollContainer}>
      <View style={styles.container}>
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
                            dropdownIconColor={isDarkMode ? "black" : "black"}
                            onValueChange={(itemValue) => { props.setSelectedDistrict(itemValue), props.handleDistrictSelect(itemValue)}} 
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
                            dropdownIconColor={isDarkMode ? "black" : "black"}
                            onValueChange={(itemValue) => { props.setSelectedTaluk(itemValue), props.handleTalukaSelect(itemValue)}}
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
                            <Text style={styles.value}>{props.taluk_Name}</Text>
                          </View>
                    )}
  
                    <View style={styles.pickerContainer}>
                      <Text style={styles.label}>{t('matric_Type')}</Text>
                      <Text style={styles.colon}>:</Text>
                        {([1, 2, 3].includes(props.level_id) ? props.selectedTaluk : props.taluk_Name) ? (
                          props.matricData && props.matricData?.length > 0 ? (
                          <Picker
                            selectedValue={props.selectedHostelType}
                            dropdownIconColor={isDarkMode ? "black" : "black"}
                            onValueChange={(itemValue) => {props.setSelectedHostelType(itemValue), props.setSelectedHostelCode(''), props.setHostelNameAddress('')}}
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
                                  const selectedHostel = props.hostelCodeList.find((hostel) => hostel.hostel_ID === itemValue);
                              
                                  props.setSelectedHostelCodeAndDetails(selectedHostel);
                                  props.setSelectedHostelCodeName(`${selectedHostel?.hostel_Code}`);
  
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
                        )) : (
                            <View style={styles.cardEmpty} />
                          )}
                    </View>
  
                    {props.selectedHostelCodeAndDetails && props.hostelCodeList?.length > 0 ? (
                    <View style={styles.infoRow}>
                      <Text style={styles.label}>{t('hostel_Name_and_Address')}</Text>
                      <Text style={styles.colon}>:</Text>
                      <Text style={styles.value}> {props.hostelNameAddress } </Text>
                    </View>
                    ) : null}
                </>
              ) : null}
                  {props.selectedHostelCode && props.designation && props.inspectionOfficerName ? (
                    <>
                    <View style={styles.cardHeader}>
                    <Text style={styles.cardTitle}>{t('Inspection_Officer_Details')}</Text>
                  </View>
              
                  <View style={styles.infoRow}>
                    <Text style={styles.label}>{t('designation')}</Text>
                    <Text style={styles.colon}>:</Text>
                    <Text style={styles.value}>{props.designation}</Text>
                  </View>
              
                  <View style={styles.infoRow}>
                    <Text style={styles.label}>{t('Inspection_Date')}</Text>
                    <Text style={styles.colon}>:</Text>
                    <Text style={styles.value}>{props.inspectionDate}</Text>
                  </View>
              
                  <View style={styles.infoRow}>
                    <Text style={styles.label}>{t('Inspection_Officer_Name')}</Text>
                    <Text style={styles.colon}>:</Text>
                    <Text style={styles.value}>{props.inspectionOfficerName}</Text>
                  </View>
                  </>
                  ): null}

          {props.selectedHostelCode && (
              <TouchableOpacity 
                style={[styles.button, props.dissableNext && styles.disabledButton]} 
                onPress={props.handlePress} 
                disabled={props.dissableNext}
              >
                {props.dissableNext && ( 
                    <ActivityIndicator color="#fff" style={styles.loadingIndicator}/>
                )}
                <Text style={styles.buttonText}>{t('next')}</Text>
              </TouchableOpacity>
          )}
          </Card>
      </View>
      </ScrollView>
    )
}

export default SubmitHostelInspectionReport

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
      cardHeader: {
        marginTop: 20,
        borderBottomWidth: 1,
        borderBottomColor: '#ddd',
        marginBottom: 15,
      },
      cardTitle: {
        textAlign: 'center',
        fontSize: 18,
        fontWeight: 'bold',
        color: '#2C68C3',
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
      button: {
        width: 120,
        alignSelf: 'flex-end',
        flexDirection: 'row',
        marginTop: 15,
        padding: 5,
        borderRadius: 15,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#128EDF',
      }, 
    disabledButton: {
      backgroundColor: '#A9A9A9',
    },
    loadingIndicator: {
      marginRight: 8,
    },      
    buttonText: {
      color: '#fff', 
      fontWeight: 'bold' ,
      fontSize: 16,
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