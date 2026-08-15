'use client';

import * as React from 'react';
import type { CreateQuoteInput } from '@/schemas/quote.schema';
import type { Customer, Vehicle } from '@/types';
import { apiClient } from '@/utils/api-client';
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

interface QuoteFormFieldsProps {
	form: UseFormReturn<CreateQuoteInput>;
}

export function QuoteFormFields({ form }: QuoteFormFieldsProps) {
	const [customers, setCustomers] = React.useState<Customer[]>([]);
	const [vehicles, setVehicles] = React.useState<Vehicle[]>([]);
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
			return;
		}

		async function loadVehicles() {
			const response = await apiClient<{ data: Vehicle[] }>(
				`/api/vehicles?customerId=${customerId}&limit=100`
			);
			if (response.success) setVehicles(response.data.data);
		}
		void loadVehicles();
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
								<SelectTrigger className="w-full" aria-invalid={!!errors.customerId}>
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
			</div>

			<Field data-invalid={!!errors.notes}>
				<FieldLabel htmlFor="quote-notes">Notes</FieldLabel>
				<Textarea
					id="quote-notes"
					placeholder="Additional notes for this quote..."
					rows={3}
					{...register('notes')}
				/>
				<FieldError errors={[errors.notes]} />
			</Field>
		</div>
	);
}
