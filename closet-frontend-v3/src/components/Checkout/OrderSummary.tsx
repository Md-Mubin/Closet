'use client';

import { Box, Flex, Text, VStack, Separator, Input, Center } from '@chakra-ui/react';
import { LuShoppingCart } from 'react-icons/lu';
import { useRouter } from 'next/navigation';
import { toaster } from '../ui/toaster';
import { useEffect, useState } from 'react';
import { useAppSelector } from '@/hooks';
import SummaryCartItemCard from './SummaryCartItemCard';
import { validateField, validationRules } from './validator';
import TermsCheck from './TermsCheck';
import { ThemeButton } from '../custom-ui';
import Link from 'next/link';
import PriceItem from './PriceItem';
import AdvanceAmountModal from '../reusable/AdvanceAmountModal';
import BkashAmountModal from '../reusable/BkashAmountModal';
import { useVerifyCouponMutation } from '@/store/services/authApi';

interface OrderSummaryProps {
	form?: any;
	paymentMethod?: string;
	setPaymentMethod?: any;
	onConfirmOrder?: () => Promise<void>;
	isProcessingOrder?: boolean;
	isCartPage?: boolean;
	requireTerms?: boolean;
	subtotal?: number;
	deliveryCost?: number;
	total?: number;
	setCoupon?: any;
	type?: 'cart' | 'buyNow';
}

