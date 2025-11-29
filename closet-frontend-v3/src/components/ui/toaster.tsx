'use client';

import {
	Toaster as ChakraToaster,
	Portal,
	Spinner,
	Stack,
	Toast,
	createToaster,
} from '@chakra-ui/react';

export const toaster = createToaster({
	placement: 'bottom-end',
	pauseOnPageIdle: true,
});

export const Toaster = () => {
	return (
		<Portal>
			<ChakraToaster
				toaster={toaster}
				insetInline={{ mdDown: '4' }}>
				{toast => (
					// <Toast.Root width={{ md: 'sm' }}>
					<Toast.Root
						width={{ md: 'sm' }}
						bg="linear-gradient(to right, #f37171, #d25ad3, #a286dd, #41cffd)"
						_hover={{ bg: 'linear-gradient(to right, #bc6dff, #2974ff)' }}
						color="white"
						border="none"
						borderRadius="none"
					>
						<Toast.CloseTrigger
							aria-label="Close"
							color="white"
							fontSize="lg"
							_hover={{ opacity: 0.8 }}
						/>

						{toast.type === 'loading' ? (
							<Spinner
								size='sm'
								color='blue.solid'
							/>
						) : (
							<Toast.Indicator />
						)}
						<Stack
							gap='1'
							flex='1'
							maxWidth='100%'>
							{toast.title && <Toast.Title>{toast.title}</Toast.Title>}
							{toast.description && <Toast.Description>{toast.description}</Toast.Description>}
						</Stack>
						{toast.action && <Toast.ActionTrigger>{toast.action.label}</Toast.ActionTrigger>}
						{toast.closable && <Toast.CloseTrigger />}
					</Toast.Root>
				)}
			</ChakraToaster>
		</Portal>
	);
};
