const MenusState = {
    MenusModel: [],
    isMenusIn: false,
    isMenusSuccess: false,
    MenusError: '',
    MenusStatus: [],
  }

export const MenusDataReducer = function (state = MenusState, action) {
    switch (action.type) {
      case 'MENUDATA_START':
        return Object.assign({}, state, { isMenusIn: true, isMenusSuccess: false })

      case 'MENUDATA_SUCCESS':
        return Object.assign({}, state, { MenusModel: action.payload, isMenusIn: false, isMenusSuccess: true })
  
      case 'MENUDATA_FAILURE':
        return Object.assign({}, state, { MenusError: action.payload, isMenusIn: false, isMenusSuccess: false })
  
      case 'SET_IS_MENUDATA_SUCCESS':
        return Object.assign({}, state, { isMenusSuccess: false })
  
      case 'SET_MENUDATA_ERROR':
        return Object.assign({}, state, { MenusError: '' })

      default:
        return state;
    }
  
  }