'use client';

import { motion } from 'framer-motion';
import { ReactNode } from 'react';

type FadeInSectionProps = {
	children: ReactNode;

	// animation controls
	delay?: number;
	duration?: number;

	// direction control
	direction?: 'up' | 'down' | 'left' | 'right' | 'none';

	// effects
	blur?: boolean;
	scale?: boolean;

	// behavior
	once?: boolean;
	/** `mount` for layout chrome; `inView` for scroll-triggered sections */
	trigger?: 'inView' | 'mount';

	className?: string;
};

export const FadeInSection = ({
	children,
	delay = 0,
	duration = 0.5,
	direction = 'up',
	blur = false,
	scale = false,
	once = true,
	trigger = 'inView',
	className = '',
}: FadeInSectionProps) => {
	const directionMap = {
		up: { y: 40, x: 0 },
		down: { y: -40, x: 0 },
		left: { x: 40, y: 0 },
		right: { x: -40, y: 0 },
		none: { x: 0, y: 0 },
	};

	const initial = {
		opacity: 0,
		x: directionMap[direction].x,
		y: directionMap[direction].y,
		scale: scale ? 0.95 : 1,
		filter: blur ? 'blur(3px)' : 'blur(0px)',
	};

	const animate = {
		opacity: 1,
		x: 0,
		y: 0,
		scale: 1,
		filter: 'blur(0px)',
	};

	return (
		<motion.div
			initial={initial}
			animate={trigger === 'mount' ? animate : undefined}
			whileInView={trigger === 'inView' ? animate : undefined}
			viewport={trigger === 'inView' ? { once, amount: 0.2 } : undefined}
			transition={{
				duration,
				delay,
				ease: 'easeOut',
			}}
			className={className}
		>
			{children}
		</motion.div>
	);
};
