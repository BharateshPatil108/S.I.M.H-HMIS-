import { StyleSheet } from 'react-native'
import React from 'react'
import FoodInventoryStockDetails from '../Components/uiScreens/FoodInventoryStockDetails'

const FoodInventoryStockDetailsPresentational = (props) => {
  return (
    <FoodInventoryStockDetails
        hostel_Code={props.hostel_Code}
        user_post_name={props.user_post_name}
        dept_Name={props.dept_Name}
        designationId={props.designationId}
        level_id = { props.level_id }
        district_Name={props.district_Name}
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
        taluk_name={props.taluk_name}
        language={props.language}
        groupList={props.groupList}
        selectedGroupId={props.selectedGroupId}
        setSelectedGroupId={props.setSelectedGroupId}
        handlePress={props.handlePress}
    />
  )
}

export default FoodInventoryStockDetailsPresentational

const styles = StyleSheet.create({})