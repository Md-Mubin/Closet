import {
	generateButtonModel,
	generateTextModel,
	HoverContentContainer,
} from '@/components/library';
import { useAppSelector } from '@/hooks';
import { Button, Flex, Input, Text } from '@chakra-ui/react';
import Link from 'next/link';
import React, { FC } from 'react';
import CustomInput from './CustomInput';

type MangoContactProps = {
	content: any;
	basic: any;
	path: any;
	data: any;
	dataModel: any;
};

const contactTitleModel = [
	{
		startOfSection: true,
		sectionTitle: 'Title',
		name: 'contact.title',
		label: 'Enter Title',
		type: 'text',
	},
	...generateTextModel('contact.titleCss', 'Title Style'),
];
const contactSubTitleModel = [
	{
		startOfSection: true,
		sectionTitle: 'Title',
		name: 'contact.subTitle',
		label: 'Enter Sub Title',
		type: 'text',
	},
	...generateTextModel('contact.subTitleCss', 'SubTitle Style'),
];

const buttonModel = [
	{
		startOfSection: true,
		sectionTitle: 'About Button Details',
		name: 'contact.buttonLink',
		label: 'Enter Link',
		type: 'text',
	},
	...generateButtonModel('contact.button'),
];

const MangoContact: FC<MangoContactProps> = ({
	dataModel,
	content,
	path,
	data,
	basic,
}) => {
	const { display } = useAppSelector(state => state.builder);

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
				direction={'column'}
				gap={16}
				bg={content?.contact?.bg}
				py={{
					base: content?.contact?.py?.base,
					md:
						display === 'sm'
							? content?.contact?.py?.base
							: content?.contact?.py?.md,
				}}
			>
				<Flex direction={'column'} gap={4}>
					<Flex justifyContent={'center'}>
						<Flex>
							<HoverContentContainer
								component={true}
								type={'content'}
								path={path}
								title='Title'
								data={content}
								dataModel={contactTitleModel}
							>
								<Text
									{...content?.contact?.titleCss}
									fontSize={{
										base: content?.contact?.titleCss?.fontSize?.base,
										md:
											display === 'sm'
												? content?.contact?.titleCss?.fontSize?.base
												: content?.contact?.titleCss?.fontSize?.md,
									}}
									px={{ base: '12px', md: display === 'sm' ? '12px' : '0px' }}
								>
									{content?.contact?.title.toUpperCase()}
								</Text>
							</HoverContentContainer>
						</Flex>
					</Flex>

					<Flex justifyContent={'center'}>
						<CustomInput
							w='375px'
							type='email'
							placeholder='Email'
							borderRadius={0}
							focusBorderColor='#333'
						/>
					</Flex>

					<Flex justifyContent={'center'}>
						<Flex>
							<HoverContentContainer
								component={true}
								type={'content'}
								path={path}
								title='Title'
								data={content}
								dataModel={buttonModel}
							>
								<Link href={content?.contact?.buttonLink || '/'}>
									<Button w='375px' {...content?.contact?.button}>
										{content?.contact?.button?.children}
									</Button>
								</Link>
							</HoverContentContainer>
						</Flex>
					</Flex>

					<Flex justifyContent={'center'}>
						<Flex w='375px'>
							<HoverContentContainer
								component={true}
								type={'content'}
								path={path}
								title='Title'
								data={content}
								dataModel={contactSubTitleModel}
							>
								<Text
									{...content?.contact?.subTitleCss}
									fontSize={{
										base: content?.contact?.subTitleCss?.fontSize?.base,
										md:
											display === 'sm'
												? content?.contact?.subTitleCss?.fontSize?.base
												: content?.contact?.subTitleCss?.fontSize?.md,
									}}
								>
									{content?.contact?.subTitle.toUpperCase()}
								</Text>
							</HoverContentContainer>
						</Flex>
					</Flex>
				</Flex>
			</Flex>
		</HoverContentContainer>
	);
};

export default MangoContact;
