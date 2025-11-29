import { Box, Grid, Text, VStack, HStack, Separator, Flex, TextProps } from '@chakra-ui/react';
import { RadioGroup } from '@chakra-ui/react';
import React, { useState } from 'react';
import { InputField } from '../reusable/InputField';
import BkashModal from '../reusable/BkashModal';
import { locationData } from '@/lib/constant/fakeApi';
import DeliveryArea from './DeliveryArea';

const BillingForm = ({ form, setForm }: any) => {
	const districtObj = locationData.divisions.find(d => d.name.toString() === form.division);

	return (
		<VStack
			gap={8}
			align='stretch'>
			{/* Contact Section */}
			<Box>
				<Text {...labelCss}>Address & Contact</Text>
				{/* Address Form */}
				<VStack
					gap={4}
					align='stretch'>
					<Grid
						templateColumns={{ base: '1fr', md: '1fr 1fr' }}
						gap={4}>
						<InputField
							label='Full Name (Required)'
							placeholder='Full name'
							value={form.fullName}
							onChange={val => setForm((prev: any) => ({ ...prev, fullName: val }))}
						/>

						<InputField
							label='Email (optional)'
							placeholder='Email'
							isRequired
							value={form.email}
							onChange={val => setForm((prev: any) => ({ ...prev, email: val }))}
						/>
					</Grid>

					{/* Phone and Postal Code side by side */}
					<Grid
						templateColumns={{ base: '1fr', md: '1fr 1fr' }}
						gap={4}>
						<InputField
							label='Phone number *'
							placeholder='Phone number'
							isRequired
							value={form.phone}
							onChange={(val: string) => {
								// Allow only digits and limit to 11 characters
								if (/^\d{0,11}$/.test(val)) {
									setForm((prev: any) => ({ ...prev, phone: val }));
								}
							}}
						/>

						<InputField
							label='Postal Code'
							placeholder='Postal code'
							value={form.postalCode}
							onChange={val => setForm((prev: any) => ({ ...prev, postalCode: val }))}
						/>
					</Grid>

					{/* Address field as textarea */}
					<InputField
						label='Full Address'
						placeholder='Address'
						isRequired
						type='textarea'
						value={form.address}
						onChange={val => setForm((prev: any) => ({ ...prev, address: val }))}
					/>

					{/* <DeliveryArea
						value={form?.deliveryMethod}
						setValue={(val: any) =>
							setForm((prev: any) => ({
								...prev,
								deliveryMethod: val,
							}))
						}
					/> */}

					{/* Division & District */}
					<Grid
						templateColumns={{ base: '1fr', md: '1fr 1fr' }}
						gap={4}>
						<InputField
							label='Division'
							placeholder='Choose Division'
							type='select'
							value={form.division}
							onChange={val =>
								setForm((prev: any) => ({
									...prev,
									division: val,
									district: '',
								}))
							}
							options={locationData.divisions.map(d => ({
								value: d.id,
								label: d.name,
								viewLabel: d.label,
							}))}
							isRequired
						/>

						<InputField
							label='District'
							placeholder='Choose District'
							type='select'
							value={form.district}
							onChange={(val: any) => {
								const selectedDistrict = districtObj?.districts.find((d: any) => d.name === val);

								setForm((prev: any) => ({
									...prev,
									district: selectedDistrict?.name,
									deliveryCost: selectedDistrict?.deliveryCost,
								}));
							}}
							disabled={!form.division}>
							{districtObj?.districts.map((div: any) => (
								<option
									key={div.id}
									value={div.name}>
									{div.label}
								</option>
							))}
						</InputField>
					</Grid>

					{/* Order Note textarea */}
					<InputField
						label='Order Note (optional)'
						placeholder='Special instructions for your order'
						type='textarea'
						value={form.orderNote}
						onChange={val => setForm((prev: any) => ({ ...prev, orderNote: val }))}
					/>
				</VStack>
				{/* <VStack
					gap={4}
					align='stretch'>
					<InputField
						label='Email or mobile phone number'
						placeholder='Email or phone number'
						type='email'
						value={form.contact}
						onChange={val => setForm((prev: any) => ({ ...prev, contact: val }))}
					/>
				</VStack> */}
			</Box>

			<Separator />
			{/* Delivery Section */}
			<Box>
				<Separator />
			</Box>
		</VStack>
	);
};

const labelCss: TextProps = {
	fontSize: 'lg',
	fontWeight: '600',
	mb: 4,
	color: 'gray.900',
};

const payWithButtons: any = {
	w: 'full',
	border: '1px solid #00000033',
	_hover: { borderColor: '#000000' },
	transition: { borderColor: '0.1s' },
	p: 3,
	bg: 'white',
	cursor: 'pointer',
};

export default BillingForm;
