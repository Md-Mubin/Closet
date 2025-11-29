import { VInput, VSelect, VTextarea } from '@/components/library';
import React from 'react';
import InputWrapper from './InputWrapper';
import { Flex } from '@chakra-ui/react';

const FormContainer = ({
	formData,
	handleChange,
	cityData,
	zoneData,
	areaData,
}: any) => {
	return (
		<>
			<InputWrapper>
				<VInput
					name='merchant_order_id'
					label='Merchant Order Id'
					value={formData?.merchant_order_id}
					onChange={handleChange}
					// isRequired
				/>
				<VInput
					name='recipient_name'
					label='Recipient Name'
					value={formData?.recipient_name}
					onChange={handleChange}
					isRequired
				/>
			</InputWrapper>
			<InputWrapper>
				<VInput
					name='recipient_phone'
					label='Recipient Phone'
					value={formData?.recipient_phone}
					onChange={handleChange}
					isRequired
				/>
				<VInput
					name='recipient_address'
					label='Recipient Address'
					value={formData?.recipient_address}
					onChange={handleChange}
					isRequired
				/>
			</InputWrapper>
			<InputWrapper>
				<VSelect
					label='Select City'
					value={formData?.recipient_city}
					name='recipient_city'
					onChange={handleChange}
					placeholder='Select City'
					isRequired
				>
					<option value=''>Select City</option>
					{cityData}
				</VSelect>
				{/* {formData?.recipient_city && ( */}
				<VSelect
					label='Select Zone'
					value={formData?.recipient_zone}
					name='recipient_zone'
					onChange={handleChange}
					placeholder='Select Zone'
					isRequired
				>
					<option value=''>Select Zone</option>
					{zoneData}
				</VSelect>
				{/* )} */}
			</InputWrapper>

			<InputWrapper my='16px'>
				{/* This field is provided by merchant and not changeable. Parcel receivers area_id */}
				{/* {formData?.recipient_zone && ( */}
				<VSelect
					label='Select Area'
					value={formData?.recipient_area}
					name='recipient_area'
					onChange={handleChange}
					placeholder='Select Area'
					// isRequired
				>
					<option value=''>Select Area</option>
					{areaData}
				</VSelect>
				{/* )} */}
				{/* delivery type - selectbox 12, 48 */}
				{/* 48 for Normal Delivery, 12 for On Demand Delivery*/}
				<VSelect
					label='Delivery Type'
					value={formData?.delivery_type}
					name='delivery_type'
					onChange={handleChange}
					placeholder='Delivery Type'
					isRequired
				>
					<option value=''>Select Delivery Type</option>
					<option value='48'>Normal Delivery</option>
					{/* <option value='12'>On Demand Delivery</option> */}
				</VSelect>
			</InputWrapper>
			<InputWrapper>
				{/* item type - 1 for Document, 2 for Parcel */}
				<VSelect
					label='Item Type'
					value={formData?.item_type}
					name='item_type'
					onChange={handleChange}
					placeholder='Item Type'
					isRequired
				>
					<option value=''>Select Item Type</option>
					{/* <option value='1'>Document</option> */}
					<option value='2'>Parcel</option>
				</VSelect>
				<VInput
					name='item_quantity'
					label='Item Quantity'
					value={formData?.item_quantity}
					onChange={handleChange}
					type='number'
					isRequired
				/>
			</InputWrapper>

			<InputWrapper>
				<VInput
					name='item_weight'
					label='Item Weight'
					placeholder='0.5 KG to Max 10 kg.'
					value={formData?.item_weight}
					onChange={handleChange}
					type='number'
					isRequired
				/>
				<VInput
					name='amount_to_collect'
					label='Amount to Collect'
					value={formData?.amount_to_collect}
					onChange={handleChange}
					type='number'
					isRequired
				/>
			</InputWrapper>
			<Flex mt={4}>
				<VTextarea
					name='item_description'
					label='Item Description'
					value={formData?.item_description}
					onChange={handleChange}
				/>
			</Flex>
		</>
	);
};

export default FormContainer;
