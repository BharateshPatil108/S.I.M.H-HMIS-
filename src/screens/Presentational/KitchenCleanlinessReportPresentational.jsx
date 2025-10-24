import React from 'react'
import KitchenCleanlinessReport from '../Components/uiScreens/KitchenCleanlinessReport'

const KitchenCleanlinessReportPresentational = (props) => {
  return (
    <KitchenCleanlinessReport 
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
        rows={props.rows}
        handlePress={props.handlePress}
        loading={props.loading}
        setLoading={props.setLoading}
        language={props.language}
    />
  )
}

export default KitchenCleanlinessReportPresentational