'use client';
import { VStack, Text, EmptyState, Box, Button } from '@chakra-ui/react';
import CartItemCard from './CartItemCard';
import { LuShoppingCart } from 'react-icons/lu';
import Link from 'next/link';
import { useAppDispatch, useAppSelector } from '@/hooks';
import {
	deleteSingleItemNowFromCart as deleteSingleItemFromCart,
	updateBuyNowCartItemQuantity,
} from '@/store/slices/buyNowSlice';

const BuyNowCartItems = () => {
	const dispatch = useAppDispatch();
	const { cartItems } = useAppSelector(state => state.buyNow);

	const handleRemove = (uniqueId: string) => {
		dispatch(deleteSingleItemFromCart(uniqueId));
	};

	const handleUpdateQuantity = (uniqueId: string, newQty: number) => {
		// ✅ Simple and clean - just dispatch the new quantity
		dispatch(updateBuyNowCartItemQuantity({ uniqueId, qty: newQty }));
	};

	return (
		<Box>
			{/* Section Header */}
			<Box mb={6}>
				<Text fontSize='lg' fontWeight='600' color='gray.900' mb={2}>
					Buy Now Items ({cartItems?.length || 0})
				</Text>
				{cartItems?.length > 0 && (
					<Text fontSize='sm' color='gray.600'>
						Review your items and proceed to checkout
					</Text>
				)}
			</Box>

			<VStack gap={4} align='stretch'>
				{!cartItems || cartItems.length === 0 ? (
					<Box
						border='1px solid'
						borderColor='gray.200'
						borderRadius='none'
						p={12}
						textAlign='center'
						bg='gray.50'
					>
						<EmptyState.Root>
							<EmptyState.Content>
								<EmptyState.Indicator>
									<LuShoppingCart size={48} />
								</EmptyState.Indicator>
								<VStack textAlign='center' mt={4}>
									<EmptyState.Title fontSize='xl' color='gray.700'>
										Your cart is empty
									</EmptyState.Title>
									<EmptyState.Description color='gray.500' mb={4}>
										Explore our products and add items to your cart
									</EmptyState.Description>
									<Link href='/categories'>
										<Button
											bg='black'
											color='white'
											borderRadius='none'
											fontWeight='500'
											px={6}
											py={3}
											_hover={{ bg: 'gray.800' }}
										>
											Continue Shopping
										</Button>
									</Link>
								</VStack>
							</EmptyState.Content>
						</EmptyState.Root>
					</Box>
				) : (
					cartItems.map((item: any) => (
						<CartItemCard
							key={item.uniqueId}
							item={item}
							onRemove={() => handleRemove(item.uniqueId)}
							onUpdateQuantity={(qty: number) =>
								handleUpdateQuantity(item.uniqueId, qty)
							}
						/>
					))
				)}
			</VStack>
		</Box>
	);
};

export default BuyNowCartItems;