import { Grid, Text } from '@chakra-ui/react';
import React, { FC } from 'react';
import footerData from './footerData';
import Link from 'next/link';
import { generateTextModel, HoverContentContainer } from '@/components/library';
import { useAppSelector } from '@/hooks';

type MangoFooterProps = {
	content: any;
	basic: any;
	path: any;
	data: any;
	dataModel: any;
};

const footerTitleModel = [
	{
		startOfSection: true,
		sectionTitle: 'Footer Item Link',
		name: 'footer.link',
		label: 'Enter Link',
		type: 'text',
	},
];

const MangoFooter: FC<MangoFooterProps> = ({
	dataModel,
	content,
	path,
	data,
	basic,
}) => {
	const { display } = useAppSelector(state => state.builder);
	return (
		<HoverContentContainer
			title='Footer Section'
			data={content}
			bg={data?.basic?.bgColor}
			dataModel={dataModel}
			path={path}
			section={true}
		>
			<Grid
				templateColumns={{
					base: '1fr',
					md: display === 'sm' ? '1fr' : '1fr 1fr 1fr 1fr',
				}}
				bg={content?.footer?.bg}
				gap={content?.footer?.gap}
				py={{
					base: content?.footer?.py?.base,
					md:
						display === 'sm'
							? content?.footer?.py?.base
							: content?.footer?.py?.md,
				}}
				px={{
					base: content?.footer?.px?.base,
					md:
						display === 'sm'
							? content?.footer?.px?.base
							: content?.footer?.px?.md,
				}}
			>
				{footerData?.map((item: any, index: number) => (
					<HoverContentContainer
						component={true}
						type={'content'}
						path={path}
						title='Title'
						data={content}
						dataModel={footerTitleModel}
						key={index}
					>
						<Link href={content?.footer?.link || '/'}>
							<Text
								{...content?.footer?.titleCss}
								fontSize={{
									base: content?.footer?.titleCss?.fontSize?.base,
									md:
										display === 'sm'
											? content?.footer?.titleCss?.fontSize?.base
											: content?.footer?.titleCss?.fontSize?.md,
								}}
							>
								{item.title.toUpperCase()}
							</Text>
						</Link>
					</HoverContentContainer>
				))}
			</Grid>
		</HoverContentContainer>
	);
};

export default MangoFooter;
