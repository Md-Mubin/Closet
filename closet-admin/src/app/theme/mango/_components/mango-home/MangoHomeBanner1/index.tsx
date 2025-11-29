import React, { FC } from 'react';
import { Box, Flex, Image, Text } from '@chakra-ui/react';
import { generateTextModel, HoverContentContainer } from '@/components/library';
import Link from 'next/link';
import { useAppSelector } from '@/hooks';
import { placeholderImage } from '@/components/library/config/lib/constants/constants';

type MangoHomeBanner1Props = {
	content: any;
	basic: any;
	path: any;
	data: any;
	dataModel: any;
};

const titleModel = [
	{
		startOfSection: true,
		sectionTitle: 'Banner Title Content',
		name: 'banner1.title',
		label: 'Enter Title',
		type: 'text',
	},
	...generateTextModel('banner1.titleCss', 'Banner Title Style'),
];
const subTitleModel = [
	{
		startOfSection: true,
		sectionTitle: 'Banner Sub-Title Content',
		name: 'banner1.subTitle',
		label: 'Enter Sub Title',
		type: 'text',
	},
	{
		sectionTitle: 'Sub-Title Button Link',
		name: 'banner1.subTitleLink',
		label: 'Enter Link',
		type: 'text',
	},
	...generateTextModel('banner1.subTitleCss', 'Banner Sub-Title Style'),
];

const MangoHomeBanner1: FC<MangoHomeBanner1Props> = ({
	dataModel,
	content,
	path,
	data,
	basic,
}) => {
	const { display } = useAppSelector(state => state.builder);
	return (
		<HoverContentContainer
			title='banner1 Section'
			data={content}
			bg={data?.basic?.bgColor}
			dataModel={dataModel}
			path={path}
			section={true}
		>
			{/* For Desktop */}
			<Box
				display={{ base: 'none', md: display === 'sm' ? 'none' : 'flex' }}
				width={{
					base: content?.banner1?.imageCss?.width?.base,
					md:
						display === 'sm'
							? content?.banner1?.imageCss?.width?.base
							: content?.banner1?.imageCss?.width?.md,
				}}
				height={{
					base: content?.banner1?.imageCss?.height?.base,
					md:
						display === 'sm'
							? content?.banner1?.imageCss?.height?.base
							: content?.banner1?.imageCss?.height?.md,
				}}
				justifyContent='center'
				position='relative'
			>
				<Image
					alt=''
					objectFit='cover'
					width='full'
					height='auto'
					src={content?.banner1?.image ? content?.banner1?.image : placeholderImage}
					{...content?.banner1?.imageCss}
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
							{...content?.banner1?.titleCss}
							fontSize={{
								base: `${content?.banner1?.titleCss?.fontSize?.base}px`,
								md:
									display === 'sm'
										? `${content?.banner1?.titleCss?.fontSize?.base}px`
										: `${content?.banner1?.titleCss?.fontSize?.md}px`,
							}}
						>
							{content?.banner1?.title}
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
						<Link href={content?.banner1?.subTitleLink || '/'}>
							<Text
								{...content?.banner1?.subTitleCss}
								fontSize={{
									base: `${content?.banner1?.subTitleCss?.fontSize?.base}px`,
									md:
										display === 'sm'
											? `${content?.banner1?.subTitleCss?.fontSize?.base}px`
											: `${content?.banner1?.subTitleCss?.fontSize?.md}px`,
								}}
							>
								{content?.banner1?.subTitle}
							</Text>
						</Link>
					</HoverContentContainer>
				</Flex>
			</Box>

			{/* For Mobile */}
			<Box
				display={{ base: 'flex', md: display === 'sm' ? 'flex' : 'none' }}
				width={{
					base: content?.banner1?.imageMobileCss?.width?.base,
					md:
						display === 'sm'
							? content?.banner1?.imageMobileCss?.width?.base
							: content?.banner1?.imageMobileCss?.width?.md,
				}}
				height={{
					base: content?.banner1?.imageMobileCss?.height?.base,
					md:
						display === 'sm'
							? content?.banner1?.imageMobileCss?.height?.base
							: content?.banner1?.imageMobileCss?.height?.md,
				}}
				justifyContent='center'
				position='relative'
			>
				<Image
					alt=''
					objectFit='cover'
					width='full'
					height='auto'
					src={content?.banner1?.imageMobile ? content?.banner1?.imageMobile : placeholderImage}
					{...content?.banner1?.imageMobileCss}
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
							{...content?.banner1?.titleCss}
							fontSize={{
								base: `${content?.banner1?.titleCss?.fontSize?.base}px`,
								md:
									display === 'sm'
										? `${content?.banner1?.titleCss?.fontSize?.base}px`
										: `${content?.banner1?.titleCss?.fontSize?.md}px`,
							}}
						>
							{content?.banner1?.title}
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
						<Link href={content?.banner1?.subTitleLink || '/'}>
							<Text
								{...content?.banner1?.subTitleCss}
								fontSize={{
									base: `${content?.banner1?.subTitleCss?.fontSize?.base}px`,
									md:
										display === 'sm'
											? `${content?.banner1?.subTitleCss?.fontSize?.base}px`
											: `${content?.banner1?.subTitleCss?.fontSize?.md}px`,
								}}
							>
								{content?.banner1?.subTitle}
							</Text>
						</Link>
					</HoverContentContainer>
				</Flex>
			</Box>
		</HoverContentContainer>
	);
};

export default MangoHomeBanner1;
