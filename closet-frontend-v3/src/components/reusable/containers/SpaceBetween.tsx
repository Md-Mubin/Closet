import { Flex, FlexProps } from '@chakra-ui/react';
import React from 'react';

type FlexPropsType = FlexProps & {
	children: React.ReactNode;
};

const SpaceBetween: React.FC<FlexPropsType> = ({ children, ...props }) => {
	return (
		<Flex
			w='100%'
			alignItems='center'
			justifyContent='center'
			gap={2}
			{...props}>
			{children}
		</Flex>
	);
};

export default SpaceBetween;
