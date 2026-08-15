import type {
	CreateVehicleInput,
	SearchVehicleInput,
	UpdateVehicleInput,
} from '@/schemas/vehicle.schema';
import type { Vehicle } from '@/types';
import { createEntitySlice } from '../create-entity-slice';

type VehicleFilters = {
	search: string;
	customerId: string;
	brand: string;
};

const { slice: vehicleSlice, thunks: vehicleThunks } = createEntitySlice<
	Vehicle,
	VehicleFilters,
	CreateVehicleInput,
	UpdateVehicleInput,
	SearchVehicleInput
>({
	name: 'vehicle',
	basePath: '/api/vehicles',
	filters: { search: '', customerId: '', brand: '' },
});

export const {
	setFilters: setVehicleFilters,
	clearListError: clearVehicleError,
	clearDetailError: clearVehicleDetailError,
	clearMutationError: clearVehicleMutationError,
	clearSelected: clearSelectedVehicle,
	resetState: resetVehicleState,
} = vehicleSlice.actions;

export const {
	fetchList: fetchVehicles,
	fetchById: fetchVehicleById,
	createOne: createVehicle,
	updateOne: updateVehicle,
	removeOne: deleteVehicle,
} = vehicleThunks;

export default vehicleSlice.reducer;
