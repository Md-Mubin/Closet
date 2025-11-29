import {
	generateButtonModel,
	generateTextModel,
	HoverContentContainer,
} from '@/components/library';
import { placeholderImage } from '@/components/library/config/lib/constants/constants';
import { useAppSelector } from '@/hooks';
import { Box, Button, Flex, Grid, Image, Text } from '@chakra-ui/react';
import Link from 'next/link';
import React, { FC } from 'react';

type MangoAboutProps = {
	content: any;
	basic: any;
	path: any;
	data: any;
	dataModel: any;
};

const titleModel = [
	{
		startOfSection: true,
		sectionTitle: 'About Title Content',
		name: 'about.title',
		label: 'Enter Title',
		type: 'text',
	},
	...generateTextModel('about.titleCss', 'About Title Style'),
];

const subTitleModel = [
	{
		startOfSection: true,
		sectionTitle: 'About Sub-Title Content',
		name: 'about.subTitle',
		label: 'Enter Sub Title',
		type: 'text',
	},
	...generateTextModel('about.subTitleCss', 'About Sub-Title Style'),
];

const buttonModel = [
	{
		startOfSection: true,
		sectionTitle: 'About Button Details',
		name: 'about.buttonLink',
		label: 'Enter Link',
		type: 'text',
	},
	...generateButtonModel('about.button'),
];

const MangoAbout: FC<MangoAboutProps> = ({
	dataModel,
	content,
	path,
	data,
	basic,
}) => {
	const { display } = useAppSelector(state => state.builder);
	console.log('about', content?.about);
	return (
		<HoverContentContainer
			title='About Section'
			data={content}
			bg={data?.basic?.bgColor}
			dataModel={dataModel}
			path={path}
			section={true}
		>
			<Grid
				templateColumns={{
					base: '1fr',
					md: display === 'sm' ? '1fr' : '1fr 1fr',
				}}
				pb={{
					base: `${content?.about?.pb?.base}px`,
					md:
						display === 'sm'
							? `${content?.about?.pb?.base}px`
							: `${content?.about?.pb?.md}px`,
				}}
				py={{
					base: `${content?.about?.py?.base}px`,
					md:
						display === 'sm'
							? `${content?.about?.py?.base}px`
							: `${content?.about?.py?.md}px`,
				}}
				bg={content?.about?.bg}
			>
				<Flex
					width='100%'
					// height='700px'
					height={{
						base: '400px',
						md: '500px',
						lg: display == 'sm' ? '400px' : '600px',
					}}
					justifyContent={{
						base: 'left',
						lg: display == 'sm' ? 'left' : 'center',
					}}
					px={{
						base: `${content?.about?.px?.base}px`,
						md:
							display === 'sm'
								? `${content?.about?.px?.base}px`
								: `${content?.about?.px?.md}px`,
					}}
					alignItems={'center'}
					bg={content?.about?.bg}
				>
					<Image
						alt=''
						objectFit='cover'
						src={content?.about?.image ? content?.about?.image : placeholderImage}
						width={{
							base: content?.about?.imageCss?.width?.base,
							md:
								display === 'sm'
									? content?.about?.imageCss?.width?.base
									: content?.about?.imageCss?.width?.md,
						}}
						height={{
							base: content?.about?.imageCss?.height?.base,
							md:
								display === 'sm'
									? content?.about?.imageCss?.height?.base
									: content?.about?.imageCss?.height?.md,
						}}
						{...content?.about?.imageCss}
					/>
				</Flex>

				<Flex
					width='100%'
					height={{
						base: '200px',
						// md: '500px',
						md: display == 'sm' ? '200px' : '600px',
					}}
					justifyContent={{
						base: 'left',
						lg: display == 'sm' ? 'left' : 'center',
					}}
					alignItems={{
						base: 'top',
						md: display == 'sm' ? 'top' : 'center',
					}}
					bg={content?.about?.bg}
				>
					<Flex
						direction={'column'}
						gap={6}
						px={{
							base: `${content?.about?.px?.base}px`,
							md:
								display === 'sm'
									? `${content?.about?.px?.base}px`
									: `${content?.about?.px?.md}px`,
						}}
						py={{
							base: `${content?.about?.py?.base}px`,
							md:
								display === 'sm'
									? `${content?.about?.py?.base}px`
									: `${content?.about?.py?.md}px`,
						}}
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
								{...content?.about?.titleCss}
								fontSize={{
									base: `${content?.about?.titleCss?.fontSize?.base}px`,
									md:
										display == 'sm'
											? `${content?.about?.titleCss?.fontSize?.base}px`
											: `${content?.about?.titleCss?.fontSize?.md}px`,
								}}
							>
								{content?.about?.title}
							</Text>
						</HoverContentContainer>
						<HoverContentContainer
							component={true}
							type={'content'}
							path={path}
							title='Title'
							data={content}
							dataModel={subTitleModel}
						>
							<Text
								{...content?.about?.subTitleCss}
								fontSize={{
									base: `${content?.about?.subTitleCss?.fontSize?.base}px`,
									md:
										display == 'sm'
											? `${content?.about?.subTitleCss?.fontSize?.base}px`
											: `${content?.about?.subTitleCss?.fontSize?.md}px`,
								}}
							>
								{content?.about?.subTitle}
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
							<Flex>
								<Link href={content?.about?.buttonLink || '/'}>
									<Button {...content?.about?.button}>
										{content?.about?.button?.children}
									</Button>
								</Link>
							</Flex>
						</HoverContentContainer>
					</Flex>
				</Flex>
			</Grid>
		</HoverContentContainer>
	);
};

export default MangoAbout;
