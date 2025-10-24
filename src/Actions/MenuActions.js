// import axios from 'axios'
// import { APIs } from '../constants/API_Constraints';
// import axiosInstance from '../screens/Utils/axiosInstance';

// //Menus
// export const MenusDataAction = (designationId) => {
//     // console.log("=====",APIs + '/api/Common/Get_Menu_Details_By_Designation?designation_id='+designationId)
//     return (dispatch) => {
//         dispatch({ type: 'MENUDATA_START' })
//         axiosInstance.get(APIs + '/api/Common/Get_Mobile_Menu_Details_By_Designation?designation_id='+designationId)
//             .then(function (response) {
//                 dispatch({ type: 'MENUDATA_SUCCESS', payload: response.data })
//                 console.log(response)
//             }).catch(function (error) {
//                 dispatch({ type: 'MENUDATA_FAILURE', payload: error })
//                 // console.log(error)
//             })
//     }
// }


// // set isloginSuccess to initial state
// export const setMenusSuccess = () => {
//     return (dispatch) => {
//         dispatch({ type: 'SET_IS_MENUDATA_SUCCESS' })
//     }
// }

// // set loginError to initial state
// export const setMenusError = () => {
//     return (dispatch) => {
//         dispatch({ type: 'SET_MENUDATA_ERROR' })
//     }
// }


import { APIs } from '../constants/API_Constraints';
import axiosInstance from '../screens/Utils/axiosInstance';

// Menus Data Action
export const MenusDataAction = (designationId) => {
    return async (dispatch) => {
        dispatch({ type: 'MENUDATA_START' });

        try {
            const response = await axiosInstance(`/api/Common/Get_Mobile_Menu_Details_By_Designation?designation_id=${designationId}`, 'GET');
            
            dispatch({ type: 'MENUDATA_SUCCESS', payload: response});
            // console.log('Menu Data:', response);
        } catch (error) {
            dispatch({ type: 'MENUDATA_FAILURE', payload: error });
            // console.log('Menu Data Error:', error);
        }
    };
};

// Set Success State
export const setMenusSuccess = () => (dispatch) => {
    dispatch({ type: 'SET_IS_MENUDATA_SUCCESS' });
};

// Set Error State
export const setMenusError = () => (dispatch) => {
    dispatch({ type: 'SET_MENUDATA_ERROR' });
};
