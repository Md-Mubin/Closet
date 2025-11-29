import React, { FC } from 'react';
import { Box, Flex, Image, Text } from '@chakra-ui/react';
import { generateTextModel, HoverContentContainer } from '@/components/library';
import Link from 'next/link';
import { useAppSelector } from '@/hooks';
import { placeholderImage } from '@/components/library/config/lib/constants/constants';

type MangoHeroProps = {
	content: any;
	basic: any;
	path: any;
	data: any;
	dataModel: any;
};

const titleModel = [
	{
		startOfSection: true,
		sectionTitle: 'Hero Title Content',
		name: 'hero.title',
		label: 'Enter Title',
		type: 'text',
	},
	...generateTextModel('hero.titleCss', 'Hero Title Style'),
];
const subTitleModel = [
	{
		startOfSection: true,
		sectionTitle: 'Hero Sub-Title Content',
		name: 'hero.subTitle',
		label: 'Enter Sub Title',
		type: 'text',
	},
	{
		sectionTitle: 'Sub-Title Button Link',
		name: 'hero.heroSubTitleLink',
		label: 'Enter Link',
		type: 'text',
	},
	...generateTextModel('hero.subTitleCss', 'Hero Sub-Title Style'),
];

const MangoHero: FC<MangoHeroProps> = ({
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
				display={{ base: 'none', md: display === 'sm' ? 'none' : 'flex' }}
				justifyContent='center'
				position='relative'
				width={{
					base: content?.hero?.heroImageCss?.width?.base,
					md:
						display === 'sm'
							? content?.hero?.heroImageCss?.width?.base
							: content?.hero?.heroImageCss?.width?.md,
				}}
				height={{
					base: content?.hero?.heroImageCss?.height?.base,
					md:
						display === 'sm'
							? content?.hero?.heroImageCss?.height?.base
							: content?.hero?.heroImageCss?.height?.md,
				}}
			>
				<Image
					width='100%'
					height='auto'
					alt=''
					objectFit='cover'
					src={
						content?.hero?.heroImage
							? content?.hero?.heroImage
							: placeholderImage
					}
					{...content?.hero?.heroImageCss}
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
							{...content?.hero?.titleCss}
							fontSize={{
								base: `${content?.hero?.titleCss?.fontSize?.base}px`,
								md:
									display === 'sm'
										? `${content?.hero?.titleCss?.fontSize?.base}px`
										: `${content?.hero?.titleCss?.fontSize?.md}px`,
							}}
						>
							{content?.hero?.title}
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
						<Link href={content?.hero?.heroSubTitleLink || '/'}>
							<Text
								{...content?.hero?.subTitleCss}
								fontSize={{
									base: `${content?.hero?.subTitleCss?.fontSize?.base}px`,
									md:
										display === 'sm'
											? `${content?.hero?.subTitleCss?.fontSize?.base}px`
											: `${content?.hero?.subTitleCss?.fontSize?.md}px`,
								}}
							>
								{content?.hero?.subTitle}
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
					base: content?.hero?.heroImageMobileCss?.width?.base,
					md:
						display === 'sm'
							? content?.hero?.heroImageMobileCss?.width?.base
							: content?.hero?.heroImageMobileCss?.width?.md,
				}}
				height={{
					base: content?.hero?.heroImageMobileCss?.height?.base,
					md:
						display === 'sm'
							? content?.hero?.heroImageMobileCss?.height?.base
							: content?.hero?.heroImageMobileCss?.height?.md,
				}}
			>
				<Image
					width='100%'
					height='auto'
					alt=''
					objectFit='cover'
					src={content?.hero?.heroImageMobile ? content?.hero?.heroImageMobile : placeholderImage}
					{...content?.hero?.heroImageMobileCss}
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
							{...content?.hero?.titleCss}
							fontSize={{
								base: `${content?.hero?.titleCss?.fontSize?.base}px`,
								md:
									display === 'sm'
										? `${content?.hero?.titleCss?.fontSize?.base}px`
										: `${content?.hero?.titleCss?.fontSize?.md}px`,
							}}
						>
							{content?.hero?.title}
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
						<Link href={content?.hero?.heroSubTitleLink || '/'}>
							<Text
								{...content?.hero?.subTitleCss}
								fontSize={{
									base: `${content?.hero?.subTitleCss?.fontSize?.base}px`,
									md:
										display === 'sm'
											? `${content?.hero?.subTitleCss?.fontSize?.base}px`
											: `${content?.hero?.subTitleCss?.fontSize?.md}px`,
								}}
							>
								{content?.hero?.subTitle}
							</Text>
						</Link>
					</HoverContentContainer>
				</Flex>
			</Box>
		</HoverContentContainer>
	);
};

export default MangoHero;
