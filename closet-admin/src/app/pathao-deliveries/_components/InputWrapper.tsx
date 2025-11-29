import { Flex, Grid, GridProps } from '@chakra-ui/react';
import React from 'react';

type InputWrapperProps = GridProps & {
	children: React.ReactNode;
	props?: any;
};

const InputWrapper = ({ children, ...props }: InputWrapperProps) => {
	return (
		<Grid
			gridTemplateColumns={{ base: '1fr', md: '1fr 1fr' }}
			gap={4}
			mt={4}
			{...props}
		>
			{children}
		</Grid>
	);
};

export default InputWrapper;
