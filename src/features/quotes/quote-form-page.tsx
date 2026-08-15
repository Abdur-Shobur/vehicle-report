'use client';

import * as React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'sonner';
import { ArrowLeft } from 'lucide-react';
import {
	createQuoteSchema,
	updateQuoteSchema,
	type CreateQuoteInput,
} from '@/schemas/quote.schema';
import { defaultQuoteFormValues } from '@/features/quotes/quote-utils';
import type { QuoteWithItems } from '@/features/quotes/quote-utils';
import { QuoteFormFields } from '@/features/quotes/quote-form-fields';
import {
	QuoteItemsEditor,
	QuoteTotalsSummary,
} from '@/features/quotes/quote-items-editor';
import { PageHeader } from '@/components/shared/page-header';
import { useAppDispatch, useEntityDetail } from '@/store/hooks';
import {
	clearQuoteDetailError,
	createQuote,
	fetchQuoteById,
	updateQuote,
} from '@/store/slices/quote.slice';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Spinner } from '@/components/ui/spinner';

interface QuoteFormPageProps {
	mode: 'create' | 'edit';
	quoteId?: string;
}

export function QuoteFormPage({ mode, quoteId }: QuoteFormPageProps) {
	const router = useRouter();
	const dispatch = useAppDispatch();
	const { selected, loading } = useEntityDetail(
		(state) => state.quote,
		clearQuoteDetailError
	);
	const isEdit = mode === 'edit';
	const quote = selected as QuoteWithItems | null;

	const form = useForm<CreateQuoteInput>({
		resolver: zodResolver(
			isEdit ? updateQuoteSchema.omit({ id: true }) : createQuoteSchema
		),
		defaultValues: defaultQuoteFormValues,
	});

	React.useEffect(() => {
		if (isEdit && quoteId) {
			void dispatch(fetchQuoteById(quoteId));
		}
	}, [dispatch, isEdit, quoteId]);

	React.useEffect(() => {
		if (isEdit && quote && quote._id === quoteId) {
			form.reset({
				customerId: quote.customerId,
				vehicleId: quote.vehicleId,
				notes: quote.notes ?? '',
				taxAmount: quote.taxAmount,
				items:
					quote.items?.map((item) => ({
						itemType: item.itemType,
						itemCode: item.itemCode ?? '',
						description: item.description,
						quantity: item.quantity,
						unitPrice: item.unitPrice,
						totalPrice: item.totalPrice,
					})) ?? defaultQuoteFormValues.items,
			});
		}
	}, [isEdit, quote, quoteId, form]);

	const onSubmit = form.handleSubmit(async (data) => {
		if (isEdit && quoteId) {
			const result = await dispatch(updateQuote({ ...data, id: quoteId }));
			if (updateQuote.fulfilled.match(result)) {
				toast.success('Quote updated successfully.');
				router.push(`/quotes/${quoteId}`);
			} else {
				toast.error('Failed to update quote.');
			}
			return;
		}

		const result = await dispatch(createQuote(data));
		if (createQuote.fulfilled.match(result)) {
			toast.success('Quote created successfully.');
			router.push(`/quotes/${result.payload._id}`);
		} else {
			toast.error('Failed to create quote.');
		}
	});

	if (isEdit && loading && !quote) {
		return (
			<div className="flex justify-center py-20">
				<Spinner className="size-8" />
			</div>
		);
	}

	return (
		<div className="mx-auto flex w-full max-w-5xl flex-col gap-6">
			<div className="flex items-center gap-3">
				<Button variant="ghost" size="icon" asChild>
					<Link href={isEdit && quoteId ? `/quotes/${quoteId}` : '/quotes'}>
						<ArrowLeft className="size-4" />
					</Link>
				</Button>
				<PageHeader
					title={isEdit ? 'Edit Quote' : 'Create Quote'}
					description={
						isEdit
							? 'Update quote details and line items.'
							: 'Build a new quote with parts, labor, and services.'
					}
				/>
			</div>

			<Card>
				<CardContent className="space-y-8 pt-6">
					<form onSubmit={onSubmit} className="space-y-8">
						<QuoteFormFields form={form} />
						<QuoteItemsEditor form={form} />
						<QuoteTotalsSummary form={form} />
						<div className="flex justify-end gap-2">
							<Button type="button" variant="outline" asChild>
								<Link href={isEdit && quoteId ? `/quotes/${quoteId}` : '/quotes'}>
									Cancel
								</Link>
							</Button>
							<Button type="submit" disabled={form.formState.isSubmitting}>
								{isEdit ? 'Save Quote' : 'Create Quote'}
							</Button>
						</div>
					</form>
				</CardContent>
			</Card>
		</div>
	);
}
