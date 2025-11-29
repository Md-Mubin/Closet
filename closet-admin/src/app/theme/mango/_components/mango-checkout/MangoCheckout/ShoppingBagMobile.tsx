import { Box, Button, Flex, Heading, Image, Text } from '@chakra-ui/react';

interface Product {
	id: number;
	image: string;
}

const products: Product[] = [
	{ id: 1, image: '/images/product1.jpg' },
	{ id: 2, image: '/images/product2.jpg' },
	{ id: 3, image: '/images/product3.jpg' },
	{ id: 4, image: '/images/product4.jpg' },
	{ id: 5, image: '/images/product5.jpg' },
];

const ShoppingBagMobile = ({ cartItems, total }: any) => {
	return (
		<Box
			border='1px solid'
			borderColor='gray.200'
			p={4}
			w='100%'
			maxW='500px'
			bg='white'
		>
			{/* Title with View Button */}
			<Flex justify='space-between' align='center' mb={4}>
				<Heading as='h3' fontWeight={'500'} fontSize={'14px'}>
					YOUR SHOPPING BAG ({cartItems?.length})
				</Heading>
				<Button size='xs' variant='link' color='black'>
					View
				</Button>
			</Flex>

			{/* Product Images Scrollable */}
			<Box
				display='flex'
				gap='10px'
				// w="120px"
				overflowX='scroll'
				sx={{
					scrollbarWidth: 'none',
					'&::-webkit-scrollbar': {
						display: 'none',
					},
				}}
			>
				{cartItems?.map((product: any) => (
					<Box key={product.id} minW='80px' h='100px'>
						<Image
							src={product.image}
							alt={`product-${product.id}`}
							w='100%'
							h='100%'
							objectFit='cover'
						/>
					</Box>
				))}
			</Box>

			{/* Total Price */}
			<Flex mt={4} align='center' gap='8px'>
				<Text>Total</Text>
				<Text fontWeight='bold' fontSize='14px'>
					BDT {total}
				</Text>
			</Flex>
		</Box>
	);
};

export default ShoppingBagMobile;
