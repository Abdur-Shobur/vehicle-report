'use client';

import * as React from 'react';
import type { CreateWorkOrderInput } from '@/schemas/work-order.schema';
import type { Customer, Quote, Vehicle } from '@/types';
import { apiClient } from '@/utils/api-client';
import { workTypeOptions } from '@/features/work-orders/work-order-utils';
import { Field, FieldError, FieldLabel } from '@/components/ui/field';
import { Textarea } from '@/components/ui/textarea';
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from '@/components/ui/select';
import { Controller, type UseFormReturn } from 'react-hook-form';

interface WorkOrderFormFieldsProps {
	form: UseFormReturn<CreateWorkOrderInput>;
}

export function WorkOrderFormFields({ form }: WorkOrderFormFieldsProps) {
	const [customers, setCustomers] = React.useState<Customer[]>([]);
	const [vehicles, setVehicles] = React.useState<Vehicle[]>([]);
	const [quotes, setQuotes] = React.useState<Quote[]>([]);
	const {
		control,
		register,
		watch,
		formState: { errors },
	} = form;

	const customerId = watch('customerId');

	React.useEffect(() => {
		async function loadCustomers() {
			const response = await apiClient<{ data: Customer[] }>(
				'/api/customers?limit=100'
			);
			if (response.success) setCustomers(response.data.data);
		}
		void loadCustomers();
	}, []);

	React.useEffect(() => {
		if (!customerId) {
			setVehicles([]);
			setQuotes([]);
			return;
		}

		async function loadRelated() {
			const [vehicleResponse, quoteResponse] = await Promise.all([
				apiClient<{ data: Vehicle[] }>(
					`/api/vehicles?customerId=${customerId}&limit=100`
				),
				apiClient<{ data: Quote[] }>(
					`/api/quotes?customerId=${customerId}&limit=100`
				),
			]);
			if (vehicleResponse.success) setVehicles(vehicleResponse.data.data);
			if (quoteResponse.success) setQuotes(quoteResponse.data.data);
		}
		void loadRelated();
	}, [customerId]);

	return (
		<div className="grid gap-4">
			<div className="grid gap-4 sm:grid-cols-2">
				<Field data-invalid={!!errors.customerId}>
					<FieldLabel>Customer</FieldLabel>
					<Controller
						control={control}
						name="customerId"
						render={({ field }) => (
							<Select value={field.value} onValueChange={field.onChange}>
								<SelectTrigger
									className="w-full"
									aria-invalid={!!errors.customerId}
								>
									<SelectValue placeholder="Select customer" />
								</SelectTrigger>
								<SelectContent>
									{customers.map((customer) => (
										<SelectItem key={customer._id} value={customer._id}>
											{customer.companyName}
										</SelectItem>
									))}
								</SelectContent>
							</Select>
						)}
					/>
					<FieldError errors={[errors.customerId]} />
				</Field>

				<Field data-invalid={!!errors.workType}>
					<FieldLabel>Work Type</FieldLabel>
					<Controller
						control={control}
						name="workType"
						render={({ field }) => (
							<Select value={field.value} onValueChange={field.onChange}>
								<SelectTrigger className="w-full" aria-invalid={!!errors.workType}>
									<SelectValue placeholder="Select work type" />
								</SelectTrigger>
								<SelectContent>
									{workTypeOptions.map((option) => (
										<SelectItem key={option.value} value={option.value}>
											{option.label}
										</SelectItem>
									))}
								</SelectContent>
							</Select>
						)}
					/>
					<FieldError errors={[errors.workType]} />
				</Field>
			</div>

			<div className="grid gap-4 sm:grid-cols-2">
				<Field>
					<FieldLabel>Vehicle</FieldLabel>
					<Controller
						control={control}
						name="vehicleId"
						render={({ field }) => (
							<Select
								value={field.value || 'none'}
								onValueChange={(value) =>
									field.onChange(value === 'none' ? undefined : value)
								}
								disabled={!customerId}
							>
								<SelectTrigger className="w-full">
									<SelectValue placeholder="Select vehicle (optional)" />
								</SelectTrigger>
								<SelectContent>
									<SelectItem value="none">No vehicle</SelectItem>
									{vehicles.map((vehicle) => (
										<SelectItem key={vehicle._id} value={vehicle._id}>
											{vehicle.plateNumber} · {vehicle.brand} {vehicle.model}
										</SelectItem>
									))}
								</SelectContent>
							</Select>
						)}
					/>
				</Field>

				<Field>
					<FieldLabel>Quote</FieldLabel>
					<Controller
						control={control}
						name="quoteId"
						render={({ field }) => (
							<Select
								value={field.value || 'none'}
								onValueChange={(value) =>
									field.onChange(value === 'none' ? undefined : value)
								}
								disabled={!customerId}
							>
								<SelectTrigger className="w-full">
									<SelectValue placeholder="Link quote (optional)" />
								</SelectTrigger>
								<SelectContent>
									<SelectItem value="none">No quote</SelectItem>
									{quotes.map((quote) => (
										<SelectItem key={quote._id} value={quote._id}>
											{quote.quoteNumber} · Rev {quote.revisionNumber}
										</SelectItem>
									))}
								</SelectContent>
							</Select>
						)}
					/>
				</Field>
			</div>

			<Field data-invalid={!!errors.notes}>
				<FieldLabel htmlFor="work-order-notes">Notes</FieldLabel>
				<Textarea
					id="work-order-notes"
					placeholder="Work instructions, customer requests, or internal notes..."
					rows={3}
					{...register('notes')}
				/>
				<FieldError errors={[errors.notes]} />
			</Field>
		</div>
	);
}
