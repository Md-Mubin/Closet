import { generateButtonModel, generateTextModel, HoverContentContainer } from '@/components/library';
import { useAppSelector } from '@/hooks';
import {
	Button,
	Flex,
	Input,
	InputGroup,
	InputLeftAddon,
	Text,
	textDecoration,
} from '@chakra-ui/react';
import Link from 'next/link';
import React, { FC } from 'react';
import { CustomInput } from '../../reusable';

type MangoRegisterProps = {
	content: any;
	basic: any;
	path: any;
	data: any;
	dataModel: any;
};

const registerTitleModel = [
	{
		startOfSection: true,
		sectionTitle: 'Title',
		name: 'register.title',
		label: 'Enter Title',
		type: 'text',
	},
	...generateTextModel('register.titleCss', 'Title Style'),
];
const registerSubTitleModel = [
	...generateTextModel('register.subTitleCss', 'Sub Title Style'),
	{
		name: 'register.linkPrivacy',
		label: 'Enter Privacy Policy Link',
		type: 'text',
		span: 1,
	},
	{
		name: 'register.linkTerms',
		label: 'Enter Terms & Conditions Link',
		type: 'text',
		span: 1,
	},
];

const registerMessageTitleModel = [
	...generateTextModel('register.messageTitleCss', 'Message Title Style'),
	{
		name: 'register.linkSignin',
		label: 'Enter Sign in Link',
		type: 'text',
		span: 1,
	},
];

const buttonModel = [...generateButtonModel('register.button')];

const MangoRegister: FC<MangoRegisterProps> = ({
	dataModel,
	content,
	path,
	data,
	basic,
}) => {
	const { display } = useAppSelector(state => state.builder);
	return (
		<Flex w='full' justifyContent={'center'}>
			<Flex w='375px' flexDir='column' gap={4} py={12}>
				<HoverContentContainer
					component={true}
					type={'content'}
					path={path}
					title='Title'
					data={content}
					dataModel={registerTitleModel}
				>
					<Text
						{...content?.register?.titleCss}
						fontSize={{
							base: content?.register?.titleCss?.fontSize?.base,
							md:
								display === 'sm'
									? content?.register?.titleCss?.fontSize?.base
									: content?.register?.titleCss?.fontSize?.md,
						}}
					>
						{content?.register?.title.toUpperCase()}
					</Text>
				</HoverContentContainer>
				<CustomInput type='email' placeholder='Email' />
				<CustomInput type='password' placeholder='Password' />
				<InputGroup>
					<InputLeftAddon borderRadius={0}>+88</InputLeftAddon>
					<CustomInput type='tel' placeholder='Phone Number' />
				</InputGroup>
				<HoverContentContainer
					component={true}
					type={'content'}
					path={path}
					title='Title'
					data={content}
					dataModel={registerSubTitleModel}
				>
					<Text
						{...content?.register?.subTitleCss}
						fontSize={{
							base: content?.register?.subTitleCss?.fontSize?.base,
							md:
								display === 'sm'
									? content?.register?.subTitleCss?.fontSize?.base
									: content?.register?.subTitleCss?.fontSize?.md,
						}}
					>
						By creating an account, you confirm that you have read our{' '}
						<span style={{ textDecoration: 'underline' }}>
							<Link href={content?.register?.linkPrivacy || '/'}>
								Privacy Policy
							</Link>
						</span>{' '}
						and accept our{' '}
						<span style={{ textDecoration: 'underline' }}>
							<Link href={content?.register?.linkTerms || '/'}>
								Terms & Conditions
							</Link>
						</span>
						.
					</Text>
				</HoverContentContainer>

				<HoverContentContainer
					component={true}
					type={'content'}
					path={path}
					title='Title'
					data={content}
					dataModel={buttonModel}
				>
					<Button {...content?.register?.button}>
						{content?.register?.button?.children}
					</Button>
				</HoverContentContainer>
				<Flex w='full' justifyContent={'center'}>
					<Flex gap={1}>
						<HoverContentContainer
							component={true}
							type={'content'}
							path={path}
							title='Title'
							data={content}
							dataModel={registerMessageTitleModel}
						>
							<Text
								{...content?.register?.messageTitleCss}
								fontSize={{
									base: content?.register?.messageTitleCss?.fontSize?.base,
									md:
										display === 'sm'
											? content?.register?.messageTitleCss?.fontSize?.base
											: content?.register?.messageTitleCss?.fontSize?.md,
								}}
							>
								Already have an account?{' '}
								<span style={{ textDecoration: 'underline' }}>
									<Link href={content?.register?.linkSignin || '/'}>
										Sign in
									</Link>
								</span>
							</Text>
						</HoverContentContainer>
					</Flex>
				</Flex>
			</Flex>
		</Flex>
	);
};

export default MangoRegister;
