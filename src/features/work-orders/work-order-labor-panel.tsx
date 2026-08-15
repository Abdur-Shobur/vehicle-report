'use client';

import * as React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'sonner';
import { Plus, Trash2 } from 'lucide-react';
import { z } from 'zod';
import { formatDate } from '@/lib/format';
import type { LaborEntry } from '@/types';
import { apiClient } from '@/utils/api-client';
import { dateSchema, moneySchema, optionalString, requiredString } from '@/schemas/fields.schema';
import { objectIdSchema } from '@/schemas/common.schema';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Field, FieldError, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
	Dialog,
	DialogContent,
	DialogFooter,
	DialogHeader,
	DialogTitle,
	DialogTrigger,
} from '@/components/ui/dialog';
import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from '@/components/ui/table';

const addLaborSchema = z.object({
	employeeId: objectIdSchema,
	workDate: dateSchema,
	hours: moneySchema,
	activity: requiredString('Activity is required.'),
	notes: optionalString,
});

type AddLaborInput = z.infer<typeof addLaborSchema>;

interface WorkOrderLaborPanelProps {
	workOrderId: string;
	laborEntries: LaborEntry[];
	onUpdated: () => void;
	readOnly?: boolean;
}

export function WorkOrderLaborPanel({
	workOrderId,
	laborEntries,
	onUpdated,
	readOnly = false,
}: WorkOrderLaborPanelProps) {
	const [open, setOpen] = React.useState(false);
	const [removingId, setRemovingId] = React.useState<string | null>(null);

	const form = useForm<AddLaborInput>({
		resolver: zodResolver(addLaborSchema),
		defaultValues: {
			employeeId: '',
			workDate: new Date().toISOString().slice(0, 10),
			hours: 1,
			activity: '',
			notes: '',
		},
	});

	const onSubmit = form.handleSubmit(async (data) => {
		const response = await apiClient(`/api/work-orders/${workOrderId}/labor`, {
			method: 'POST',
			body: JSON.stringify(data),
		});
		if (response.success) {
			toast.success('Labor entry added.');
			setOpen(false);
			form.reset({
				employeeId: '',
				workDate: new Date().toISOString().slice(0, 10),
				hours: 1,
				activity: '',
				notes: '',
			});
			onUpdated();
		} else {
			toast.error(response.message);
		}
	});

	const handleRemove = async (laborId: string) => {
		setRemovingId(laborId);
		const response = await apiClient(
			`/api/work-orders/${workOrderId}/labor/${laborId}`,
			{ method: 'DELETE' }
		);
		setRemovingId(null);
		if (response.success) {
			toast.success('Labor entry removed.');
			onUpdated();
		} else {
			toast.error(response.message);
		}
	};

	const totalHours = laborEntries.reduce((sum, entry) => sum + entry.hours, 0);

	return (
		<Card>
			<CardHeader className="flex flex-row items-center justify-between space-y-0">
				<CardTitle className="text-base">Labor</CardTitle>
				{!readOnly ? (
					<Dialog open={open} onOpenChange={setOpen}>
						<DialogTrigger asChild>
							<Button size="sm" variant="outline">
								<Plus className="mr-2 size-4" />
								Add Labor
							</Button>
						</DialogTrigger>
						<DialogContent>
							<DialogHeader>
								<DialogTitle>Add Labor Entry</DialogTitle>
							</DialogHeader>
							<form onSubmit={onSubmit} className="space-y-4">
								<Field data-invalid={!!form.formState.errors.employeeId}>
									<FieldLabel>Employee ID</FieldLabel>
									<Input
										placeholder="MongoDB user ObjectId"
										{...form.register('employeeId')}
									/>
									<FieldError errors={[form.formState.errors.employeeId]} />
								</Field>

								<div className="grid gap-4 sm:grid-cols-2">
									<Field data-invalid={!!form.formState.errors.workDate}>
										<FieldLabel>Work Date</FieldLabel>
										<Input type="date" {...form.register('workDate')} />
										<FieldError errors={[form.formState.errors.workDate]} />
									</Field>
									<Field data-invalid={!!form.formState.errors.hours}>
										<FieldLabel>Hours</FieldLabel>
										<Input
											type="number"
											step="0.25"
											min={0}
											{...form.register('hours', { valueAsNumber: true })}
										/>
										<FieldError errors={[form.formState.errors.hours]} />
									</Field>
								</div>

								<Field data-invalid={!!form.formState.errors.activity}>
									<FieldLabel>Activity</FieldLabel>
									<Input
										placeholder="e.g. Engine diagnostics"
										{...form.register('activity')}
									/>
									<FieldError errors={[form.formState.errors.activity]} />
								</Field>

								<Field>
									<FieldLabel>Notes</FieldLabel>
									<Textarea rows={2} {...form.register('notes')} />
								</Field>

								<DialogFooter>
									<Button type="submit" disabled={form.formState.isSubmitting}>
										Add Entry
									</Button>
								</DialogFooter>
							</form>
						</DialogContent>
					</Dialog>
				) : null}
			</CardHeader>
			<CardContent>
				<div className="rounded-lg border">
					<Table>
						<TableHeader>
							<TableRow animated={false}>
								<TableHead>Date</TableHead>
								<TableHead>Activity</TableHead>
								<TableHead>Hours</TableHead>
								<TableHead>Employee</TableHead>
								{!readOnly ? (
									<TableHead className="w-[60px]" />
								) : null}
							</TableRow>
						</TableHeader>
						<TableBody>
							{laborEntries.length === 0 ? (
								<TableRow>
									<TableCell
										colSpan={readOnly ? 4 : 5}
										className="h-20 text-center text-muted-foreground"
									>
										No labor entries recorded.
									</TableCell>
								</TableRow>
							) : (
								laborEntries.map((entry) => (
									<TableRow key={entry._id}>
										<TableCell>
											{formatDate(String(entry.workDate))}
										</TableCell>
										<TableCell>
											<div>{entry.activity}</div>
											{entry.notes ? (
												<div className="text-xs text-muted-foreground">
													{entry.notes}
												</div>
											) : null}
										</TableCell>
										<TableCell>{entry.hours}</TableCell>
										<TableCell className="font-mono text-xs">
											{entry.employeeId.slice(-8)}
										</TableCell>
										{!readOnly ? (
											<TableCell>
												<Button
													variant="ghost"
													size="icon"
													className="size-8 text-destructive"
													disabled={removingId === entry._id}
													onClick={() => handleRemove(entry._id)}
												>
													<Trash2 className="size-4" />
												</Button>
											</TableCell>
										) : null}
									</TableRow>
								))
							)}
						</TableBody>
					</Table>
				</div>
				{laborEntries.length > 0 ? (
					<div className="mt-3 flex justify-end text-sm font-medium">
						Total hours: {totalHours.toFixed(2)}
					</div>
				) : null}
			</CardContent>
		</Card>
	);
}
