import { FC } from 'react';
import { Button, ButtonProps } from '@chakra-ui/react';

type BlackButtonProps = ButtonProps & {
	children: React.ReactNode;
	variant?: 'primary' | 'secondary' | 'outline';
};

const ThemeButton: FC<BlackButtonProps> = ({ children, variant = 'primary', ...props }) => {
	const css: ButtonProps =
		variant === 'primary'
			? {
					bg: 'black',
					color: 'white',
					_hover: { bg: 'gray.800' },
					_active: { bg: 'gray.900' },
			  }
			: variant === 'outline'
			? {
					variant: 'outline',
					colorPalette: 'gray',
			  }
			: {
					bg: 'transparent',
					borderRadius: 'none',
					color: 'black',
					border: '2px solid black',
					_hover: { bg: 'gray.100' },
					_active: { bg: 'gray.200' },
			  };
	return (
		<Button
			w='full'
			size='md'
			borderRadius='none'
			{...css}
			{...props}>
			{children}
		</Button>
	);
};

export default ThemeButton;
