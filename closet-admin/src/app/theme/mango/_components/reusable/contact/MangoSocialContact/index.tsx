import { HoverContentContainer } from '@/components/library';
import { useAppSelector } from '@/hooks';
import { Flex, Text } from '@chakra-ui/react';
import Link from 'next/link';
import React, { FC } from 'react';

type MangoSocialContactProps = {
	content: any;
	basic: any;
	path: any;
	data: any;
	dataModel: any;
};

const socialNames: { [key: string]: string } = {
	instagram: 'INSTAGRAM',
	facebook: 'FACEBOOK',
	twitter: 'TWITTER',
	linkedin: 'LINKEDIN',
	youtube: 'YOUTUBE',
	website: 'WEBSITE',
	tiktok: 'TIKTOK',
	whatsapp: 'WHATSAPP',
	telegram: 'TELEGRAM',
};

const MangoSocialContact: FC<MangoSocialContactProps> = ({
	dataModel,
	content,
	path,
	data,
	basic,
}) => {
	const { display } = useAppSelector(state => state.builder);

	const socials = data?.shop
		? {
				instagram: data?.shop.instagram,
				facebook: data?.shop.facebook,
				twitter: data?.shop.twitter,
				linkedin: data?.shop.linkedin,
				youtube: data?.shop.youtube,
				website: data?.shop.website,
				tiktok: data?.shop.tiktok,
				whatsapp: data?.shop.whatsapp,
				telegram: data?.shop.telegram,
		  }
		: {};

	const filteredSocials = Object.entries(socials).filter(
		([, value]) => value && value.trim() !== ''
	);

	const SocialLink = ({ name, href }: { name: string; href: string }) => {
		const displayName = socialNames[name] || name;

		return (
			<Link href={href}>
				<Text
					fontWeight='medium'
					_hover={{
						textDecoration: 'underline',
						textDecorationThickness: '1px',
						textUnderlineOffset: '6px',
					}}
				>
					{displayName}
				</Text>
			</Link>
		);
	};

	return (
		<HoverContentContainer
			title='Social Contact Section'
			data={content}
			bg={data?.basic?.bgColor}
			dataModel={dataModel}
			path={path}
			section={true}
		>
			<Flex
				justifyContent={'center'}
				bg={content?.socialContact?.bg}
				py={{
					base: content?.socialContact?.py?.base,
					md:
						display === 'sm'
							? content?.socialContact?.py?.base
							: content?.socialContact?.py?.md,
				}}
			>
				<Flex align='center' gap={6} display={{ base: 'none', md: 'flex' }}>
					{filteredSocials.map(([name, href], idx) => (
						<SocialLink key={idx} name={name} href={href} />
					))}
				</Flex>
			</Flex>
		</HoverContentContainer>
	);
};

export default MangoSocialContact;
