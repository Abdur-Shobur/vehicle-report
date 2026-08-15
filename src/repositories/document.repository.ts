import { DocumentModel, PhotoModel } from '@/lib/db';
import { BaseRepository } from '@/lib/api/pagination';

export class DocumentRepository extends BaseRepository<unknown> {
	constructor() {
		super(DocumentModel);
	}
}

export class PhotoRepository extends BaseRepository<unknown> {
	constructor() {
		super(PhotoModel);
	}
}

export const documentRepository = new DocumentRepository();
export const photoRepository = new PhotoRepository();
