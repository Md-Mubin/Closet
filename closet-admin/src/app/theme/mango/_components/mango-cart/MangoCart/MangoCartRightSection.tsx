import { generateButtonModel, generateTextModel, HoverContentContainer } from '@/components/library';
import { Button, Flex, Text } from '@chakra-ui/react';
import React, { FC } from 'react';
import { TiTick } from 'react-icons/ti';

type MangoCartRightSectionProps = {
	content: any;
	basic: any;
	path: any;
	data: any;
	display: any;
};

const buttonModel = [...generateButtonModel('cart.button')];

const subTotalHeaderModel = [
  ...generateTextModel('cart.subtotalHeaderCss', 'Title Style'),
];
const subTotalContentModel = [
  ...generateTextModel('cart.subtotalContentCss', 'Title Style'),
];
const deliveryHeaderModel = [
  ...generateTextModel('cart.deliveryHeaderCss', 'Title Style'),
];
const deliveryContentModel = [
  ...generateTextModel('cart.deliveryContentCss', 'Title Style'),
];
const totalHeaderModel = [
  ...generateTextModel('cart.totalHeaderCss', 'Title Style'),
];
const totalContentModel = [
  ...generateTextModel('cart.totalContentCss', 'Title Style'),
];

const checkoutTitleOneModel = [
  {
    startOfSection: true,
    sectionTitle: 'Title',
    name: 'cart.checkoutTitleOne',
    label: 'Enter Title',
    type: 'text',
  },
  ...generateTextModel('cart.checkoutTitleOneCss', 'Title Style'),
];
const checkoutTitleTwoModel = [
  {
    startOfSection: true,
    sectionTitle: 'Title',
    name: 'cart.checkoutTitleTwo',
    label: 'Enter Title',
    type: 'text',
  },
  ...generateTextModel('cart.checkoutTitleTwoCss', 'Title Style'),
];

const checkoutSectionModel: any = [
	{
		startOfSection: true,
		sectionTitle: 'Checkout Section',
		name: 'cart.checkout.bg',
		label: 'Background Color',
		type: 'color',
	},
	{
		name: 'cart.checkout.px.md',
		label: 'Horizontal Padding (Desktop)',
		type: 'number',
    span: 1
	},
	{
		name: 'cart.checkout.px.base',
		label: 'Horizontal Padding (Mobile)',
		type: 'number',
    span: 1
	},
	{
		name: 'cart.checkout.py.md',
		label: 'Vertical Padding (Desktop)',
		type: 'number',
    span: 1
	},
	{
		name: 'cart.checkout.py.base',
		label: 'Vertical Padding (Mobile)',
		type: 'number',
    span: 1
	},
];