export default function OrderSummary({
	form,
	paymentMethod,
	setPaymentMethod,
	onConfirmOrder,
	isProcessingOrder = false,
	isCartPage = false,
	requireTerms = false,
	subtotal,
	deliveryCost,
	total,
	type = 'cart',
	setCoupon,
}: OrderSummaryProps) {
	const { cartItems } = useAppSelector(state => (type === 'cart' ? state.cart : state.buyNow));
	const router = useRouter();

	const [isProcessing, setIsProcessing] = useState(false);
	const [couponCode, setCouponCode] = useState('');
	const [couponApplied, setCouponApplied] = useState(false);
	const [termsAccepted, setTermsAccepted] = useState(true);

	const calcSubtotal =
		subtotal ||
		cartItems.reduce(
			(acc: any, item: any) =>
				acc + (item.unitPrice ? item.unitPrice * item.qty : item.price * item.quantity),
			0
		);

	const calcDeliveryCost = form?.deliveryCost;
	const calcTotal =
		total ?? calcSubtotal + (calcDeliveryCost || 0) - Math.round(form?.discount || 0);

	const validateForm = () => {
		if (!form) return false;

		const fieldsToValidate = ['fullName', 'email', 'phone', 'address', 'district', 'division'];
		for (const fieldName of fieldsToValidate) {
			const fieldValue = form[fieldName as keyof typeof form];
			const fieldRules = validationRules[fieldName as keyof typeof validationRules];
			if (fieldRules) {
				const validation = validateField(fieldValue, fieldRules);
				if (!validation.isValid) {
					toaster.create({
						title: `${fieldName.charAt(0).toUpperCase() + fieldName.slice(1)} Error`,
						description: validation.message,
						type: 'error',
					});
					return false;
				}
			}
		}
		if (requireTerms && !termsAccepted) {
			toaster.create({
				title: 'Terms Required',
				description: 'Please accept the terms and conditions.',
				type: 'error',
			});
			return false;
		}
		return true;
	};

	const handleConfirmOrder = async () => {
		if (!isCartPage && !validateForm()) {
			return;
		}
		setIsProcessing(true);
		onConfirmOrder && (await onConfirmOrder());
	};

	const getButtonText = () => {
		if (isProcessing || isProcessingOrder) return 'Processing...';
		return isCartPage ? 'Proceed to Checkout' : 'Confirm Order';
	};

	const handleButtonClick = () => {
		isCartPage ? router.push('/checkout') : handleConfirmOrder();
	};

	const isButtonDisabled = () => {
		if (isCartPage) return false;
		return (
			cartItems.length === 0 ||
			isProcessingOrder ||
			!form?.fullName ||
			// !form?.email ||
			!form?.phone ||
			!form?.address ||
			!form?.district ||
			!form?.division ||
			!form?.deliveryMethod ||
			!form?.payment?.set ||
			(requireTerms && !termsAccepted)
		);
	};

	const [couponTrigger, couponResult] = useVerifyCouponMutation();

	const handleApplyCoupon = (e: any) => {
		e.preventDefault();
		couponTrigger({ coupon: couponCode, total: calcSubtotal });
	};

	useEffect(() => {
		if (couponResult.isSuccess) {
			setCouponApplied(true);
			setCoupon(couponCode, couponResult?.data?.discountAmount || 0);
			toaster.create({
				title: 'Coupon Applied',
				description: `You have successfully applied the coupon: ${couponCode}`,
				type: 'success',
			});
		} else if (couponResult.isError) {
			toaster.create({
				title: 'Coupon Error',
				description: (couponResult as any).error.data.message,
				type: 'error',
			});
		}
	}, [couponResult]);

	useEffect(() => {
		setPaymentMethod &&
			setPaymentMethod({ method: 'cod', amount: 0, set: false, walletNo: '', tranxId: '' });
	}, [form?.district]);

	return (
		<Box {...container}>
			{/* Header */}
			<Box
				bg='gray.50'
				p={4}
				borderBottom='1px solid'
				borderBottomColor='gray.200'>
				<Text
					fontSize='lg'
					fontWeight='600'
					color='gray.900'>
					Order Summary
				</Text>
			</Box>

			<Box p={6}>
				{cartItems.length === 0 ? (
					<Center
						flexDirection='column'
						py={8}
						color='gray.500'>
						<LuShoppingCart size={48} />
						<Text mt={4}>Your cart is empty</Text>
					</Center>
				) : (
					<VStack
						gap={4}
						align='stretch'>
						{cartItems?.map((item: any, i: number) => (
							<SummaryCartItemCard
								item={item}
								key={i}
							/>
						))}
					</VStack>
				)}

				{cartItems?.length > 0 && (
					<>
						<Separator my={6} />

						<VStack
							gap={3}
							align='stretch'>
							<PriceItem title='Subtotal'>৳{calcSubtotal.toLocaleString()}</PriceItem>
							<PriceItem title={`Shipping (+)`}>৳{calcDeliveryCost || 0}</PriceItem>

							{couponApplied && couponResult?.isSuccess && (
								<PriceItem
									title={`Discount Code (${form.coupon})`}
									color='green.600'>
									-৳{form?.discount?.toLocaleString()}
								</PriceItem>
							)}
							<Separator />
							<PriceItem
								title='Order Total'
								color='gray.900'
								strong>
								৳{calcTotal.toLocaleString()}
							</PriceItem>
						</VStack>

						{/* Coupon input */}
						{!isCartPage && (
							<form onSubmit={handleApplyCoupon}>
								<Flex
									mt={4}
									gap={2}>
									<Input
										placeholder='Enter coupon code'
										value={couponCode}
										onChange={e => setCouponCode(e.target.value)}
										size='sm'
										borderRadius='none'
										disabled={couponApplied}
									/>
									<ThemeButton
										loading={couponResult.isLoading}
										w='72px'
										size='sm'
										type='submit'
										disabled={couponApplied || !couponCode.trim()}>
										{couponApplied ? 'Applied' : 'Apply'}
									</ThemeButton>
								</Flex>
							</form>
						)}

						{/* Payment Method Selector */}
						{!isCartPage && (
							<Box mt={6}>
								<Text
									mb={3}
									fontWeight='medium'>
									{form?.payment?.set ? 'Payment Method' : 'Choose Payment Method'}
								</Text>

								{form?.payment?.set ? (
									<Flex {...payWithButtons}>
										<Text>
											<strong>
												{form?.payment?.method === 'cod'
													? `Cash On Delivery ${
															form?.payment?.amount > 0
																? `(Advance ${form?.deliveryCost})`
																: `৳${calcTotal?.toFixed(2)?.toLocaleString()}`
													  }`
													: 'BKash Payment'}
											</strong>
										</Text>
										<>
											{form?.payment?.tranxId && (
												<Text>
													Tranx ID: <strong>{form?.payment?.tranxId || 'N/A'}</strong>
												</Text>
											)}

											{form?.payment?.walletNo && (
												<Text>
													Transaction Amount: <strong>৳{form?.payment?.amount}</strong>
												</Text>
											)}
											{form?.payment?.walletNo && (
												<Text>
													Transaction from: <strong>{form?.payment?.walletNo}</strong>
												</Text>
											)}
										</>
									</Flex>
								) : (
									<Flex
										py={0}
										gap={3}
										justifyContent={'center'}>
										{form?.district != 'Dhaka' ? (
											<AdvanceAmountModal
												amount={form?.deliveryCost || 150}
												value=''
												setValue={setPaymentMethod}
											/>
										) : (
											<Center
												{...payWithButtons}
												onClick={() => {
													setPaymentMethod({ method: 'cod', amount: 0, set: true });
												}}>
												<Text
													textAlign='center'
													fontSize='sm'
													fontWeight={600}>
													Cash On delivery
												</Text>
											</Center>
										)}
										<BkashAmountModal
											value={calcTotal}
											setValue={setPaymentMethod}
										/>
									</Flex>
								)}
							</Box>
						)}

						{!isCartPage && requireTerms && (
							<TermsCheck
								checked={termsAccepted}
								onChange={(e: any) => setTermsAccepted(!!e.checked)}
							/>
						)}

						{/* Buttons */}
						<VStack
							gap={3}
							mt={6}>
							{isCartPage && (
								<Link
									href='/'
									style={{ width: '100%' }}>
									<ThemeButton variant='outline'>Continue Shopping</ThemeButton>
								</Link>
							)}

							<ThemeButton
								disabled={isButtonDisabled()}
								loading={isProcessingOrder}
								onClick={handleButtonClick}>
								{getButtonText()}
							</ThemeButton>
						</VStack>
					</>
				)}
			</Box>
		</Box>
	);
}

const payWithButtons: any = {
	w: 'full',
	border: '1px solid #00000033',
	_hover: { borderColor: '#000000' },
	transition: { borderColor: '0.1s' },
	p: 3,
	bg: 'white',
	cursor: 'pointer',
	flexDirection: 'column',
	gap: 1,
	fontSize: 'sm',
};

const container: any = {
	border: '1px solid',
	borderColor: 'gray.200',
	borderRadius: 'none',
	bg: 'white',
	overflow: 'hidden',
};
