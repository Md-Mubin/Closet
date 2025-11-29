import React, { FC } from 'react';
import { Box, Flex, Image, Text } from '@chakra-ui/react';
import { generateTextModel, HoverContentContainer } from '@/components/library';
import Link from 'next/link';
import { useAppSelector } from '@/hooks';
import { placeholderImage } from '@/components/library/config/lib/constants/constants';

type MangoHomeBanner3Props = {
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
		name: 'banner3.title',
		label: 'Enter Title',
		type: 'text',
	},
	...generateTextModel('banner3.titleCss', 'Banner Title Style'),
];
const subTitleModel = [
	{
		startOfSection: true,
		sectionTitle: 'Banner Sub-Title Content',
		name: 'banner3.subTitle',
		label: 'Enter Sub Title',
		type: 'text',
	},
	{
		sectionTitle: 'Sub-Title Button Link',
		name: 'banner3.subTitleLink',
		label: 'Enter Link',
		type: 'text',
	},
	...generateTextModel('banner3.subTitleCss', 'Banner Sub-Title Style'),
];

const MangoHomeBanner3: FC<MangoHomeBanner3Props> = ({
	dataModel,
	content,
	path,
	data,
	basic,
}) => {
	const { display } = useAppSelector(state => state.builder);
	return (
		<HoverContentContainer
			title='banner3 Section'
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
					base: content?.banner3?.imageCss?.width?.base,
					md:
						display === 'sm'
							? content?.banner3?.imageCss?.width?.base
							: content?.banner3?.imageCss?.width?.md,
				}}
				height={{
					base: content?.banner3?.imageCss?.height?.base,
					md:
						display === 'sm'
							? content?.banner3?.imageCss?.height?.base
							: content?.banner3?.imageCss?.height?.md,
				}}
			>
				<Image
					alt=''
					objectFit='cover'
					src={content?.banner3?.image ? content?.banner3?.image : placeholderImage}
					width='full'
					height='auto'
					{...content?.banner3?.imageCss}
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
							{...content?.banner3?.titleCss}
							fontSize={{
								base: `${content?.banner3?.titleCss?.fontSize?.base}px`,
								md:
									display === 'sm'
										? `${content?.banner3?.titleCss?.fontSize?.base}px`
										: `${content?.banner3?.titleCss?.fontSize?.md}px`,
							}}
						>
							{content?.banner3?.title}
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
						<Link href={content?.banner3?.subTitleLink || '/'}>
							<Text
								{...content?.banner3?.subTitleCss}
								fontSize={{
									base: `${content?.banner3?.subTitleCss?.fontSize?.base}px`,
									md:
										display === 'sm'
											? `${content?.banner3?.subTitleCss?.fontSize?.base}px`
											: `${content?.banner3?.subTitleCss?.fontSize?.md}px`,
								}}
							>
								{content?.banner3?.subTitle}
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
					base: content?.banner3?.imageMobileCss?.width?.base,
					md:
						display === 'sm'
							? content?.banner3?.imageMobileCss?.width?.base
							: content?.banner3?.imageMobileCss?.width?.md,
				}}
				height={{
					base: content?.banner3?.imageMobileCss?.height?.base,
					md:
						display === 'sm'
							? content?.banner3?.imageMobileCss?.height?.base
							: content?.banner3?.imageMobileCss?.height?.md,
				}}
			>
				<Image
					alt=''
					objectFit='cover'
					src={content?.banner3?.imageMobile ? content?.banner3?.imageMobile : placeholderImage}
					width='full'
					height='auto'
					{...content?.banner3?.imageMobileCss}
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
							{...content?.banner3?.titleCss}
							fontSize={{
								base: `${content?.banner3?.titleCss?.fontSize?.base}px`,
								md:
									display === 'sm'
										? `${content?.banner3?.titleCss?.fontSize?.base}px`
										: `${content?.banner3?.titleCss?.fontSize?.md}px`,
							}}
						>
							{content?.banner3?.title}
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
						<Link href={content?.banner3?.subTitleLink || '/'}>
							<Text
								{...content?.banner3?.subTitleCss}
								fontSize={{
									base: `${content?.banner3?.subTitleCss?.fontSize?.base}px`,
									md:
										display === 'sm'
											? `${content?.banner3?.subTitleCss?.fontSize?.base}px`
											: `${content?.banner3?.subTitleCss?.fontSize?.md}px`,
								}}
							>
								{content?.banner3?.subTitle}
							</Text>
						</Link>
					</HoverContentContainer>
				</Flex>
			</Box>
		</HoverContentContainer>
	);
};

export default MangoHomeBanner3;
