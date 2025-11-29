import React, { FC } from 'react';
import { Box, Flex, Image, Text } from '@chakra-ui/react';
import { generateTextModel, HoverContentContainer } from '@/components/library';
import Link from 'next/link';
import { useAppSelector } from '@/hooks';
import { placeholderImage } from '@/components/library/config/lib/constants/constants';

type MangoGridBanner1Props = {
	content: any;
	basic: any;
	path: any;
	data: any;
	dataModel: any;
};

const titleModel = [
	{
		startOfSection: true,
		sectionTitle: 'Category Title Content',
		name: 'cat.cat1.title',
		label: 'Enter Title',
		type: 'text',
	},
	...generateTextModel('cat.cat1.titleCss', 'Category Title Style'),
];
const subTitleModel = [
	{
		startOfSection: true,
		sectionTitle: 'Category Sub-Title Content',
		name: 'cat.cat1.subTitle',
		label: 'Enter Sub Title',
		type: 'text',
	},
	{
		sectionTitle: 'Category Button Link',
		name: 'cat.cat1.subtitleLink',
		label: 'Enter Link',
		type: 'text',
	},
	...generateTextModel('cat.cat1.subTitleCss', 'Category Sub-Title Style'),
];

const MangoGridBanner1: FC<MangoGridBanner1Props> = ({
	dataModel,
	content,
	path,
	data,
	basic,
}) => {
	const { display } = useAppSelector(state => state.builder);
	return (
		<HoverContentContainer
			title='Hero Section'
			data={content}
			bg={data?.basic?.bgColor}
			dataModel={dataModel}
			path={path}
			section={true}
		>
			{/* For Desktop */}
			<Box
				width={{
					base: content?.cat?.cat1?.imageCss?.width?.base,
					md:
						display === 'sm'
							? content?.cat?.cat1?.imageCss?.width?.base
							: content?.cat?.cat1?.imageCss?.width?.md,
				}}
				height={{
					base: content?.cat?.cat1?.imageCss?.height?.base,
					md:
						display === 'sm'
							? content?.cat?.cat1?.imageCss?.height?.base
							: content?.cat?.cat1?.imageCss?.height?.md,
				}}
				display={{ base: 'none', md: display === 'sm' ? 'none' : 'flex' }}
				justifyContent='center'
				position='relative'
			>
				<Image
					width='full'
					height='full'
					alt=''
					objectFit='cover'
					src={content?.cat?.cat1?.image ? content?.cat?.cat1?.image : placeholderImage}
					{...content?.cat?.cat1?.imageCss}
				/>

				{/* Text Overlay Container */}
				<Flex
					direction={'row'}
					justifyContent={'space-between'}
					gap={2}
					position='absolute'
					top='97%'
					left='50%'
					transform='translate(-50%, -50%)'
					textAlign='center'
					color='white'
					zIndex={1}
					w='full'
					px={{ base: '8px', md: '16px' }}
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
							{...content?.cat?.cat1?.titleCss}
							fontSize={{
								base: `${content?.cat?.cat1?.titleCss?.fontSize?.base}px`,
								md:
									display === 'sm'
										? `${content?.cat?.cat1?.titleCss?.fontSize?.base}px`
										: `${content?.cat?.cat1?.titleCss?.fontSize?.md}px`,
							}}
						>
							{content?.cat?.cat1?.title}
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
						<Link href={content?.cat?.cat1?.subtitleLink || '/'}>
							<Text
								{...content?.cat?.cat1?.subTitleCss}
								fontSize={{
									base: `${content?.cat?.cat1?.subTitleCss?.fontSize?.base}px`,
									md:
										display === 'sm'
											? `${content?.cat?.cat1?.subTitleCss?.fontSize?.base}px`
											: `${content?.cat?.cat1?.subTitleCss?.fontSize?.md}px`,
								}}
							>
								{content?.cat?.cat1?.subTitle}
							</Text>
						</Link>
					</HoverContentContainer>
				</Flex>
			</Box>

			{/* For Mobile */}
			<Box
				width={{
					base: content?.cat?.cat1?.imageMobileCss?.width?.base,
					md:
						display === 'sm'
							? content?.cat?.cat1?.imageMobileCss?.width?.base
							: content?.cat?.cat1?.imageMobileCss?.width?.md,
				}}
				height={{
					base: content?.cat?.cat1?.imageMobileCss?.height?.base,
					md:
						display === 'sm'
							? content?.cat?.cat1?.imageMobileCss?.height?.base
							: content?.cat?.cat1?.imageMobileCss?.height?.md,
				}}
				display={{ base: 'flex', md: display === 'sm' ? 'flex' : 'none' }}
				justifyContent='center'
				position='relative'
			>
				<Image
					width='full'
					height='auto'
					alt=''
					objectFit='cover'
					src={content?.cat?.cat1?.imageMobile ? content?.cat?.cat1?.imageMobile : placeholderImage}
					{...content?.cat?.cat1?.imageMobileCss}
				/>

				{/* Text Overlay Container */}
				<Flex
					direction={'row'}
					justifyContent={'space-between'}
					gap={2}
					position='absolute'
					top='97%'
					left='50%'
					transform='translate(-50%, -50%)'
					textAlign='center'
					color='white'
					zIndex={1}
					w='full'
					px={{ base: '8px', md: '16px' }}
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
							{...content?.cat?.cat1?.titleCss}
							fontSize={{
								base: `${content?.cat?.cat1?.titleCss?.fontSize?.base}px`,
								md:
									display === 'sm'
										? `${content?.cat?.cat1?.titleCss?.fontSize?.base}px`
										: `${content?.cat?.cat1?.titleCss?.fontSize?.md}px`,
							}}
						>
							{content?.cat?.cat1?.title}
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
						<Link href={content?.cat?.cat1?.subtitleLink || '/'}>
							<Text
								{...content?.cat?.cat1?.subTitleCss}
								fontSize={{
									base: `${content?.cat?.cat1?.subTitleCss?.fontSize?.base}px`,
									md:
										display === 'sm'
											? `${content?.cat?.cat1?.subTitleCss?.fontSize?.base}px`
											: `${content?.cat?.cat1?.subTitleCss?.fontSize?.md}px`,
								}}
							>
								{content?.cat?.cat1?.subTitle}
							</Text>
						</Link>
					</HoverContentContainer>
				</Flex>
			</Box>
		</HoverContentContainer>
	);
};

export default MangoGridBanner1;
