import authReducer from './auth.slice';
import customerReducer from './customer.slice';
import vehicleReducer from './vehicle.slice';
import quoteReducer from './quote.slice';
import workOrderReducer from './work-order.slice';
import warehouseReducer from './warehouse.slice';
import supplierReducer from './supplier.slice';
import documentReducer from './document.slice';
import dashboardReducer from './dashboard.slice';

export const rootReducer = {
	auth: authReducer,
	customer: customerReducer,
	vehicle: vehicleReducer,
	quote: quoteReducer,
	workOrder: workOrderReducer,
	warehouse: warehouseReducer,
	supplier: supplierReducer,
	document: documentReducer,
	dashboard: dashboardReducer,
};
