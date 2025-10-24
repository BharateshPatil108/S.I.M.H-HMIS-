import React from 'react'
import ListOfHostelInspectionReport from '../Components/uiScreens/ListOfHostelInspectionReport'

const ListOfHostelInspectionReportPresentational = (props) => {
  return (
    <ListOfHostelInspectionReport 
        hostel_Code={props.hostel_Code}
        loading={props.loading}
        setLoading={props.setLoading}
        data={props.data}
        handlePress={props.handlePress}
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
        selectedMonth={props.selectedMonth}
        setSelectedMonth={props.setSelectedMonth}
        selectedYear={props.selectedYear}
        setSelectedYear= {props.setSelectedYear}
        listOfAllInspectionReports = { props.listOfAllInspectionReports }
    />
  )
}

export default ListOfHostelInspectionReportPresentational