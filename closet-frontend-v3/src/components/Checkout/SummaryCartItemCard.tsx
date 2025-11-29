import React from 'react';
import { Box, Flex, Image, Text } from '@chakra-ui/react';

const SummaryCartItemCard = ({ item }: { item: any }) => {
	return (
		<Flex gap={3}>
			<Box
				position='relative'
				w='60px'
				h='60px'
				borderRadius='none'
				overflow='hidden'
				border='1px solid'
				borderColor='gray.200'>
				<Image
					src={item?.image}
					alt={item?.name}
					objectFit='cover'
					w='full'
					h='full'
				/>
				<Box
					position='absolute'
					top='-8px'
					right='-8px'
					bg='gray.600'
					color='white'
					borderRadius='full'
					w='20px'
					h='20px'
					display='flex'
					alignItems='center'
					justifyContent='center'
					fontSize='xs'
					fontWeight='bold'>
					{item?.qty || item?.quantity}
				</Box>
			</Box>

			<Flex
				flex='1'
				justify='space-between'
				align='start'>
				<Box>
					<Text
						fontSize='sm'
						fontWeight='500'
						color='gray.900'
						lineHeight='1.3'>
						{item?.title || item?.name}
					</Text>
					{item?.variantName && (
						<Text
							fontSize='xs'
							color='gray.500'>
							{item?.variantName}
						</Text>
					)}
					{item?.color && (
						<Text
							fontSize='xs'
							color='gray.500'>
							{item?.color}
						</Text>
					)}
					{item?.size && (
						<Text
							fontSize='xs'
							color='gray.500'>
							Size: {item?.size}
						</Text>
					)}

					<Text
						fontSize='xs'
						color='gray.500'>
						Quantity: {item?.qty || item?.quantity}
					</Text>
				</Box>
				<Text
					fontSize='sm'
					fontWeight='600'
					color='gray.900'>
					৳{((item?.unitPrice || item?.price) * (item?.qty || item?.quantity)).toLocaleString()}
				</Text>
			</Flex>
		</Flex>
	);
};

export default SummaryCartItemCard;
