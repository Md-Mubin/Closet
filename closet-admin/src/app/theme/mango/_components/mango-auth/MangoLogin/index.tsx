import { generateButtonModel, generateTextModel, HoverContentContainer } from '@/components/library';
import { useAppSelector } from '@/hooks';
import { Button, Flex, Input, Text } from '@chakra-ui/react';
import Link from 'next/link';
import React, { FC } from 'react';
import { CustomInput } from '../../reusable';

type MangoLoginProps = {
	content: any;
	basic: any;
	path: any;
	data: any;
	dataModel: any;
};

const loginTitleModel = [
	{
		startOfSection: true,
		sectionTitle: 'Title',
		name: 'login.title',
		label: 'Enter Title',
		type: 'text',
	},
	...generateTextModel('login.titleCss', 'Title Style'),
];

const buttonSigninModel = [...generateButtonModel('login.buttonSignin')];
const buttonCreateAccountModel = [
	...generateButtonModel('login.buttonCreateAccount'),
];


const loginSubTitleModel = [
	...generateTextModel('login.subTitleCss', 'Sub Title Style'),
	{
		name: 'login.linkForgetPassword',
		label: 'Enter Forget Password Link',
		type: 'text',
		span: 1,
	},
];

const MangoLogin: FC<MangoLoginProps> = ({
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
					dataModel={loginTitleModel}
				>
					<Text
						{...content?.login?.titleCss}
						fontSize={{
							base: content?.login?.titleCss?.fontSize?.base,
							md:
								display === 'sm'
									? content?.login?.titleCss?.fontSize?.base
									: content?.login?.titleCss?.fontSize?.md,
						}}
					>
						{content?.login?.title.toUpperCase()}
					</Text>
				</HoverContentContainer>
				<CustomInput type='email' placeholder='Email' />
				<CustomInput type='password' placeholder='Password' />
				<HoverContentContainer
					component={true}
					type={'content'}
					path={path}
					title='Title'
					data={content}
					dataModel={buttonSigninModel}
				>
					<Button {...content?.login?.buttonSignin}>
						{content?.login?.buttonSignin?.children}
					</Button>
				</HoverContentContainer>
				<HoverContentContainer
					component={true}
					type={'content'}
					path={path}
					title='Title'
					data={content}
					dataModel={buttonCreateAccountModel}
				>
					<Button {...content?.login?.buttonCreateAccount}>
						{content?.login?.buttonCreateAccount?.children}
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
							dataModel={loginSubTitleModel}
						>
							<Text
								{...content?.login?.subTitleCss}
								fontSize={{
									base: content?.login?.subTitleCss?.fontSize?.base,
									md:
										display === 'sm'
											? content?.login?.subTitleCss?.fontSize?.base
											: content?.login?.subTitleCss?.fontSize?.md,
								}}
							>
								<span style={{ textDecoration: 'underline' }}>
									<Link href={content?.login?.linkForgetPassword || '/'}>
										Forgotten your password?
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

export default MangoLogin;
