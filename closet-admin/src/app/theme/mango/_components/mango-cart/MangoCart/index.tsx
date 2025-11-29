import {
	HoverContentContainer,
	useGetAllQuery,
} from '@/components/library';
import { useAppSelector } from '@/hooks';
import { Flex, Grid } from '@chakra-ui/react';
import React, { FC } from 'react';
import MangoCartRightSection from './MangoCartRightSection';
import MangoCartProductCardLarge from './MangoCartProductCardLarge';
import MangoCartProductCardSmall from './MangoCartProductCardSmall';

type MangoCartProps = {
	content: any;
	basic: any;
	path: any;
	data: any;
	dataModel: any;
};

const MangoCart: FC<MangoCartProps> = ({
	dataModel,
	content,
	path,
	data,
	basic,
}) => {
	const { display } = useAppSelector(state => state.builder);

	const {
		data: productData,
		isError: productIsError,
		isFetching: productIsFetching,
	} = useGetAllQuery({
		path: 'products',
		filters: { category_in: '67a99d875f2dba9179771b99' },
	});

	return (
		<Flex direction={'column'}>
			<Grid
				templateColumns={{
					base: '1fr',
					md: display === 'sm' ? '1fr' : '2fr 1fr',
				}}
				// h='100vh'
				maxHeight='100vh'
				minHeight={'500px'}
				position='relative'
			>
				<Flex
					overflow='auto'
					position='sticky'
					top='0'
					maxHeight='100vh'
					minHeight={'500px'}
					sx={{
						'&::-webkit-scrollbar': { display: 'none' },
						scrollbarWidth: 'none',
						'-ms-overflow-style': 'none',
					}}
				>
					<HoverContentContainer
						title='Product Section'
						data={content}
						bg={data?.basic?.bgColor}
						dataModel={dataModel}
						path={path}
						section={true}
					>
						<Flex
							display={{
								base: 'none',
								md: display === 'sm' ? 'none' : 'block',
							}}
						>
							<Grid
								templateColumns={'1fr 1fr 1fr 1fr'}
								gap={'1px'}
								bg={content?.cart?.bg}
							>
								{productData?.doc?.map((item: any, index: number) => (
									<Flex key={index}>
										<MangoCartProductCardLarge
											content={data?.content}
											path={path}
											basic={data?.basic}
											data={data}
											dataModel={dataModel}
											item={item}
											display={display}
										/>
									</Flex>
								))}
							</Grid>
						</Flex>

						<Flex
							display={{
								base: 'block',
								md: display === 'sm' ? 'block' : 'none',
							}}
						>
							<Flex direction={'column'} gap={1} bg={content?.cart?.bg}>
								{productData?.doc?.map((item: any, index: number) => (
									<Flex key={index} w='full'>
										<MangoCartProductCardSmall
											content={data?.content}
											path={path}
											basic={data?.basic}
											data={data}
											dataModel={dataModel}
											item={item}
											display={display}
										/>
									</Flex>
								))}
							</Flex>
						</Flex>
					</HoverContentContainer>
				</Flex>

				<MangoCartRightSection
					content={data?.content}
					path={path}
					basic={data?.basic}
					data={data}
					display={display}
				/>
			</Grid>
		</Flex>
	);
};

export default MangoCart;
