import { Flex, Text } from '@chakra-ui/react';
import React, { FC } from 'react';
import bottomFooterData from './bottomFooterData';
import { generateTextModel, HoverContentContainer } from '@/components/library';
import Link from 'next/link';
import { useAppSelector } from '@/hooks';

type MangoBottomFooterProps = {
	content: any;
	basic: any;
	path: any;
	data: any;
	dataModel: any;
};

const footerTitleModel = [
	{
		startOfSection: true,
		sectionTitle: 'Item Link',
		name: 'bottomFooter.link',
		label: 'Enter Link',
		type: 'text',
	},
];
const footerSubTitleModel = [
	{
		startOfSection: true,
		sectionTitle: 'Sub Title',
		name: 'bottomFooter.subTitle',
		label: 'Enter Subtitle',
		type: 'text',
	},
	...generateTextModel('bottomFooter.subTitleCss', 'Sub Title Style'),
];

const MangoBottomFooter: FC<MangoBottomFooterProps> = ({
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
			<Flex
				flexDirection={{
					base: 'column',
					md: display === 'sm' ? 'column' : 'row',
				}}
				justifyContent={{
					base: 'flex-start',
					md: display === 'sm' ? 'flex-start' : 'center',
				}}
				bg={content?.bottomFooter?.bg}
				py={{
					base: content?.bottomFooter?.py?.base,
					md:
						display === 'sm'
							? content?.bottomFooter?.py?.base
							: content?.bottomFooter?.py?.md,
				}}
				px={{
					base: content?.bottomFooter?.px?.base,
					md:
						display === 'sm'
							? content?.bottomFooter?.px?.base
							: content?.bottomFooter?.px?.md,
				}}
				gap={6}
			>
				{/* <Flex
					gap={4}
					flexDirection={{
						base: 'column',
						md: display === 'sm' ? 'column' : 'row',
					}}
				>
					{bottomFooterData?.map((item: any, index: number) => (
						<Flex key={index}>
							<HoverContentContainer
								component={true}
								type={'content'}
								path={path}
								title='Title'
								data={content}
								dataModel={footerTitleModel}
							>
								<Link href={content?.bottomFooter?.link || '/'}>
									<Text
										{...content?.bottomFooter?.titleCss}
										fontSize={{
											base: content?.bottomFooter?.titleCss?.fontSize?.base,
											md: content?.bottomFooter?.titleCss?.fontSize?.md,
										}}
									>
										{item.title.toUpperCase()}
									</Text>
								</Link>
							</HoverContentContainer>
						</Flex>
					))}
				</Flex> */}
				<Flex>
					<HoverContentContainer
						component={true}
						type={'content'}
						path={path}
						title='Copyright'
						data={content}
						dataModel={footerSubTitleModel}
					>
						<Text
							{...content?.bottomFooter?.subTitleCss}
							fontSize={{
								base: content?.bottomFooter?.subTitleCss?.fontSize?.base,
								md:
									display === 'sm'
										? content?.bottomFooter?.subTitleCss?.fontSize?.base
										: content?.bottomFooter?.subTitleCss?.fontSize?.md,
							}}
						>
							{content?.bottomFooter?.subTitle || 'Footer Sub Title'}
						</Text>
					</HoverContentContainer>
				</Flex>
			</Flex>
		</HoverContentContainer>
	);
};

export default MangoBottomFooter;
