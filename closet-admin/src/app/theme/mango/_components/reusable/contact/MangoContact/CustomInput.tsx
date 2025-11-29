import { Input, InputProps } from '@chakra-ui/react';
import React, { FC } from 'react';

type CustomInputProps = InputProps & {};

const CustomInput: FC<CustomInputProps> = ({ ...props }) => {
	return (
		<Input
			w='375px'
			borderRadius={0}
			focusBorderColor='#333'
			{...props}
		/>
	);
};

export default CustomInput;
