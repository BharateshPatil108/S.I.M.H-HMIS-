import React, { createContext, useState, useContext } from 'react';

// Create a Context
const UserContext = createContext();

// Create a Provider component
export const UserProvider = ({ children }) => {
  const [username, setUsernameContext] = useState('');
  const [designationId, setDesignationId] = useState(null);
  const [designationName, setDesignationName] = useState('');
  const [designation_kname, setDesignation_kName] = useState('');
  const [user_post_id, setUser_post_id] = useState(null);
  const [user_post_name, setUser_post_name] = useState('');
  const [employeed_id, setEmployeed_id] = useState(null);
  const [employeed_name, setEmployeed_name] = useState('');
  const [employeed_KGID_number, setEmployeed_KGID_number] = useState(null);
  const [employee_posting_id, setEmployee_posting_id] = useState(null);
  const [district_Id, setDistrict_Id] = useState(null);
  const [district_Name, setDistrict_Name] = useState('');
  const [dept_Name, setDept_Name] = useState('');
  const [dept_Id, setDept_Id] = useState(null);
  const [taluk_Id, setTaluk_Id] = useState(null);
  const [hostel_Id, setHostel_Id] = useState(null);
  const [token, setToken] = useState('');
  const [level_id, setLevel_id] = useState('');
  const [taluk_Name, setTaluk_Name] = useState('');
  const [hostel_Code, setHostel_Code] = useState('');
  const [logInState, setLogInState] = useState(false);
  const [userType, setUserType] = useState('');

  return (
    <UserContext.Provider value={{ 
      username, 
      setUsernameContext,
      designationId,
      setDesignationId,
      designationName,
      setDesignationName,
      designation_kname,
      setDesignation_kName,
      user_post_id,
      setUser_post_id,
      user_post_name,
      setUser_post_name,
      employeed_id,
      setEmployeed_id,
      employeed_name,
      setEmployeed_name,
      employeed_KGID_number,
      setEmployeed_KGID_number,
      employee_posting_id,
      setEmployee_posting_id,
      district_Id,
      setDistrict_Id,
      district_Name,
      setDistrict_Name,
      dept_Name,
      setDept_Name,
      dept_Id,
      setDept_Id,
      taluk_Id,
      setTaluk_Id,
      hostel_Id,
      setHostel_Id,
      token,
      setToken,
      level_id,
      setLevel_id,
      taluk_Name,
      setTaluk_Name,
      hostel_Code,
      setHostel_Code,
      logInState, 
      setLogInState,
      userType,
      setUserType
     }}>
      {children}    
    </UserContext.Provider>
  );
};

export const useUser = () => useContext(UserContext);