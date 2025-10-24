import { createStore, applyMiddleware, combineReducers} from 'redux'
import { thunk } from 'redux-thunk'
import { login } from '../Reducers/LoginReducer';
import { MenusDataReducer } from '../Reducers/MenuReducer';
import { KitchenCleanlinessDetails } from '../Reducers/KitchenCleanlinessReportReducer';
import { Daily_Meal_Report } from '../Reducers/DailyMealReportReducer';
import { Comman_Api_Reducer } from '../Reducers/CommanApiReducer';
import { HostelInspectionReportDetails } from '../Reducers/HostelInspectionReportReducers';
import { InventoryDetails } from '../Reducers/InventoryReducer';

const rootReducer = combineReducers({
    login:login,
    MenusDataReducer:MenusDataReducer,
    KitchenCleanlinessDetails:KitchenCleanlinessDetails,
    Daily_Meal_Report:Daily_Meal_Report,
    Comman_Api_Reducer:Comman_Api_Reducer,
    HostelInspectionReportDetails : HostelInspectionReportDetails,
    InventoryDetails: InventoryDetails,
});

//create and maintain single store for the application
const store=  createStore(rootReducer, applyMiddleware(thunk))

export default store