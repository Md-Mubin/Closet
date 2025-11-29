import { Box, Button, Text, HStack } from '@chakra-ui/react';
import { FC, useState } from 'react';
import { TabSectionProps } from './types';
import { tabSectionStyles } from './styles';
import DescriptionTab from './DescriptionTab';
import ReviewsTab from './ReviewsTab';

const TabSection: FC<TabSectionProps> = ({ product, user }) => {
	const [activeTab, setActiveTab] = useState(0);

	const tabs = [
		{ label: 'Description', key: 'description' },
		{ label: 'Reviews', key: 'reviews' },
	];

	return (
		<Box {...tabSectionStyles.container}>
			{/* Custom Tab Header */}
			<HStack
				gap={0}
				borderBottom='1px'
				borderColor='gray.200'
				mb={6}>
				{tabs.map((tab, index) => (
					<Button
						key={tab.key}
						variant='ghost'
						{...tabSectionStyles.tab}
						borderBottom={activeTab === index ? '3px solid' : 'none'}
						borderBottomColor={activeTab === index ? 'black' : 'transparent'}
						borderRadius={0}
						fontWeight={activeTab === index ? '600' : '500'}
						color={activeTab === index ? 'black' : 'gray.600'}
						px={6}
						py={4}
						onClick={() => setActiveTab(index)}>
						{tab.label}
					</Button>
				))}
			</HStack>

			{/* Tab Content */}
			<Box>
				{activeTab === 0 && <DescriptionTab description={product?.description} />}

				{activeTab === 1 && (
					<ReviewsTab
						productId={product?._id}
						user={user}
						product={product}
					/>
				)}
			</Box>
		</Box>
	);
};

export default TabSection;
