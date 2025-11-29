'use client';

import { NormalText } from '@/app/theme/_pulse/_components/text';
import { CheckoutTableHeader, CheckoutTableRow, CheckoutTableSummary } from '@/app/theme/_pulse/checkout/_components';
import { GridItem, GridItemProps } from '@chakra-ui/react';
import { FC } from 'react';

type MangoOrderSummaryProps = GridItemProps & {
	basic: any;
	css: any;
	isBtnDisabled?: boolean;
	addressData: any;
};

const cartItemsData = {
	cartItems: [
		{
			id: '6752bf5a68cf70eeb250b3ec',
			image:
				'https://shop.mango.com/assets/rcs/pics/static/T8/fotos/S/87004414_08_D3.jpg?ts=1740053074374&im=SmartCrop,width=480,height=672&imdensity=1',
			name: 'Knitted sweater',
			price: 4500,
			vat: 0,
			qty: 1,
		},
		{
			id: '6752bfe868cf70eeb250b43c',
			image:
				'https://shop.mango.com/assets/rcs/pics/static/T8/fotos/S/87004393_99_D3.jpg?ts=1740053074374&im=SmartCrop,width=480,height=672&imdensity=1',
			name: 'Relaxed-fit cotton over-shirt',
			price: 9000,
			vat: 0,
			qty: 1,
		},
		{
			id: '6752c03068cf70eeb250b46b',
			image:
				'https://shop.mango.com/assets/rcs/pics/static/T8/fotos/S/87074417_BL_D5.jpg?ts=1740053074374&im=SmartCrop,width=480,height=672&imdensity=1',
			name: 'Loose-fit jeans',
			price: 8000,
			vat: 0,
			qty: 1,
		},
	],
	totalItems: 0,
	subTotal: 21500,
	total: 21500,
	tax: 0,
	isLoading: false,
	vat: 0,
	shipping: 0,
	discount: 0,
	user: 'guest',
	address: {},
	isAddressSet: false,
};

const MangoOrderSummary: FC<MangoOrderSummaryProps> = ({
	basic,
	css,
	isBtnDisabled,
	addressData,
	...props
}) => {

	return (
		<GridItem {...props}>
			<NormalText
				basic={basic}
				fontWeight={css?.cardTitleWeight || 600}
				fontSize={{
					base: `${css?.cartTitleSizeBase}px`,
					lg: `${css?.cartTitleSizeBg || 20}px`,
				}}
				color={css?.cardFg}
			>
				Order Summary
			</NormalText>
			<CheckoutTableHeader basic={basic} css={css} />
			{cartItemsData?.cartItems?.map((item: any, i: number) => (
				<CheckoutTableRow
					key={i}
					name={item?.name}
					qty={item?.qty}
					totalPrice={item?.price * item?.qty}
					unitPrice={item?.price}
					image={item?.image}
					basic={basic}
					css={css}
				/>
			))}

			<CheckoutTableSummary
				basic={basic}
				css={css}
				shipping={cartItemsData?.shipping}
				discount={cartItemsData?.discount}
				subTotal={cartItemsData?.subTotal}
				vat={cartItemsData?.vat}
				total={cartItemsData?.total}
				isBtnDisabled={isBtnDisabled}
				addressData={addressData}
			/>
		</GridItem>
	);
};

export default MangoOrderSummary;
