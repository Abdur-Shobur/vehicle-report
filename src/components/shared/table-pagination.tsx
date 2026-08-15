'use client';

import { Button } from '@/components/ui/button';
import {
	Pagination,
	PaginationContent,
	PaginationEllipsis,
	PaginationItem,
	PaginationNext,
	PaginationPrevious,
} from '@/components/ui/pagination';
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from '@/components/ui/select';
import { PAGE_SIZE_OPTIONS, getPaginationPages } from '@/hooks/use-pagination';

interface TablePaginationProps {
	page: number;
	pageSize: number;
	totalPages: number;
	totalItems: number;
	rangeStart: number;
	rangeEnd: number;
	onPageChange: (page: number) => void;
	onPageSizeChange: (pageSize: number) => void;
	showPageInput?: boolean;
}

export function TablePagination({
	page,
	pageSize,
	totalPages,
	totalItems,
	rangeStart,
	rangeEnd,
	onPageChange,
	onPageSizeChange,
}: TablePaginationProps) {
	const pages = getPaginationPages(page, totalPages);

	if (totalItems === 0) {
		return null;
	}

	return (
		<div className="flex flex-col  gap-4 border-t px-4 py-3 lg:flex-row  items-center lg:justify-between">
			<p className="text-sm text-muted-foreground">
				Showing {rangeStart} to {rangeEnd} of {totalItems} results
			</p>

			<div className="flex  gap-3 items-center sm:gap-6 w-full lg:w-auto justify-center">
				<div className="flex items-center gap-2">
					<span className="text-sm text-muted-foreground hidden sm:block">
						Rows per page
					</span>
					<Select
						value={String(pageSize)}
						onValueChange={(value) => onPageSizeChange(Number(value))}
					>
						<SelectTrigger className="h-8 w-[70px]">
							<SelectValue />
						</SelectTrigger>
						<SelectContent>
							{PAGE_SIZE_OPTIONS.map((size) => (
								<SelectItem key={size} value={String(size)}>
									{size}
								</SelectItem>
							))}
						</SelectContent>
					</Select>
				</div>

				<div className="overflow-x-auto">
					<Pagination className="mx-0 w-max">
						<PaginationContent>
							<PaginationItem>
								<PaginationPrevious
									href="#"
									onClick={(e) => {
										e.preventDefault();
										if (page > 1) onPageChange(page - 1);
									}}
									className={
										page <= 1 ? 'pointer-events-none opacity-50' : undefined
									}
								/>
							</PaginationItem>

							{pages.map((pageNumber, index) =>
								pageNumber === 'ellipsis' ? (
									<PaginationItem key={`ellipsis-${index}`}>
										<PaginationEllipsis />
									</PaginationItem>
								) : (
									<PaginationItem key={pageNumber}>
										<Button
											variant={page === pageNumber ? 'outline' : 'ghost'}
											size="icon"
											className="size-8"
											onClick={() => onPageChange(pageNumber)}
										>
											{pageNumber}
										</Button>
									</PaginationItem>
								)
							)}

							<PaginationItem>
								<PaginationNext
									href="#"
									onClick={(e) => {
										e.preventDefault();
										if (page < totalPages) onPageChange(page + 1);
									}}
									className={
										page >= totalPages
											? 'pointer-events-none opacity-50'
											: undefined
									}
								/>
							</PaginationItem>
						</PaginationContent>
					</Pagination>
				</div>
			</div>
		</div>
	);
}
