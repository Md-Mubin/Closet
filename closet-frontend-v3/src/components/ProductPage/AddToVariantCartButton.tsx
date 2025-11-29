import React, { FC } from 'react';
import { Button, ButtonProps } from '@chakra-ui/react';

type AddToCartButtonProps = ButtonProps & {
	children?: React.ReactNode;
};

const AddToVariantCartButton: FC<AddToCartButtonProps> = ({ children, ...props }) => {
	return (
		<Button
			h='48px'
			color='white'
			fontWeight='500'
			fontSize='sm'
			textTransform='uppercase'
			letterSpacing='0.5px'
			borderRadius='none'
			// bg={isInCart ? 'green.500' : 'black'}
			// onClick={handleAddToCart}
			// disabled={isInCart || isButtonDisabled()}
			// _hover={{
			// 	bg: isInCart ? 'green.600' : 'gray.800',
			// }}
			_disabled={{
				opacity: 0.5,
				cursor: 'not-allowed',
			}}
			{...props}>
			{children || 'Add to Cart'}
		</Button>
	);
};

export default AddToVariantCartButton;
