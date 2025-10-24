import { APIs } from '../constants/API_Constraints';
import axiosInstance from '../screens/Utils/axiosInstance';

// export const InventoryGroups = (fields) => {
//     return (dispatch, getState) => {
//        dispatch({ type: 'INVENTORY_GROUP_API_START' })
//        console.log("Inventory Group fields:- ",APIs+'/InventoryMobile/getValidGroupsByHostel?hostel_id='+fields)
//        axiosInstance.get(APIs+'/InventoryMobile/getValidGroupsByHostel?hostel_id='+fields)
//        .then(function (response) {
//             dispatch({ type: 'INVENTORY_GROUP_API_SUCCESS', payload: response.data
//         })
//         console.log("INVENTORY_GROUP_API_SUCCESS",response.data)
//         })
//         .catch(function (error) {
//             dispatch({ type: 'INVENTORY_GROUP_API_FAILURE', payload: error })
//         })
//     }
// }

export const InventoryGroups = (fields) => {
    return async (dispatch, getState) => {
        dispatch({ type: 'INVENTORY_GROUP_API_START' });

        // Ensure `fields` and `APIs` are valid before forming the URL
        if (!fields) {
            // console.log("❌ Error: fields is null or undefined");
            dispatch({ type: 'INVENTORY_GROUP_API_FAILURE', payload: "Invalid fields data" });
            return;
        }

        const url = `/InventoryMobile/getValidGroupsByHostel?hostel_id=${fields}`;
        // console.log("Inventory Group API URL:", url);

        try {
            const response = await axiosInstance(url, 'GET');
            dispatch({ type: 'INVENTORY_GROUP_API_SUCCESS', payload: response });
            // console.log("INVENTORY_GROUP_API_SUCCESS", response);
        } catch (error) {
            dispatch({ type: 'INVENTORY_GROUP_API_FAILURE', payload: error });
            // console.log("INVENTORY_GROUP_API_FAILURE", error);
        }
    };
};


export const setInventoryGroupsSuccess = () => {
    return (dispatch, getState) => {
        dispatch({ type: 'SET_IS_INVENTORY_GROUP_API_SUCCESS' })
    }
}

export const setInventoryGroupsError = () => {
    return (dispatch, getState) => {
        dispatch({ type: 'SET_IS_INVENTORY_GROUP_API_FAILURE' })
    }
}

// export const InventoryGroupsData = (fields) => {
//     return (dispatch, getState) => {
//        dispatch({ type: 'INVENTORY_GROUPS_DATA_START' })
//        console.log("Inventory Group Data fields:- ",APIs+`/InventoryMobile/getStockDetailsByGroup?hostel_id=${fields.hostel_id}&group_id=${fields.group_id}`)
//        axiosInstance.get(APIs+`/InventoryMobile/getStockDetailsByGroup?hostel_id=${fields.hostel_id}&group_id=${fields.group_id}`)
//        .then(function (response) {
//             dispatch({ type: 'INVENTORY_GROUPS_DATA_SUCCESS', payload: response.data
//         })
//         console.log("INVENTORY_GROUPS_DATA_SUCCESS",response.data)
//         })
//         .catch(function (error) {
//             dispatch({ type: 'INVENTORY_GROUPS_DATA_FAILURE', payload: error })
//         })
//     }
// }

export const InventoryGroupsData = (fields) => {
    return async (dispatch, getState) => {
        dispatch({ type: 'INVENTORY_GROUPS_DATA_START' });
        // console.log("Inventory Group Data fields:- ", APIs + `/InventoryMobile/getStockDetailsByGroup?hostel_id=${fields.hostel_id}&group_id=${fields.group_id}`);
        
        try {
            const response = await axiosInstance(`/InventoryMobile/getStockDetailsByGroup?hostel_id=${fields.hostel_id}&group_id=${fields.group_id}`, 'GET');
            dispatch({ type: 'INVENTORY_GROUPS_DATA_SUCCESS', payload: response });
            // console.log("INVENTORY_GROUPS_DATA_SUCCESS", response);
        } catch (error) {
            dispatch({ type: 'INVENTORY_GROUPS_DATA_FAILURE', payload: error });
            // console.log("INVENTORY_GROUPS_DATA_FAILURE", error);
        }
    };
};

export const setInventoryGroupsDataSuccess = () => {
    return (dispatch, getState) => {
        dispatch({ type: 'SET_IS_INVENTORY_GROUPS_DATA_SUCCESS' })
    }
}

export const setInventoryGroupsDataError = () => {
    return (dispatch, getState) => {
        dispatch({ type: 'SET_IS_INVENTORY_GROUPS_DATA_FAILURE' })
    }
}