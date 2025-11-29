'use client';

import {
	Box,
	Text,
	VStack,
	HStack,
	Button,
	Image,
	Badge,
	Grid,
	Flex,
	Separator,
	Spinner,
} from '@chakra-ui/react';
import { Alert } from '@chakra-ui/react';
import {
	ArrowLeft,
	Package,
	Truck,
	MapPin,
	Calendar,
	CreditCard,
	Phone,
	Mail,
	Download,
} from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useGetSingleOrderQuery } from '@/store/services/authApi';
import { profileStyles } from './profileStyles';
import getContentBySlug from '@/hooks/getContentBySlug';

interface SingleOrderPageComponentProps {
	orderId: string;
	contents?: any;
}

export default function SingleOrderPageComponent({
	orderId,
	contents,
}: SingleOrderPageComponentProps) {
	const router = useRouter();
	const { data: orderData, isLoading, error } = useGetSingleOrderQuery(orderId);

	const getPhone = getContentBySlug(contents, 'phone-primary');
	const getEmail = getContentBySlug(contents, 'primary-email');

	const getStatusColor = (status: string) => {
		switch (status?.toLowerCase()) {
			case 'confirmed':
			case 'pending':
				return {
					...profileStyles.statusBadge,
					...profileStyles.statusConfirmed,
				};
			case 'processing':
				return {
					...profileStyles.statusBadge,
					...profileStyles.statusProcessing,
				};
			case 'shipped':
				return { ...profileStyles.statusBadge, ...profileStyles.statusShipped };
			case 'delivered':
				return {
					...profileStyles.statusBadge,
					...profileStyles.statusDelivered,
				};
			case 'cancelled':
				return {
					...profileStyles.statusBadge,
					...profileStyles.statusCancelled,
				};
			default:
				return {
					...profileStyles.statusBadge,
					...profileStyles.statusConfirmed,
				};
		}
	};

	const getPaymentStatusColor = (isPaid: boolean) => {
		return isPaid
			? { ...profileStyles.statusBadge, ...profileStyles.paymentPaid }
			: { ...profileStyles.statusBadge, ...profileStyles.paymentPending };
	};

	const formatStatus = (status: string) => {
		return status?.charAt(0)?.toUpperCase() + status?.slice(1) || 'Unknown';
	};

	const handleBackClick = () => {
		router.push('/my-orders');
	};

	if (isLoading) {
		return (
			<Box {...profileStyles.pageContainer}>
				<Box {...profileStyles.mainContainer}>
					<Flex
						justify='center'
						align='center'
						py={20}>
						<VStack>
							<Spinner
								size='xl'
								color='blue.500'
							/>
							<Text
								color='gray.600'
								_dark={{ color: 'gray.400' }}>
								Loading order details...
							</Text>
						</VStack>
					</Flex>
				</Box>
			</Box>
		);
	}

	if (error || !orderData) {
		return (
			<Box {...profileStyles.pageContainer}>
				<Box {...profileStyles.mainContainer}>
					<Flex
						justify='center'
						align='center'
						py={20}>
						<VStack>
							<Alert.Root
								status='error'
								maxW='md'>
								<Alert.Indicator />
								<Alert.Content>
									<Alert.Title>Order not found!</Alert.Title>
									<Alert.Description>The order you're looking for doesn't exist.</Alert.Description>
								</Alert.Content>
							</Alert.Root>
							<Link href='/my-orders'>
								<Text
									color='blue.500'
									_hover={{ textDecoration: 'underline' }}
									mt={4}>
									← Back to My Orders
								</Text>
							</Link>
						</VStack>
					</Flex>
				</Box>
			</Box>
		);
	}

	const order = orderData;

	const displayDate = order?.orderDate || order?.createdAt;

	return (
		<Box {...profileStyles.pageContainer}>
			<Box {...profileStyles.mainContainer}>
				<Box p={{ base: 6, md: 8 }}>
					<VStack
						alignItems='stretch'
						gap={8}>
						{/* Header */}
						<VStack
							alignItems='stretch'
							gap={4}>
							<HStack gap={3}>
								<Button
									variant='ghost'
									size='sm'
									onClick={handleBackClick}>
									<HStack gap={2}>
										<ArrowLeft size={16} />
										<Text>Back to Orders</Text>
									</HStack>
								</Button>
							</HStack>

							<HStack
								justify='space-between'
								align='center'
								flexWrap='wrap'
								gap={4}>
								<VStack
									alignItems='start'
									gap={2}>
									<Text {...profileStyles.sectionHeading}>Order Details</Text>
									<HStack
										gap={4}
										flexWrap='wrap'>
										<Text
											fontSize='sm'
											color='gray.600'>
											<strong>Order:</strong> #{orderData?.invoice}
										</Text>
										<HStack gap={1}>
											<Calendar
												size={14}
												color='#9CA3AF'
											/>
											<Text
												fontSize='sm'
												color='gray.600'>
												{displayDate
													? new Date(displayDate).toLocaleDateString('en-US', {
															year: 'numeric',
															month: 'long',
															day: 'numeric',
															hour: '2-digit',
															minute: '2-digit',
													  })
													: 'N/A'}
											</Text>
										</HStack>
									</HStack>
								</VStack>

								{/* <HStack gap={3}>
									<Button
										{...profileStyles.secondaryButton}
										size='sm'
										onClick={handleDownloadInvoice}>
										<HStack gap={2}>
											<Download size={16} />
											<Text>Download Invoice</Text>
										</HStack>
									</Button>
									<Button
										{...profileStyles.primaryButton}
										size='sm'
										onClick={handleTrackOrder}>
										<HStack gap={2}>
											<Package size={16} />
											<Text>Track Order</Text>
										</HStack>
									</Button>
								</HStack> */}
							</HStack>
						</VStack>

						<Grid
							templateColumns={{ base: '1fr', lg: '2fr 1fr' }}
							gap={8}>
							{/* Left Column - Order Items */}
							<VStack
								alignItems='stretch'
								gap={6}>
								{/* Order Status */}
								<Box {...profileStyles.infoCard}>
									<HStack
										justify='space-between'
										align='center'
										mb={4}>
										<Text
											fontSize='lg'
											fontWeight='600'
											color='gray.900'>
											Order Status
										</Text>
										<HStack gap={3}>
											<Badge {...getStatusColor(order?.status)}>
												{formatStatus(order?.status)}
											</Badge>
											<Badge {...getPaymentStatusColor(order?.isPaid)}>
												Payment {order?.isPaid ? 'Paid' : 'Pending'}
											</Badge>
										</HStack>
									</HStack>

									<HStack gap={3}>
										<Truck
											size={16}
											color='#4A5568'
										/>
										<Text
											fontSize='sm'
											color='gray.700'>
											<strong>{order?.isDelivered ? 'Delivered' : 'Expected delivery:'}</strong>{' '}
											{order?.isDelivered
												? displayDate
													? new Date(displayDate).toLocaleDateString()
													: 'N/A'
												: '3-5 business days'}
										</Text>
									</HStack>

									{order?.note && (
										<Box
											mt={3}
											p={3}
											bg='gray.50'
											rounded='md'
											_dark={{ bg: 'gray.700' }}>
											<Text
												fontSize='sm'
												fontWeight='500'
												color='gray.900'
												mb={1}
												_dark={{ color: 'white' }}>
												Order Note:
											</Text>
											<Text
												fontSize='sm'
												color='gray.600'
												whiteSpace='pre-line'
												_dark={{ color: 'gray.400' }}>
												{order?.note}
											</Text>
										</Box>
									)}
								</Box>

								{/* Order Items */}
								<Box>
									<Text
										fontSize='lg'
										fontWeight='600'
										color='gray.900'
										mb={4}>
										Order Items
									</Text>

									<VStack
										alignItems='stretch'
										gap={4}>
										{order?.items && order?.items?.length > 0 ? (
											order?.items?.map((item: any, index: number) => (
												<Box
													key={item?.id || item?._id || index}
													p={4}
													border='1px solid'
													borderColor='gray.200'
													borderRadius='md'>
													<HStack
														gap={4}
														align='center'>
														<Image
															src={item?.image || '/placeholder-image.jpg'}
															alt={item?.name || 'Product'}
															w='80px'
															h='80px'
															borderRadius='md'
															objectFit='cover'
															border='1px solid'
															borderColor='gray.200'
														/>

														<VStack
															alignItems='start'
															gap={1}
															flex={1}>
															<Text
																fontSize='md'
																fontWeight='500'
																color='gray.900'
																lineClamp={2}>
																{item?.name || 'Product Name'}
															</Text>
															<HStack
																gap={4}
																flexWrap='wrap'>
																{item?.size && (
																	<Text
																		fontSize='sm'
																		color='gray.600'>
																		Size: {item?.size}
																	</Text>
																)}
																{item?.color && (
																	<Text
																		fontSize='sm'
																		color='gray.600'>
																		Color: {item?.color}
																	</Text>
																)}
																<Text
																	fontSize='sm'
																	color='gray.600'>
																	Qty: {item?.qty || item?.quantity || 1}
																</Text>
															</HStack>
															<Text
																fontSize='xs'
																color='gray.500'>
																Unit Price: ৳{' '}
																{parseFloat(item?.unitPrice || item?.price || 0).toFixed(2)}
															</Text>
														</VStack>

														<VStack
															alignItems='end'
															gap={1}>
															<Text
																fontSize='lg'
																fontWeight='600'
																color='gray.900'>
																৳
																{(
																	(item?.unitPrice || item?.price || 0) *
																	(item?.qty || item?.quantity || 1)
																).toFixed(2)}
															</Text>
														</VStack>
													</HStack>
												</Box>
											))
										) : (
											<Text
												textAlign='center'
												py={8}
												color='gray.500'>
												No items in this order
											</Text>
										)}
									</VStack>
								</Box>
							</VStack>

							{/* Right Column - Summary and Address */}
							<VStack
								alignItems='stretch'
								gap={6}>
								{/* Order Summary */}
								<Box {...profileStyles.infoCard}>
									<Text
										fontSize='lg'
										fontWeight='600'
										color='gray.900'
										mb={4}>
										Order Summary
									</Text>

									<VStack
										alignItems='stretch'
										gap={3}>
										<Flex
											justify='space-between'
											align='center'>
											<Text
												fontSize='sm'
												color='gray.600'>
												Subtotal
											</Text>
											<Text
												fontSize='sm'
												fontWeight='500'
												color='gray.900'>
												৳{parseFloat(order?.subTotal || 0).toFixed(2)}
											</Text>
										</Flex>

										{order?.discount > 0 && (
											<Flex
												justify='space-between'
												align='center'>
												<Text
													fontSize='sm'
													color='gray.600'>
													Discount
												</Text>
												<Text
													fontSize='sm'
													fontWeight='500'
													color='green.500'>
													- ৳{parseFloat(order?.discount || 0).toFixed(2)}
												</Text>
											</Flex>
										)}

										<Flex
											justify='space-between'
											align='center'>
											<Text
												fontSize='sm'
												color='gray.600'>
												Shipping
											</Text>
											<Text
												fontSize='sm'
												fontWeight='500'
												color='gray.900'>
												৳{parseFloat(order?.shippingCharge || 0).toFixed(2)}
											</Text>
										</Flex>

										{order?.vat > 0 && (
											<Flex
												justify='space-between'
												align='center'>
												<Text
													fontSize='sm'
													color='gray.600'>
													VAT
												</Text>
												<Text
													fontSize='sm'
													fontWeight='500'
													color='gray.900'>
													৳{parseFloat(order?.vat || 0).toFixed(2)}
												</Text>
											</Flex>
										)}

										<Separator />

										<Flex
											justify='space-between'
											align='center'>
											<Text
												fontSize='md'
												fontWeight='600'
												color='gray.900'>
												Total
											</Text>
											<Text
												fontSize='md'
												fontWeight='600'
												color='gray.900'>
												৳{parseFloat(order?.total || 0).toFixed(2)}
											</Text>
										</Flex>

										<Separator />

										<VStack
											gap={2}
											align='stretch'>
											<Flex
												justify='space-between'
												align='center'>
												<Text
													fontSize='sm'
													color='gray.600'>
													Paid Amount
												</Text>
												<Text
													fontSize='sm'
													fontWeight='500'
													color={order?.paidAmount > 0 ? 'green.500' : 'gray.500'}>
													৳{parseFloat(order?.paidAmount || 0).toFixed(2)}
												</Text>
											</Flex>

											{order?.dueAmount > 0 && (
												<Flex
													justify='space-between'
													align='center'>
													<Text
														fontSize='sm'
														color='gray.600'>
														Due Amount
													</Text>
													<Text
														fontSize='sm'
														fontWeight='500'
														color='red.500'>
														৳{parseFloat(order?.dueAmount || 0).toFixed(2)}
													</Text>
												</Flex>
											)}
										</VStack>
									</VStack>
								</Box>

								{/* Payment Information */}
								<Box {...profileStyles.infoCard}>
									<Text
										fontSize='lg'
										fontWeight='600'
										color='gray.900'
										mb={4}>
										Payment Information
									</Text>

									<VStack
										alignItems='start'
										gap={3}>
										<HStack gap={3}>
											<CreditCard
												size={16}
												color='#4A5568'
											/>
											<VStack
												alignItems='start'
												gap={0}>
												<Text
													fontSize='sm'
													fontWeight='500'
													color='gray.900'>
													Payment Status
												</Text>
												<Text
													fontSize='sm'
													color={order?.isPaid ? 'green.600' : 'red.600'}>
													{order?.isPaid ? 'Paid' : 'Unpaid'}
												</Text>
											</VStack>
										</HStack>

										<HStack
											gap={3}
											alignItems='start'>
											<Package
												size={16}
												color='#4A5568'
												style={{ marginTop: '2px' }}
											/>
											<VStack
												alignItems='start'
												gap={0}>
												<Text
													fontSize='sm'
													fontWeight='500'
													color='gray.900'>
													Delivery Status
												</Text>
												<Text
													fontSize='sm'
													color={order?.isDelivered ? 'green.600' : 'yellow.600'}>
													{order?.isDelivered ? 'Delivered' : 'Pending'}
												</Text>
											</VStack>
										</HStack>
									</VStack>
								</Box>

								{/* Shipping Address */}
								{order?.address && (
									<Box {...profileStyles.infoCard}>
										<Text
											fontSize='lg'
											fontWeight='600'
											color='gray.900'
											mb={4}>
											Shipping Address
										</Text>

										<VStack
											alignItems='start'
											gap={3}>
											<Text
												fontSize='sm'
												color={'gray.900'}>
												{order?.address?.address}
											</Text>
											{order?.address?.name && (
												<HStack
													gap={3}
													alignItems='start'>
													<MapPin
														size={16}
														color='#4A5568'
													/>
													<VStack
														alignItems='start'
														gap={1}>
														<Text
															fontSize='sm'
															fontWeight='500'
															color='gray.900'>
															{order?.address?.name}
														</Text>
														{order?.address?.address && (
															<Text
																fontSize='sm'
																color='gray.600'>
																{order?.address?.address}
															</Text>
														)}
													</VStack>
												</HStack>
											)}

											{order?.address?.phone && (
												<HStack gap={3}>
													<Phone
														size={16}
														color='#4A5568'
													/>
													<Text
														fontSize='sm'
														color='gray.600'>
														{order?.address?.phone}
													</Text>
												</HStack>
											)}

											{order?.address?.email && (
												<HStack gap={3}>
													<Mail
														size={16}
														color='#4A5568'
													/>
													<Text
														fontSize='sm'
														color='gray.600'>
														{order?.address?.email}
													</Text>
												</HStack>
											)}
										</VStack>
									</Box>
								)}

								{/* Need Help */}
								<Box {...profileStyles.infoCard}>
									<Text
										fontSize='lg'
										fontWeight='600'
										color='gray.900'
										mb={4}>
										Need Help?
									</Text>

									<VStack
										alignItems='start'
										gap={3}>
										<HStack gap={3}>
											<Phone
												size={16}
												color='#4A5568'
											/>
											<Text
												fontSize='sm'
												color='gray.600'>
												{getPhone?.content || '+880 1700-000000'}
											</Text>
										</HStack>
										<HStack gap={3}>
											<Mail
												size={16}
												color='#4A5568'
											/>
											<Text
												fontSize='sm'
												color='gray.600'>
												{getEmail?.content || 'support@closet.com.bd'}
											</Text>
										</HStack>
									</VStack>
								</Box>
							</VStack>
						</Grid>
					</VStack>
				</Box>
			</Box>
		</Box>
	);
}
