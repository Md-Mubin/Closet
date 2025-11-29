import React from 'react';
import { Text, Checkbox, TextProps } from '@chakra-ui/react';

const TermsCheck = ({ checked, onChange }: { checked: boolean; onChange: any }) => (
	<Checkbox.Root
		mt={4}
		checked={checked}
		onCheckedChange={onChange}>
		<Checkbox.HiddenInput />
		<Checkbox.Control />
		<Checkbox.Label fontSize='sm'>
			I accept the <Text {...textCss}>Terms & Conditions</Text>,{' '}
			<Text {...textCss}>Return & Refund Policy</Text> and <Text {...textCss}>Privacy Policy</Text>
		</Checkbox.Label>
	</Checkbox.Root>
);

const textCss: TextProps = {
	color: 'blue.500',
	cursor: 'pointer',
	as: 'span',
};

export default TermsCheck;
