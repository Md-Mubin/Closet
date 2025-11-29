import { generateButtonModel, generateTextModel, HoverContentContainer } from '@/components/library';
import { placeholderImage } from '@/components/library/config/lib/constants/constants';
import { useAppSelector } from '@/hooks';
import { Button, Flex, Grid, Image, Text } from '@chakra-ui/react';
import Link from 'next/link';
import React, { FC } from 'react';

type MangoAboutTwoProps = {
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
		name: 'aboutTwo.title',
		label: 'Enter Title',
		type: 'text',
	},
	...generateTextModel('aboutTwo.titleCss', 'About Title Style'),
];

const subTitleModel = [
	{
		startOfSection: true,
		sectionTitle: 'About Sub-Title Content',
		name: 'aboutTwo.subTitle',
		label: 'Enter Sub Title',
		type: 'text',
	},
	...generateTextModel('aboutTwo.subTitleCss', 'About Sub-Title Style'),
];

const buttonModel = [
	{
		startOfSection: true,
		sectionTitle: 'About Button Details',
		name: 'aboutTwo.buttonLink',
		label: 'Enter Link',
		type: 'text',
	},
	...generateButtonModel('aboutTwo.button'),
];

const MangoAboutTwo: FC<MangoAboutTwoProps> = ({ dataModel, content, path, data, basic }) => {
	const { display } = useAppSelector(state => state.builder);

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
					md: display === 'sm' ? '1fr' : '2fr 1fr',
				}}
				pb={{
					base: `${content?.aboutTwo?.pb?.base}px`,
					md:
						display === 'sm'
							? `${content?.aboutTwo?.pb?.base}px`
							: `${content?.aboutTwo?.pb?.md}px`,
				}}
				py={{
					base: `${content?.aboutTwo?.py?.base}px`,
					md:
						display === 'sm'
							? `${content?.aboutTwo?.py?.base}px`
							: `${content?.aboutTwo?.p?.md}px`,
				}}
				bg={content?.aboutTwo?.bg}
			>
				<Flex
					justifyContent={{
						base: 'left',
						lg: display == 'sm' ? 'left' : 'center',
					}}
					width={{
						base: content?.aboutTwo?.imageCss?.width?.base,
						md:
							display === 'sm'
								? content?.aboutTwo?.imageCss?.width?.base
								: content?.aboutTwo?.imageCss?.width?.md,
					}}
					height={{
						base: content?.aboutTwo?.imageCss?.height?.base,
						md:
							display === 'sm'
								? content?.aboutTwo?.imageCss?.height?.base
								: content?.aboutTwo?.imageCss?.height?.md,
					}}
					alignItems={'center'}
					bg={content?.aboutTwo?.bg}
					{...content?.aboutTwo?.imageCss}
				>
					<Image
						alt=''
						objectFit='cover'
						src={content?.aboutTwo?.image ? content?.aboutTwo?.image : placeholderImage}
						w='full'
						h='auto'
					/>
				</Flex>

				<Flex
					width='100%'
					justifyContent={{
						base: 'left',
						lg: display == 'sm' ? 'left' : 'center',
					}}
					alignItems={{
						base: 'top',
						md: display == 'sm' ? 'top' : 'center',
					}}
					bg={content?.aboutTwo?.bg}
				>
					<Flex
						direction={'column'}
						gap={6}
						px={{
							base: `${content?.aboutTwo?.px?.base}px`,
							md:
								display === 'sm'
									? `${content?.aboutTwo?.px?.base}px`
									: `${content?.aboutTwo?.px?.md}px`,
						}}
						py={{
							base: `${content?.aboutTwo?.py?.base}px`,
							md:
								display === 'sm'
									? `${content?.aboutTwo?.py?.base}px`
									: `${content?.aboutTwo?.py?.md}px`,
						}}
						w='full'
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
								{...content?.aboutTwo?.titleCss}
								fontSize={{
									base: `${content?.aboutTwo?.titleCss?.fontSize?.base}px`,
									md:
										display == 'sm'
											? `${content?.aboutTwo?.titleCss?.fontSize?.base}px`
											: `${content?.aboutTwo?.titleCss?.fontSize?.md}px`,
								}}
							>
								{content?.aboutTwo?.title}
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
								{...content?.aboutTwo?.subTitleCss}
								fontSize={{
									base: `${content?.aboutTwo?.subTitleCss?.fontSize?.base}px`,
									md:
										display == 'sm'
											? `${content?.aboutTwo?.subTitleCss?.fontSize?.base}px`
											: `${content?.aboutTwo?.subTitleCss?.fontSize?.md}px`,
								}}
							>
								{content?.aboutTwo?.subTitle}
							</Text>
						</HoverContentContainer>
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
									<Link href={content?.aboutTwo?.buttonLink || '/'}>
										<Button {...content?.aboutTwo?.button}>
											{content?.aboutTwo?.button?.children}
										</Button>
									</Link>
								</HoverContentContainer>
							</Flex>
						</Flex>
					</Flex>
				</Flex>
			</Grid>
		</HoverContentContainer>
	);
};

export default MangoAboutTwo;