const MangoCartRightSection: FC<MangoCartRightSectionProps> = ({
	content,
	path,
	data,
	basic,
  display
}) => {
	return (
		<HoverContentContainer
			title='Product Section'
			data={content}
			bg={data?.basic?.bgColor}
			dataModel={checkoutSectionModel}
			path={path}
			section={true}
		>
			<Flex
				position='sticky'
				top='0'
				maxHeight='50vh'
				overflow='hidden'
				direction={'column'}
				gap={8}
				px={{
					base: `${content?.cart?.checkout?.px?.base}px`,
					md:
						display === 'sm'
							? `${content?.cart?.checkout?.px?.base}px`
							: `${content?.cart?.checkout?.px?.md}px`,
				}}
				py={{
					base: `${content?.cart?.checkout?.py?.base}px`,
					md:
						display === 'sm'
							? `${content?.cart?.checkout?.py?.base}px`
							: `${content?.cart?.checkout?.py?.md}px`,
				}}
				bg={content?.cart?.checkout?.bg}
			>
				<Flex direction={'column'} gap={2}>
					<Flex justifyContent={'space-between'}>
						<Flex>
							<HoverContentContainer
								component={true}
								type={'content'}
								path={path}
								title='Title'
								data={content}
								dataModel={subTotalHeaderModel}
							>
								<Text
									{...content?.cart?.subtotalHeaderCss}
									fontSize={{
										base: `${content?.cart?.subtotalHeaderCss?.fontSize?.base}px`,
										md:
											display === 'sm'
												? `${content?.cart?.subtotalHeaderCss?.fontSize?.base}px`
												: `${content?.cart?.subtotalHeaderCss?.fontSize?.md}px`,
									}}
								>
									Subtotal
								</Text>
							</HoverContentContainer>
						</Flex>
						<Flex>
							<HoverContentContainer
								component={true}
								type={'content'}
								path={path}
								title='Title'
								data={content}
								dataModel={subTotalContentModel}
							>
								<Text
									{...content?.cart?.subtotalContentCss}
									fontSize={{
										base: `${content?.cart?.subtotalContentCss?.fontSize?.base}px`,
										md:
											display === 'sm'
												? `${content?.cart?.subtotalContentCss?.fontSize?.base}px`
												: `${content?.cart?.subtotalContentCss?.fontSize?.md}px`,
									}}
								>
									BDT 500
								</Text>
							</HoverContentContainer>
						</Flex>
					</Flex>
					<Flex justifyContent={'space-between'}>
						<Flex>
							<HoverContentContainer
								component={true}
								type={'content'}
								path={path}
								title='Title'
								data={content}
								dataModel={deliveryHeaderModel}
							>
								<Text
									{...content?.cart?.deliveryHeaderCss}
									fontSize={{
										base: `${content?.cart?.deliveryHeaderCss?.fontSize?.base}px`,
										md:
											display === 'sm'
												? `${content?.cart?.deliveryHeaderCss?.fontSize?.base}px`
												: `${content?.cart?.deliveryHeaderCss?.fontSize?.md}px`,
									}}
								>
									Delivery
								</Text>
							</HoverContentContainer>
						</Flex>
						<Flex>
							<HoverContentContainer
								component={true}
								type={'content'}
								path={path}
								title='Title'
								data={content}
								dataModel={deliveryContentModel}
							>
								<Text
									{...content?.cart?.deliveryContentCss}
									fontSize={{
										base: `${content?.cart?.deliveryContentCss?.fontSize?.base}px`,
										md:
											display === 'sm'
												? `${content?.cart?.deliveryContentCss?.fontSize?.base}px`
												: `${content?.cart?.deliveryContentCss?.fontSize?.md}px`,
									}}
								>
									BDT 60
								</Text>
							</HoverContentContainer>
						</Flex>
					</Flex>
					<Flex justifyContent={'space-between'}>
						<Flex>
							<HoverContentContainer
								component={true}
								type={'content'}
								path={path}
								title='Title'
								data={content}
								dataModel={totalHeaderModel}
							>
								<Text
									{...content?.cart?.totalHeaderCss}
									fontSize={{
										base: `${content?.cart?.totalHeaderCss?.fontSize?.base}px`,
										md:
											display === 'sm'
												? `${content?.cart?.totalHeaderCss?.fontSize?.base}px`
												: `${content?.cart?.totalHeaderCss?.fontSize?.md}px`,
									}}
								>
									TOTAL
								</Text>
							</HoverContentContainer>
						</Flex>
						<Flex>
							<HoverContentContainer
								component={true}
								type={'content'}
								path={path}
								title='Title'
								data={content}
								dataModel={totalContentModel}
							>
								<Text
									{...content?.cart?.totalContentCss}
									fontSize={{
										base: `${content?.cart?.totalContentCss?.fontSize?.base}px`,
										md:
											display === 'sm'
												? `${content?.cart?.totalContentCss?.fontSize?.base}px`
												: `${content?.cart?.totalContentCss?.fontSize?.md}px`,
									}}
								>
									BDT 560
								</Text>
							</HoverContentContainer>
						</Flex>
					</Flex>
				</Flex>

				<HoverContentContainer
					component={true}
					type={'content'}
					path={path}
					title='Title'
					data={content}
					dataModel={buttonModel}
				>
					<Button {...content?.cart?.button}>
						{content?.cart?.button?.children}
					</Button>
				</HoverContentContainer>

				<Flex direction={'column'} gap={2}>
					<Flex gap={2} alignItems={'center'}>
						<TiTick />
						<Flex>
							<HoverContentContainer
								component={true}
								type={'content'}
								path={path}
								title='Title'
								data={content}
								dataModel={checkoutTitleOneModel}
							>
								<Text
									{...content?.cart?.checkoutTitleOneCss}
									fontSize={{
										base: `${content?.cart?.checkoutTitleOneCss?.fontSize?.base}px`,
										md:
											display === 'sm'
												? `${content?.cart?.checkoutTitleOneCss?.fontSize?.base}px`
												: `${content?.cart?.checkoutTitleOneCss?.fontSize?.md}px`,
									}}
								>
									{content?.cart?.checkoutTitleOne}
								</Text>
							</HoverContentContainer>
						</Flex>
					</Flex>
					<Flex gap={2} alignItems={'center'}>
						<TiTick />
						<Flex>
							<HoverContentContainer
								component={true}
								type={'content'}
								path={path}
								title='Title'
								data={content}
								dataModel={checkoutTitleTwoModel}
							>
								<Text
									{...content?.cart?.checkoutTitleTwoCss}
									fontSize={{
										base: `${content?.cart?.checkoutTitleTwoCss?.fontSize?.base}px`,
										md:
											display === 'sm'
												? `${content?.cart?.checkoutTitleTwoCss?.fontSize?.base}px`
												: `${content?.cart?.checkoutTitleTwoCss?.fontSize?.md}px`,
									}}
								>
									{content?.cart?.checkoutTitleTwo}
								</Text>
							</HoverContentContainer>
						</Flex>
					</Flex>
				</Flex>
			</Flex>
		</HoverContentContainer>
	);
};

export default MangoCartRightSection;