import React, { FC } from 'react';
import { Box, Flex, Image, Text } from '@chakra-ui/react';
import { generateTextModel, HoverContentContainer } from '@/components/library';
import Link from 'next/link';
import { useAppSelector } from '@/hooks';
import { placeholderImage } from '@/components/library/config/lib/constants/constants';

type MangoHomeBanner4Props = {
	content: any;
	basic: any;
	path: any;
	data: any;
	dataModel: any;
};

const titleModel: any = [
	{
		startOfSection: true,
		sectionTitle: 'Banner Title Content',
		name: 'banner4.title',
		label: 'Enter Title',
		type: 'text',
	},
	...generateTextModel('banner4.titleCss', 'Banner Title Style'),
];
const subTitleModel = [
	{
		startOfSection: true,
		sectionTitle: 'Banner Sub-Title Content',
		name: 'banner4.subTitle',
		label: 'Enter Sub Title',
		type: 'text',
	},
	{
		sectionTitle: 'Sub-Title Button Link',
		name: 'banner4.subTitleLink',
		label: 'Enter Link',
		type: 'text',
	},
	...generateTextModel('banner4.subTitleCss', 'Banner Sub-Title Style'),
];

const MangoHomeBanner4: FC<MangoHomeBanner4Props> = ({
	dataModel,
	content,
	path,
	data,
	basic,
}) => {
	const { display } = useAppSelector(state => state.builder);
	return (
		<HoverContentContainer
			title='banner4 Section'
			data={content}
			bg={data?.basic?.bgColor}
			dataModel={dataModel}
			path={path}
			section={true}
		>
			{/* For Desktop */}
			<Box
				display={{ base: 'none', md: display === 'sm' ? 'none' : 'flex' }}
				justifyContent='center'
				position='relative'
				width={{
					base: content?.banner4?.imageCss?.width?.base,
					md:
						display === 'sm'
							? content?.banner4?.imageCss?.width?.base
							: content?.banner4?.imageCss?.width?.md,
				}}
				height={{
					base: content?.banner4?.imageCss?.height?.base,
					md:
						display === 'sm'
							? content?.banner4?.imageCss?.height?.base
							: content?.banner4?.imageCss?.height?.md,
				}}
			>
				<Image
					alt=''
					objectFit='cover'
					width='full'
					height='auto'
					src={content?.banner4?.image ? content?.banner4?.image : placeholderImage}
					{...content?.banner4?.imageCss}
				/>

				{/* Text Overlay Container */}
				<Flex
					direction={'column'}
					gap={2}
					position='absolute'
					top='50%'
					left='50%'
					transform='translate(-50%, -50%)'
					textAlign='center'
					color='white'
					zIndex={1}
				>
					<HoverContentContainer
						component={true}
						type={'content'}
						path={path}
						title='Title'
						data={content}
						dataModel={titleModel}
					>
						<Text
							{...content?.banner4?.titleCss}
							fontSize={{
								base: `${content?.banner4?.titleCss?.fontSize?.base}px`,
								md:
									display === 'sm'
										? `${content?.banner4?.titleCss?.fontSize?.base}px`
										: `${content?.banner4?.titleCss?.fontSize?.md}px`,
							}}
						>
							{content?.banner4?.title}
						</Text>
					</HoverContentContainer>
					<HoverContentContainer
						component={true}
						type={'content'}
						path={path}
						title='Sub-Title'
						data={content}
						dataModel={subTitleModel}
					>
						<Link href={content?.banner4?.subTitleLink || '/'}>
							<Text
								{...content?.banner4?.subTitleCss}
								fontSize={{
									base: `${content?.banner4?.subTitleCss?.fontSize?.base}px`,
									md:
										display === 'sm'
											? `${content?.banner4?.subTitleCss?.fontSize?.base}px`
											: `${content?.banner4?.subTitleCss?.fontSize?.md}px`,
								}}
							>
								{content?.banner4?.subTitle}
							</Text>
						</Link>
					</HoverContentContainer>
				</Flex>
			</Box>

			{/* For Mobile */}
			<Box
				display={{ base: 'flex', md: display === 'sm' ? 'flex' : 'none' }}
				justifyContent='center'
				position='relative'
				width={{
					base: content?.banner4?.imageMobileCss?.width?.base,
					md:
						display === 'sm'
							? content?.banner4?.imageMobileCss?.width?.base
							: content?.banner4?.imageMobileCss?.width?.md,
				}}
				height={{
					base: content?.banner4?.imageMobileCss?.height?.base,
					md:
						display === 'sm'
							? content?.banner4?.imageMobileCss?.height?.base
							: content?.banner4?.imageMobileCss?.height?.md,
				}}
			>
				<Image
					alt=''
					objectFit='cover'
					width='full'
					height='auto'
					src={content?.banner4?.imageMobile ? content?.banner4?.imageMobile : placeholderImage}
					{...content?.banner4?.imageMobileCss}
				/>

				{/* Text Overlay Container */}
				<Flex
					direction={'column'}
					gap={2}
					position='absolute'
					top='50%'
					left='50%'
					transform='translate(-50%, -50%)'
					textAlign='center'
					color='white'
					zIndex={1}
				>
					<HoverContentContainer
						component={true}
						type={'content'}
						path={path}
						title='Title'
						data={content}
						dataModel={titleModel}
					>
						<Text
							{...content?.banner4?.titleCss}
							fontSize={{
								base: `${content?.banner4?.titleCss?.fontSize?.base}px`,
								md:
									display === 'sm'
										? `${content?.banner4?.titleCss?.fontSize?.base}px`
										: `${content?.banner4?.titleCss?.fontSize?.md}px`,
							}}
						>
							{content?.banner4?.title}
						</Text>
					</HoverContentContainer>
					<HoverContentContainer
						component={true}
						type={'content'}
						path={path}
						title='Sub-Title'
						data={content}
						dataModel={subTitleModel}
					>
						<Link href={content?.banner4?.subTitleLink || '/'}>
							<Text
								{...content?.banner4?.subTitleCss}
								fontSize={{
									base: `${content?.banner4?.subTitleCss?.fontSize?.base}px`,
									md:
										display === 'sm'
											? `${content?.banner4?.subTitleCss?.fontSize?.base}px`
											: `${content?.banner4?.subTitleCss?.fontSize?.md}px`,
								}}
							>
								{content?.banner4?.subTitle}
							</Text>
						</Link>
					</HoverContentContainer>
				</Flex>
			</Box>
		</HoverContentContainer>
	);
};

export default MangoHomeBanner4;
