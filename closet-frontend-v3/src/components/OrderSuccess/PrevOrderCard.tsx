import React from 'react';
import { Box, Button, HStack, Text, VStack } from '@chakra-ui/react';
import { Calendar, Link, Package } from 'lucide-react';
import { ThemeButton } from '../custom-ui';

const PrevOrderCard = ({ ord }: { ord: any }) => {
	return (
		<Link href={`/order/${ord._id}`}>
			<Box
				key={ord._id}
				{...container}>
				<HStack
					justify='space-between'
					align='center'>
					<VStack
						align='start'
						gap={1}>
						<HStack gap={2}>
							<Package
								size={16}
								color='#4A5568'
							/>
							<Text {...bold}>Order #{ord?.invoice || ord?._id}</Text>
						</HStack>
						<HStack gap={2}>
							<Calendar
								size={14}
								color='#718096'
							/>
							<Text {...textCss}>
								{ord?.createdAt
									? new Date(ord?.createdAt).toLocaleDateString('en-US', {
											year: 'numeric',
											month: 'short',
											day: 'numeric',
									  })
									: 'N/A'}
							</Text>
						</HStack>
						<Text {...textCss}>
							Status:{' '}
							{ord?.status ? ord.status.charAt(0).toUpperCase() + ord.status.slice(1) : 'Pending'}
						</Text>
					</VStack>
					<VStack
						align='end'
						gap={1}>
						<Text {...bold}>৳{parseFloat(ord?.total || 0).toLocaleString()}</Text>
						<Link href={`/order/${ord._id}`}>
							<ThemeButton
								size='sm'
								variant='outline'>
								View Details
							</ThemeButton>
						</Link>
					</VStack>
				</HStack>
			</Box>
		</Link>
	);
};

const container: any = {
	p: 4,
	border: '1px solid',
	borderColor: 'gray.200',
	rounded: 'md',
	cursor: 'pointer',
	_hover: { bg: 'gray.50' },
};

const bold: any = {
	fontWeight: '600',
	color: 'gray.900',
};

const textCss: any = {
	fontSize: 'sm',
	color: 'gray.600',
};

export default PrevOrderCard;
