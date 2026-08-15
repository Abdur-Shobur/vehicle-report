'use client';

import { Field, FieldError, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import type { CreateCustomerInput } from '@/schemas/customer.schema';
import type { UseFormReturn } from 'react-hook-form';

interface CustomerFormFieldsProps {
	form: UseFormReturn<CreateCustomerInput>;
	idPrefix?: string;
}

export function CustomerFormFields({
	form,
	idPrefix = 'customer',
}: CustomerFormFieldsProps) {
	const {
		register,
		formState: { errors },
	} = form;

	return (
		<div className="grid gap-4">
			<div className="grid gap-4 sm:grid-cols-2">
				<Field data-invalid={!!errors.customerCode}>
					<FieldLabel htmlFor={`${idPrefix}-customerCode`}>
						Customer Code
					</FieldLabel>
					<Input
						id={`${idPrefix}-customerCode`}
						placeholder="CUS-000001"
						aria-invalid={!!errors.customerCode}
						{...register('customerCode')}
					/>
					<FieldError errors={[errors.customerCode]} />
				</Field>

				<Field data-invalid={!!errors.companyName}>
					<FieldLabel htmlFor={`${idPrefix}-companyName`}>
						Company Name
					</FieldLabel>
					<Input
						id={`${idPrefix}-companyName`}
						placeholder="Acme Motors Ltd."
						aria-invalid={!!errors.companyName}
						{...register('companyName')}
					/>
					<FieldError errors={[errors.companyName]} />
				</Field>
			</div>

			<div className="grid gap-4 sm:grid-cols-2">
				<Field data-invalid={!!errors.contactPerson}>
					<FieldLabel htmlFor={`${idPrefix}-contactPerson`}>
						Contact Person
					</FieldLabel>
					<Input
						id={`${idPrefix}-contactPerson`}
						placeholder="John Smith"
						{...register('contactPerson')}
					/>
					<FieldError errors={[errors.contactPerson]} />
				</Field>

				<Field data-invalid={!!errors.phone}>
					<FieldLabel htmlFor={`${idPrefix}-phone`}>Phone</FieldLabel>
					<Input
						id={`${idPrefix}-phone`}
						placeholder="+880 1XXX-XXXXXX"
						aria-invalid={!!errors.phone}
						{...register('phone')}
					/>
					<FieldError errors={[errors.phone]} />
				</Field>
			</div>

			<div className="grid gap-4 sm:grid-cols-2">
				<Field data-invalid={!!errors.email}>
					<FieldLabel htmlFor={`${idPrefix}-email`}>Email</FieldLabel>
					<Input
						id={`${idPrefix}-email`}
						type="email"
						placeholder="contact@company.com"
						{...register('email')}
					/>
					<FieldError errors={[errors.email]} />
				</Field>

				<Field data-invalid={!!errors.city}>
					<FieldLabel htmlFor={`${idPrefix}-city`}>City</FieldLabel>
					<Input
						id={`${idPrefix}-city`}
						placeholder="Dhaka"
						{...register('city')}
					/>
					<FieldError errors={[errors.city]} />
				</Field>
			</div>

			<Field data-invalid={!!errors.address}>
				<FieldLabel htmlFor={`${idPrefix}-address`}>Address</FieldLabel>
				<Input
					id={`${idPrefix}-address`}
					placeholder="Street, area, postal code"
					{...register('address')}
				/>
				<FieldError errors={[errors.address]} />
			</Field>

			<Field data-invalid={!!errors.notes}>
				<FieldLabel htmlFor={`${idPrefix}-notes`}>Notes</FieldLabel>
				<Textarea
					id={`${idPrefix}-notes`}
					placeholder="Internal notes about this customer..."
					rows={4}
					{...register('notes')}
				/>
				<FieldError errors={[errors.notes]} />
			</Field>
		</div>
	);
}
