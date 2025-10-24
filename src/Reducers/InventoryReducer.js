const InventoryState = {

    inventoryGroupDetailsModal: [],
    inventoryGroupDetailsIn: false,
    inventoryGroupDetailsSuccess: false,
    inventoryGroupDetailsError: '',

    inventoryGroupDataDetailsModal: [],
    inventoryGroupDataDetailsIn: false,
    inventoryGroupDataDetailsSuccess: false,
    inventoryGroupDataDetailsError: '',

}


export const InventoryDetails = function (state = InventoryState, action) {
    switch (action.type) {
        case 'INVENTORY_GROUP_API_START':
            return Object.assign({}, state, { inventoryGroupDetailsIn: true, inventoryGroupDetailsSuccess: false })
        case 'INVENTORY_GROUP_API_SUCCESS':
            return Object.assign({}, state, { inventoryGroupDetailsModal: action.payload, inventoryGroupDetailsIn: false, inventoryGroupDetailsSuccess: true })
        case 'INVENTORY_GROUP_API_FAILURE':
            return Object.assign({}, state, { inventoryGroupDetailsError: action.payload, inventoryGroupDetailsIn: false, inventoryGroupDetailsSuccess: false })
        case 'SET_IS_INVENTORY_GROUP_API_SUCCESS':
            return Object.assign({}, state, { inventoryGroupDetailsSuccess: false })
        case 'SET_IS_INVENTORY_GROUP_API_FAILURE':
            return Object.assign({}, state, { inventoryGroupDetailsError: '' })

        case 'INVENTORY_GROUPS_DATA_START':
            return Object.assign({}, state, { inventoryGroupDataDetailsIn: true, inventoryGroupDataDetailsSuccess: false })
        case 'INVENTORY_GROUPS_DATA_SUCCESS':
            return Object.assign({}, state, { inventoryGroupDataDetailsModal: action.payload, inventoryGroupDataDetailsIn: false, inventoryGroupDataDetailsSuccess: true })
        case 'INVENTORY_GROUPS_DATA_FAILURE':
            return Object.assign({}, state, { inventoryGroupDataDetailsError: action.payload, inventoryGroupDataDetailsIn: false, inventoryGroupDataDetailsSuccess: false })
        case 'SET_IS_INVENTORY_GROUPS_DATA_SUCCESS':
            return Object.assign({}, state, { inventoryGroupDataDetailsSuccess: false })
        case 'SET_IS_INVENTORY_GROUPS_DATA_FAILURE':
            return Object.assign({}, state, { inventoryGroupDataDetailsError: '' })

        default:
            return state;
    }
 }