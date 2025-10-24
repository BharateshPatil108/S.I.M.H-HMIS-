import React from 'react'
import SubmitHostelInspectionReport from '../Components/uiScreens/SubmitHostelInspectionReport'

const SubmitHostelInspectionReportPresentational = (props) => {
  return (
    <SubmitHostelInspectionReport
      username={props.username}
      designationId={props.designationId}
      level_id = { props.level_id }
      matricData={props.matricData}
      taluk_Name={props.taluk_Name}
      dept_Name={props.dept_Name}
      district_Name={props.district_Name}
      hostelCodeList={props.hostelCodeList}
      selectedHostelType={props.selectedHostelType}
      setSelectedHostelType={props.setSelectedHostelType}
      selectedHostelCode={props.selectedHostelCode}
      setSelectedHostelCode={props.setSelectedHostelCode}
      setSelectedHostelCodeName={props.setSelectedHostelCodeName}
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
      designation={props.designation}
      inspectionDate={props.inspectionDate}
      inspectionOfficerName={props.inspectionOfficerName}
      language={props.language}
      handlePress={props.handlePress}
      dissableNext={props.dissableNext}
    />
  )
}

export default SubmitHostelInspectionReportPresentational