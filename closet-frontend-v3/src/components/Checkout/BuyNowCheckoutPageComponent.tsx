'use client';
import { useState, useEffect } from 'react';
import { Container, Grid, Box, Heading } from '@chakra-ui/react';
import { useRouter } from 'next/navigation';
import CheckoutSteps from './CheckoutSteps';
import BillingForm from './BillingForm';

import { useAppDispatch, useAppSelector } from '@/hooks';
import { useGetSelfQuery } from '@/store/services/authApi';
import { toaster } from '../ui/toaster';
import { usePostMutation } from '@/store/services/commonApi';
import BuyNowOrderSummary from './BuyNowOrderSummary';
import { deleteAllFromNowCart } from '@/store/slices/buyNowSlice';
import OrderSummary from './OrderSummary';

const CheckoutPageComponent = () => {
	const [orderId, setOrderId] = useState<any>(null);
	const dispatch = useAppDispatch();
	const router = useRouter();

	const { loggedIn } = useAppSelector(state => state.auth);
	const { data: selfData, isLoading: isSelfLoading } = useGetSelfQuery(undefined, {
		skip: !loggedIn,
	});

	const [form, setForm] = useState<any>({
		contact: '',
		deliveryMethod: 'inside',
		fullName: '',
		email: '',
		coupon: '',
		discount: 0,
		phone: '',
		district: '',
		division: '',
		address: '',
		postalCode: '',
		orderNote: '',
		paymentMethod: 'cod',
		payment: {
			amount: 0,
			tranxId: '',
			walletNo: '',
			method: '',
			set: false,
		},
	});

	useEffect(() => {
		if (loggedIn && selfData && !isSelfLoading) {
			setForm((prev: any) => ({
				...prev,
				fullName: selfData.name || prev.fullName,
				email: selfData.email || prev.email,
				phone: selfData.phone || prev.phone,
				contact: selfData.phone || selfData.email || prev.contact,
				address: selfData.address || prev.address,
				district: selfData.district || prev.district,
				division: selfData.division || prev.division,
				postalCode: selfData.postalCode || prev.postalCode,
			}));
		}
	}, [selfData, loggedIn, isSelfLoading]);

	const { cartItems } = useAppSelector(state => state.buyNow);
	const [trigger, result] = usePostMutation();

	const subtotal = cartItems.reduce(
		(acc: any, item: any) =>
			acc + (item.unitPrice ? item.unitPrice * item.qty : item.price * item.quantity),
		0
	);

	const deliveryCost = form.deliveryMethod === 'inside' ? 80 : 150;
	const total = subtotal + deliveryCost - (form?.discount || 0);

	const handleConfirmOrder = async () => {
		try {
			if (cartItems.length === 0) {
				toaster.create({
					title: 'Empty Cart',
					description: 'Please add items to your cart before placing an order.',
					type: 'error',
				});
				return;
			}

			const orderBody = {
				...form,
				address: {
					name: form.fullName,
					email: form.email,
					phone: form.phone,
					address: `${form.address}, ${form.district}, ${form.division}, ${form.postalCode}`,
				},
				customer: loggedIn ? selfData?._id : null,
				items: cartItems,
				subTotal: subtotal,
				deliveryCost,
				total,
				discount: form.discount || 0,
				coupon: form.coupon || null,
				note: form.orderNote,
				orderDate: new Date().toISOString(),
				status: 'pending',
				shippingCharge: form?.deliveryMethod === 'inside' ? 80 : 150,
			};

			const orderResult: any = await trigger({
				path: '/user-api/orders',
				body: orderBody,
			});

			setOrderId(orderResult?.data?._id);
		} catch (error) {}
	};

	useEffect(() => {
		if (result.isSuccess && !result.isLoading) {
			toaster.create({
				title: 'Order Confirmed!',
				description: 'Thank you for your order. A confirmation email is on its way.',
				type: 'success',
				duration: 5000,
			});
			dispatch(deleteAllFromNowCart());
			router.replace(`/order-success?orderId=${orderId}`);
		}
	}, [result.isSuccess, result.isLoading]);

	useEffect(() => {
		if (result?.isError && !result.isLoading) {
			toaster.create({
				title: 'Order Failed',
				description: result?.data?.error?.message || 'Something went wrong. Please try again.',
				type: 'error',
			});
		}
	}, [result?.isError]);

	return (
		<Container
			maxW='7xl'
			py={8}>
			{/* Header */}
			<Box
				textAlign='center'
				mb={8}>
				<Heading
					size='xl'
					fontWeight='500'
					mb={2}>
					Checkout
				</Heading>
				<CheckoutSteps currentStep={1} />
			</Box>

			<Grid
				templateColumns={{ base: '1fr', lg: '1.2fr 0.8fr' }}
				gap={12}
				alignItems='start'>
				{/* Left Side - Checkout Form */}
				<BillingForm
					form={form}
					setForm={setForm}
				/>

				<Box>
					<OrderSummary
						type='buyNow'
						form={form}
						paymentMethod={form.paymentMethod}
						setCoupon={(coupon: string, discount: number) =>
							setForm((prev: any) => ({ ...prev, coupon, discount }))
						}
						setPaymentMethod={(payment: string) => setForm((prev: any) => ({ ...prev, payment }))}
						onConfirmOrder={handleConfirmOrder}
						isProcessingOrder={result.isLoading}
						isCartPage={false}
						requireTerms={true}
						subtotal={subtotal}
						deliveryCost={deliveryCost}
						total={total}
					/>
				</Box>
			</Grid>
		</Container>
	);
};

export default CheckoutPageComponent;
