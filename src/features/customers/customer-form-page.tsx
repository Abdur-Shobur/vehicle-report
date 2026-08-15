'use client';

import * as React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'sonner';
import { ArrowLeft } from 'lucide-react';
import {
	createCustomerSchema,
	updateCustomerSchema,
	type CreateCustomerInput,
} from '@/schemas/customer.schema';
import {
	defaultCustomerFormValues,
	generateCustomerCode,
} from '@/features/customers/customer-utils';
import { CustomerFormFields } from '@/features/customers/customer-form-fields';
import { PageHeader } from '@/components/shared/page-header';
import { useAppDispatch, useEntityDetail } from '@/store/hooks';
import {
	createCustomer,
	fetchCustomerById,
	updateCustomer,
	clearCustomerDetailError,
} from '@/store/slices/customer.slice';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Spinner } from '@/components/ui/spinner';

interface CustomerFormPageProps {
	mode: 'create' | 'edit';
	customerId?: string;
}

export function CustomerFormPage({ mode, customerId }: CustomerFormPageProps) {
	const router = useRouter();
	const dispatch = useAppDispatch();
	const { selected: customer, loading } = useEntityDetail(
		(state) => state.customer,
		clearCustomerDetailError
	);
	const isEdit = mode === 'edit';

	const form = useForm<CreateCustomerInput>({
		resolver: zodResolver(isEdit ? updateCustomerSchema.omit({ id: true }) : createCustomerSchema),
		defaultValues: {
			...defaultCustomerFormValues,
			customerCode: generateCustomerCode(),
		},
	});

	React.useEffect(() => {
		if (isEdit && customerId) {
			void dispatch(fetchCustomerById(customerId));
		}
	}, [dispatch, isEdit, customerId]);

	React.useEffect(() => {
		if (isEdit && customer && customer._id === customerId) {
			form.reset({
				customerCode: customer.customerCode,
				companyName: customer.companyName,
				contactPerson: customer.contactPerson ?? '',
				phone: customer.phone,
				email: customer.email ?? '',
				address: customer.address ?? '',
				city: customer.city ?? '',
				notes: customer.notes ?? '',
			});
		}
	}, [isEdit, customer, customerId, form]);

	const onSubmit = form.handleSubmit(async (data) => {
		if (isEdit && customerId) {
			const result = await dispatch(
				updateCustomer({ ...data, id: customerId })
			);
			if (updateCustomer.fulfilled.match(result)) {
				toast.success('Customer updated successfully.');
				router.push(`/customers/${customerId}`);
			} else {
				toast.error('Failed to update customer.');
			}
			return;
		}

		const result = await dispatch(createCustomer(data));
		if (createCustomer.fulfilled.match(result)) {
			toast.success('Customer created successfully.');
			router.push(`/customers/${result.payload._id}`);
		} else {
			toast.error('Failed to create customer.');
		}
	});

	if (isEdit && loading && !customer) {
		return (
			<div className="flex justify-center py-20">
				<Spinner className="size-8" />
			</div>
		);
	}

	return (
		<div className="mx-auto flex w-full max-w-3xl flex-col gap-6">
			<div className="flex items-center gap-3">
				<Button variant="ghost" size="icon" asChild>
					<Link href={isEdit && customerId ? `/customers/${customerId}` : '/customers'}>
						<ArrowLeft className="size-4" />
					</Link>
				</Button>
				<PageHeader
					title={isEdit ? 'Edit Customer' : 'Create Customer'}
					description={
						isEdit
							? 'Update customer profile and contact information.'
							: 'Add a new customer to the system.'
					}
				/>
			</div>

			<Card>
				<CardContent className="pt-6">
					<form onSubmit={onSubmit} className="space-y-6">
						<CustomerFormFields
							form={form}
							idPrefix={isEdit ? 'edit-customer' : 'create-customer'}
						/>
						<div className="flex justify-end gap-2">
							<Button type="button" variant="outline" asChild>
								<Link
									href={
										isEdit && customerId
											? `/customers/${customerId}`
											: '/customers'
									}
								>
									Cancel
								</Link>
							</Button>
							<Button type="submit" disabled={form.formState.isSubmitting}>
								{isEdit ? 'Save Changes' : 'Create Customer'}
							</Button>
						</div>
					</form>
				</CardContent>
			</Card>
		</div>
	);
}
