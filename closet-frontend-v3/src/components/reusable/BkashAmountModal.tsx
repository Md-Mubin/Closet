import React, { useState, useRef, useEffect } from 'react';

import {
	Button,
	Box,
	Field,
	Text,
	Portal,
	CloseButton,
	Dialog,
	Grid,
	Input,
	Center,
	Flex,
} from '@chakra-ui/react';
import { Toaster } from '@/components/ui/toaster';

const BkashAmountModal = ({ value, setValue }: any) => {
	const [formData, setFormData] = useState({
		walletNo: '',
		tranxId: '',
		amount: (value + 185 / 100).toFixed(2),
		method: 'bkash',
	});

	useEffect(() => {
		setFormData({ ...formData, amount: (value + 185 / 100).toFixed(1) });
	}, [value]);

	const closeRef = useRef<any>(null);

	const onChange = (e: any) => {
		e.preventDefault();
		setFormData({ ...formData, [e.target.name]: e.target.value });
	};

	const handleSubmit = (e: any) => {
		e.preventDefault();
		setValue({ ...formData, set: true });
	};

	return (
		<Dialog.Root closeOnInteractOutside={false}>
			<Dialog.Trigger asChild>
				<Center {...payWithButtons}>
					<Text
						textAlign='center'
						fontSize='sm'
						fontWeight={600}>
						BKash Payment (Manual)
					</Text>
				</Center>
			</Dialog.Trigger>
			<Portal>
				<Dialog.Backdrop />
				<Dialog.Positioner>
					<Dialog.Content>
						<form onSubmit={handleSubmit}>
							<Dialog.Header>
								<Dialog.Title>BKash Payment (Manual)</Dialog.Title>
							</Dialog.Header>
							<Dialog.Body>
								<Center>
									<Box backgroundColor={'#fff'}>
										<Box>
											<Text
												lineHeight={1.5}
												fontSize={'lg'}>
												Please complete your bKash payment at first, then fill up the form below.
												Also note that 1.85% bKash SEND MONEY cost will be added with net price.
												Total amount you need to send us at{' '}
												<strong>৳{(value + 185 / 100).toLocaleString()}</strong>
											</Text>
											<Flex
												marginTop={2}
												gap={4}
												align={'center'}>
												<Text
													fontWeight={'medium'}
													fontSize={'lg'}>
													Bkash Personal Number:
												</Text>

												<Text
													fontSize={'lg'}
													fontWeight='700'>
													01823234902
												</Text>
											</Flex>
										</Box>

										<Box marginTop={4}>
											<Field.Root>
												<Field.Label>Bkash Number</Field.Label>

												<Input
													required
													placeholder='Enter your Bkash Number'
													name='walletNo'
													borderRadius='none'
													value={formData.walletNo}
													onChange={onChange}
												/>
											</Field.Root>
										</Box>

										<Grid
											templateColumns={{ base: '1fr', md: '1fr 1fr' }}
											gap={4}
											marginTop={4}>
											<Field.Root>
												<Field.Label>BKash Transaction ID</Field.Label>

												<Input
													required
													placeholder='Enter your Kash Transaction ID'
													borderRadius='none'
													name='tranxId'
													value={formData.tranxId}
													onChange={onChange}
												/>
											</Field.Root>
											<Field.Root>
												<Field.Label>Transaction Amount</Field.Label>

												<Input
													required
													placeholder='Enter your Transaction Amount'
													name='amount'
													readOnly
													borderRadius='none'
													value={formData.amount}
												/>
											</Field.Root>
										</Grid>
									</Box>
								</Center>
							</Dialog.Body>
							<Dialog.Footer>
								<Dialog.ActionTrigger asChild>
									<Button
										borderRadius='none'
										variant='outline'>
										Close
									</Button>
								</Dialog.ActionTrigger>
								<Button
									borderRadius='none'
									type='submit'>
									Add Payment
								</Button>
							</Dialog.Footer>

							<Dialog.CloseTrigger
								asChild
								ref={closeRef}>
								<CloseButton size='sm' />
							</Dialog.CloseTrigger>
						</form>
					</Dialog.Content>
				</Dialog.Positioner>
			</Portal>
			<Toaster />
		</Dialog.Root>
	);
};

const payWithButtons: any = {
	w: 'full',
	border: '1px solid #00000033',
	_hover: { borderColor: '#000000' },
	transition: { borderColor: '0.1s' },
	p: 3,
	bg: 'white',
	cursor: 'pointer',
};

export default BkashAmountModal;
