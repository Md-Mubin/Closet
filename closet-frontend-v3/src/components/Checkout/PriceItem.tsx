import { Flex, Text } from '@chakra-ui/react';
import React from 'react';

type PriceItemProps = {
	title: string;
	children: React.ReactNode;
	strong?: boolean;
	color?: string;
};

const PriceItem = ({ title, children, strong, color }: PriceItemProps) => {
	return (
		<Flex
			justify='space-between'
			gap={4}
			align='center'>
			<Text
				fontSize={strong ? 'lg' : 'sm'}
				fontWeight={strong ? 600 : 400}
				color={color || 'gray.600'}>
				{title}
			</Text>
			<Text
				fontSize={strong ? 'lg' : 'sm'}
				fontWeight={strong ? 600 : 400}
				color={color || 'gray.600'}>
				{children}
			</Text>
		</Flex>
	);
};

export default PriceItem;
