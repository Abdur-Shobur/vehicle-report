import type {
	CreateDocumentInput,
	SearchDocumentInput,
} from '@/schemas/document.schema';
import type { Document } from '@/types';
import { createEntitySlice } from '../create-entity-slice';

type DocumentFilters = {
	search: string;
	documentType: string;
	customerId: string;
	vehicleId: string;
	workOrderId: string;
};

const { slice: documentSlice, thunks: documentThunks } = createEntitySlice<
	Document,
	DocumentFilters,
	CreateDocumentInput,
	CreateDocumentInput & { id: string },
	SearchDocumentInput
>({
	name: 'document',
	basePath: '/api/documents',
	filters: {
		search: '',
		documentType: '',
		customerId: '',
		vehicleId: '',
		workOrderId: '',
	},
});

export const {
	setFilters: setDocumentFilters,
	clearListError: clearDocumentError,
	clearDetailError: clearDocumentDetailError,
	clearMutationError: clearDocumentMutationError,
	clearSelected: clearSelectedDocument,
	resetState: resetDocumentState,
} = documentSlice.actions;

export const {
	fetchList: fetchDocuments,
	fetchById: fetchDocumentById,
	createOne: createDocument,
	updateOne: updateDocument,
	removeOne: deleteDocument,
} = documentThunks;

export default documentSlice.reducer;
