import { Flex, Grid, Image } from '@chakra-ui/react';
import React, { FC } from 'react';

type MangoProductLargeImageSectionProps = {
	singleProductData: any;
  display: any;
};

const MangoProductLargeImageSection: FC<MangoProductLargeImageSectionProps> = ({
	singleProductData,
	display,
}) => {

	return (
		<Flex
			overflow='auto'
			sx={{
				'&::-webkit-scrollbar': {
					display: 'none',
				},
				scrollbarWidth: 'none',
				'-ms-overflow-style': 'none',
			}}
			display={{ base: 'none', md: display === 'sm' ? 'none' : 'block' }}
		>
			<Grid
				templateColumns={{
					base: '1fr',
					md: display === 'sm' ? '1fr' : '1fr 1fr',
				}}
				gap={'1px'}
				h={{
					base: '480px',
					md: display === 'sm' ? '480px' : 'auto',
				}}
			>
				{singleProductData?.images?.map((image: any, index: number) => (
					<Flex key={index}>
						<Image src={image} w='full' h='auto' alt='' />
					</Flex>
				))}
			</Grid>
		</Flex>
	);
};

export default MangoProductLargeImageSection;
