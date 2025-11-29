'use client';

import { Box, Flex, Image, Text, Button, NumberInput } from '@chakra-ui/react';
import { X } from 'lucide-react';
import React from 'react';
import { colors } from '../data/color';

interface CartItemCardProps {
	item: any;
	onRemove?: (uniqueId: string) => void;
	onUpdateQuantity?: (qty: number) => void;
}

const CartItemCard: React.FC<CartItemCardProps> = ({
	item,
	onRemove,
	onUpdateQuantity,
}) => {
	return (
		<Flex
			border={`1px solid`}
			borderColor='gray.200'
			bg={colors.whiteBg}
			borderRadius='none'
			p={6}
			align='center'
			gap={6}
			flexWrap='wrap'
			transition='all 0.2s ease'
			_hover={{ boxShadow: 'sm' }}
		>
			<Image
				src={item.image}
				alt={item.name}
				boxSize='120px'
				objectFit='cover'
				borderRadius='none'
				border={`1px solid ${colors.blackBorder}`}
			/>
			<Box flex='1' minW='200px'>
				<Text fontWeight='500' fontSize='md' color='gray.900' mb={1}>
					{item.name}
				</Text>
				{item?.variantName ? (
					<Text
						fontSize='10px'
						color='black'
						fontWeight='medium'
						textTransform='uppercase'
						mt={1}
					>
						{item?.variantName}
					</Text>
				) : (
					<Text fontSize='10px' color='black' textTransform={'uppercase'}>
						Size: {item.selectedSize} | Color: {item.selectedColor}
					</Text>
				)}
				{onUpdateQuantity && (
					<Flex mt={3} align='center' gap={3}>
						<Text fontSize='sm' fontWeight='500' color='gray.700'>
							Quantity:
						</Text>
						<NumberInput.Root
							value={item?.qty?.toString()}
							min={1}
							width='100px'
							onValueChange={details => onUpdateQuantity(details.valueAsNumber)}
						>
							<NumberInput.Control />
							<NumberInput.Input
								border={`1px solid ${colors.blackBorder}`}
								borderRadius='none'
								fontSize='sm'
								h='36px'
								_hover={{ borderColor: 'gray.400' }}
								_focus={{
									borderColor: 'blue.500',
									boxShadow: '0 0 0 1px var(--chakra-colors-blue-500)',
									outline: 'none',
								}}
							/>
						</NumberInput.Root>
					</Flex>
				)}
			</Box>
			<Box textAlign='right' minW='120px'>
				<Text fontWeight='600' fontSize='lg' color='gray.900' mb={2}>
					৳ {(item.price * item?.qty)?.toLocaleString()}
				</Text>
				{item.oldPrice && (
					<Text
						fontSize='sm'
						color='gray.400'
						textDecoration='line-through'
						mb={2}
					>
						৳ {(item.oldPrice * item.qty).toLocaleString()}
					</Text>
				)}
				{onRemove && (
					<Button
						variant='outline'
						size='sm'
						colorPalette='red'
						borderRadius='none'
						fontSize='xs'
						h='32px'
						px={3}
						onClick={() => onRemove(item.uniqueId)}
						_hover={{ bg: 'red.50', borderColor: 'red.500' }}
					>
						<X size={12} />
						Remove
					</Button>
				)}
			</Box>
		</Flex>
	);
};

export default CartItemCard;
