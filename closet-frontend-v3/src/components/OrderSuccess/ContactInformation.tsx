import React from 'react';
import { Box, HStack, Text, VStack } from '@chakra-ui/react';
import { Phone, Mail } from 'lucide-react';
import { orderSuccessStyles as style } from './orderSuccessStyles';
import getContentBySlug from '@/hooks/getContentBySlug';

const ContactInformation = ({ data, contents }: { data: any; contents: any }) => {
	const getPhone = getContentBySlug(contents, 'phone-primary');
	const getEmail = getContentBySlug(contents, 'primary-email');
	return (
		<Box
			{...style.infoCard}
			w='full'>
			<Text {...style.sectionHeading}>Need Help?</Text>
			<Text
				{...style.infoText}
				mb={4}>
				{`We've sent a confirmation email to`} <strong>{data?.address?.email}</strong>. If you have
				any questions about your order, feel free to contact us.
			</Text>
			<VStack
				gap={2}
				alignItems='start'>
				<HStack gap={3}>
					<Phone
						size={16}
						color='#4A5568'
					/>
					<Text {...style.textCss}>{getPhone?.content || ' +880 1700-000000'}</Text>
				</HStack>
				<HStack gap={3}>
					<Mail
						size={16}
						color='#4A5568'
					/>
					<Text {...style.textCss}>{getEmail?.content || 'support@closet.com.bd'}</Text>
				</HStack>
			</VStack>
		</Box>
	);
};

export default ContactInformation;
