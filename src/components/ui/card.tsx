'use client';

import { motion, type HTMLMotionProps } from 'framer-motion';
import * as React from 'react';

import { cn } from '@/lib/utils';

const cardClassName = `group/card flex flex-col gap-4 overflow-hidden rounded-xl bg-card py-4 text-sm text-card-foreground ring-1 ring-foreground/10 has-data-[slot=card-footer]:pb-0 has-[>img:first-child]:pt-0 data-[size=sm]:gap-3 data-[size=sm]:py-3 data-[size=sm]:has-data-[slot=card-footer]:pb-0 *:[img:first-child]:rounded-t-xl *:[img:last-child]:rounded-b-xl group relative overflow-hidden`;

type CardProps = React.ComponentProps<'div'> & {
	size?: 'default' | 'sm';
	/** Animate when scrolled into view. Set false for dialogs or nested cards. */
	animated?: boolean;
	/** Delay before the in-view animation starts (useful for staggered grids). */
	delay?: number;
	/** Only animate the first time the card enters the viewport. */
	once?: boolean;
};

function Card({
	className,
	size = 'default',
	animated = true,
	delay = 0,
	once = true,
	...props
}: CardProps) {
	const classes = cn(cardClassName, className);

	if (!animated) {
		return (
			<div data-slot="card" data-size={size} className={classes} {...props} />
		);
	}

	const motionProps = props as HTMLMotionProps<'div'>;

	return (
		<motion.div
			data-slot="card"
			data-size={size}
			initial={{
				opacity: 0,
				y: 10,
				filter: 'blur(4px)',
			}}
			whileInView={{
				opacity: 1,
				y: 0,
				filter: 'blur(0px)',
			}}
			transition={{
				duration: 0.45,
				delay,
				ease: 'easeInOut',
			}}
			className={classes}
			{...motionProps}
		/>
	);
}

function CardHeader({ className, ...props }: React.ComponentProps<'div'>) {
	return (
		<div
			data-slot="card-header"
			className={cn(
				'group/card-header @container/card-header grid auto-rows-min items-start gap-1 rounded-t-xl px-4 group-data-[size=sm]/card:px-3 has-data-[slot=card-action]:grid-cols-[1fr_auto] has-data-[slot=card-description]:grid-rows-[auto_auto] [.border-b]:pb-4 group-data-[size=sm]/card:[.border-b]:pb-3',
				className
			)}
			{...props}
		/>
	);
}

function CardTitle({ className, ...props }: React.ComponentProps<'div'>) {
	return (
		<div
			data-slot="card-title"
			className={cn(
				'font-heading text-base leading-snug font-medium group-data-[size=sm]/card:text-sm',
				className
			)}
			{...props}
		/>
	);
}

function CardDescription({ className, ...props }: React.ComponentProps<'div'>) {
	return (
		<div
			data-slot="card-description"
			className={cn('text-sm text-muted-foreground', className)}
			{...props}
		/>
	);
}

function CardAction({ className, ...props }: React.ComponentProps<'div'>) {
	return (
		<div
			data-slot="card-action"
			className={cn(
				'col-start-2 row-span-2 row-start-1 self-start justify-self-end',
				className
			)}
			{...props}
		/>
	);
}

function CardContent({ className, ...props }: React.ComponentProps<'div'>) {
	return (
		<div
			data-slot="card-content"
			className={cn('px-4 group-data-[size=sm]/card:px-3', className)}
			{...props}
		/>
	);
}

function CardFooter({ className, ...props }: React.ComponentProps<'div'>) {
	return (
		<div
			data-slot="card-footer"
			className={cn(
				'flex items-center rounded-b-xl border-t bg-muted/50 p-4 group-data-[size=sm]/card:p-3',
				className
			)}
			{...props}
		/>
	);
}

export {
	Card,
	CardAction,
	CardContent,
	CardDescription,
	CardFooter,
	CardHeader,
	CardTitle,
};
