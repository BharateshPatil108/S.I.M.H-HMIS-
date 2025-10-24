import { StyleSheet, Text, View, FlatList } from 'react-native'
import React, { useState, useEffect } from 'react'
import { Card } from 'react-native-paper';
import { connect } from 'react-redux';
import { useRoute } from '@react-navigation/native';
import LinearGradient from 'react-native-linear-gradient';
import * as InventoryActions from '../../../Actions/InventoryActions';
import LineDotsLoader from '../LineDotsLoader';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useTranslation } from 'react-i18next';

const StockDetails = (props) => {
    const { t } = useTranslation();
    const route = useRoute();
    const { hostel_id, group_id} = route.params;
    const [selectedGorupDataList, setSelectedGorupDataList] = useState([]);
    const [loading, setLoading] = useState(true);
    const [language, setLanguage] = useState('en'); 
    const ChangeLanguage = AsyncStorage.getItem('appLanguage')

  useEffect(() => {
    const loadLanguagePreference = async () => {
      const savedLanguage = await AsyncStorage.getItem('appLanguage');
      if (savedLanguage) {
        setLanguage(savedLanguage);
      }
    };
    loadLanguagePreference();
  }, [ChangeLanguage]);

    useEffect(()=> {
      setSelectedGorupDataList([])
        setLoading(true);
            // console.log("groupId:-",group_id, hostel_id)
            const fields = {
              hostel_id: hostel_id,
              group_id: group_id,
            }
          props.InventoryGroupsData(fields);

    },[hostel_id, group_id]);

    useEffect(()=> {
      if(props.inventoryGroupDataDetailsSuccess){
        const groupDataListData = props.inventoryGroupDataDetailsModal.inventory_item_list;
        setSelectedGorupDataList(groupDataListData);
        setLoading(false);
      }
      setLoading(false);
    },[props.inventoryGroupDataDetailsSuccess]);

  return (
    <View style={styles.container}>
        {loading ? (
            <View style={styles.loadContainer}>
              <LineDotsLoader color="#094e85" size={15} dotsNumber={7} betweenSpace={8} />
            </View>
        ): (
            <>
    <View style={styles.infoRow}>
      <Text style={styles.label}>{t('group_name')}</Text>
      <Text style={styles.colon}>:</Text>
      <Text style={styles.value}>{language === 'en' ? props.inventoryGroupDataDetailsModal?.group_name :  props.inventoryGroupDataDetailsModal?.group_name_k || 'No Group Name'}</Text>
    </View>

    <LinearGradient colors={['#094e85', '#2b5e94']} style={styles.tableHeaderContainer}>
        <Text style={[styles.tableHeader, styles.serialNo]}>{t('Sl_no')}</Text>
        <Text style={[styles.tableHeader, styles.itemNameHeader]}>{t('item_Name')}</Text>
        <Text style={[styles.tableHeader, styles.quantityHeader]}>{t('Quantity_in_Stock')}</Text>
    </LinearGradient>

      <FlatList
        data={selectedGorupDataList}
        keyExtractor={(item, index) => item.item_id.toString()}
        renderItem={({ item, index }) => (
        <Card style={styles.cardFlatlist}>
          <View style={styles.tableRowContainer}>
            <Text style={[styles.tableRow, styles.serialNo]}>{index + 1}</Text>
            <Text style={[styles.tableRow, styles.itemNameRow]}>{language === 'en' ? item.item_name : item.item_name_k}</Text>
            <Text style={[styles.tableRow, styles.quantityRow]}>{`${item.item_quantity} ${item.item_uom}`}</Text>
          </View>
        </Card>
        )}
      />
      </>
        )}
    </View>
  )
}

function mapStateToProps(state) {
    return {

        inventoryGroupDataDetailsModal: state.InventoryDetails.inventoryGroupDataDetailsModal,
        inventoryGroupDataDetailsIn: state.InventoryDetails.inventoryGroupDataDetailsIn,
        inventoryGroupDataDetailsSuccess: state.InventoryDetails.inventoryGroupDataDetailsSuccess,
        inventoryGroupDataDetailsError: state.InventoryDetails.inventoryGroupDataDetailsError,
    }
}

function mapDispatchToProps(dispatch) {
    return {
        InventoryGroupsData: (fields) => dispatch(InventoryActions.InventoryGroupsData(fields)),
        setInventoryGroupsDataSuccess: () => dispatch(InventoryActions.setInventoryGroupsDataSuccess()),
        setInventoryGroupsDataError: () => dispatch(InventoryActions.setInventoryGroupsDataError()),
    }
}

const styles = StyleSheet.create({
    container: {
      flex: 1,
      padding: 10,
    },
    loadContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#fff',
    },
    infoRow: {
      flexDirection: 'row',
      alignItems: 'center',
      marginTop: 20,
      marginBottom: 20,
      margin: 20,
      justifyContent: 'center',
      },
      label: {
      fontSize: 18,
      color: 'blue',
      fontWeight: '600',
      width: 120,
      lineHeight: 25,
      textAlign: 'right',
      },
      value: {
      fontSize: 18,
      flex: 1,
      lineHeight: 25,
      color: '#000',
      textAlign: 'left',
      flexWrap: 'wrap',
      },
      colon: {
      marginHorizontal: 10,
      paddingBottom: 4,
      color: '#000',
      fontSize: 16,
      fontWeight: 'bold',
      lineHeight: 25,
      },
    tableHeaderContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingVertical: 10,
        borderRadius: 5,
        marginBottom: 5,
        paddingHorizontal: 10,
      },
      tableHeader: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#ffffff',
        textAlign: 'center',
      },
      serialNo: {
        flex: 1.2,
      },
      itemNameHeader: {
        flex: 3,
      },
      quantityHeader: {
        flex: 1.8,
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
      tableRowContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingVertical: 10,
        borderBottomWidth: 1,
        borderBottomColor: '#dee2e6',
        paddingHorizontal: 10,
      },
      tableRow: {
        fontSize: 14,
        lineHeight: 25,
        fontWeight: '500',
        textAlign: 'center',
        color: '#333',
      },
      itemNameRow: {
        flex: 3,
      },
      quantityRow: {
        flex: 1.8,
      },
  });

export default connect(mapStateToProps, mapDispatchToProps)(StockDetails);