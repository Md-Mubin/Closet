'use client';
import { Layout, useCustomToast, VInput, VSelect } from '@/components/library';
import {
	useGetAreasByZoneIdQuery,
	useGetCitiesQuery,
	useGetZonesByCityIdQuery,
	useSendDeliveryInfoMutation,
} from '@/components/library/store/services/deliveryApi';
import { Button, Flex, Heading } from '@chakra-ui/react';
import React, { useState } from 'react';
import { FormContainer, InputWrapper } from './_components';
//
const PathaoDelivery = () => {
	const [formData, setFormData] = useState<any>({
		merchant_order_id: '',
		recipient_name: '',
		recipient_phone: '',
		recipient_address: '',
		recipient_city: '',
		recipient_zone: '',
		recipient_area: '',
		delivery_type: '',
		item_type: '',
		item_quantity: '',
		item_weight: '',
		amount_to_collect: '',
		item_description: '',
	});

	const { data: cities } = useGetCitiesQuery();
	const { data: zones } = useGetZonesByCityIdQuery(formData?.recipient_city, {
		skip: !formData?.recipient_city,
	});
	const { data: areas } = useGetAreasByZoneIdQuery(formData?.recipient_zone, {
		skip: !formData?.recipient_zone,
	});

	// Delivery Info Mutation
	const [sendDeliveryInfo, result] = useSendDeliveryInfoMutation();
	// console.log('city data', cities);

	// const handleChange = (e: any) => {
	// 	setFormData({ ...formData, [e.target.name]: e.target.value });
	// };
	const handleChange = (
		e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
	) => {
		const { name, value } = e.target;

		// Convert to number if the field requires it
		const numericFields = ['item_quantity', 'item_weight', 'amount_to_collect'];
		const parsedValue = numericFields.includes(name) ? Number(value) : value;

		setFormData((prev: any) => ({
			...prev,
			[name]: parsedValue,
		}));
	};
	const handleSubmit = async (e: any) => {
		e.preventDefault();

		try {
			await sendDeliveryInfo({ ...formData }).unwrap();
		} catch (error) {
			console.error('Failed to Send Delivery Info:', error);
		}
	};

	const cityData = cities?.data?.map((city: any) => (
		<option key={city?.city_id} value={city?.city_id}>
			{city?.city_name}
		</option>
	));

	const zoneData = zones?.data?.map((zone: any) => (
		<option key={zone?.zone_id} value={zone?.zone_id}>
			{zone?.zone_name}
		</option>
	));
	const areaData = areas?.data?.map((area: any) => (
		<option key={area?.area_id} value={area?.area_id}>
			{area?.area_name}
		</option>
	));

	useCustomToast({ ...result, successText: 'Delivery placed' });

	return (
		<>
			<Layout title='Pathao Delivery' path='pathao-deliveries'>
				<Heading as='h2' mt='16px'>
					Fill Delivery Info
				</Heading>
				<form onSubmit={handleSubmit}>
					<FormContainer
						formData={formData}
						handleChange={handleChange}
						cityData={cityData}
						zoneData={zoneData}
						areaData={areaData}
					/>
					<DeliveryButton />
				</form>
			</Layout>
		</>
	);
};

export default PathaoDelivery;

const DeliveryButton = () => {
	return (
		<Flex justifyContent={'flex-end'} mt={8}>
			<Button type='submit' mr={2} size='sm' w='100px'>
				Submit
			</Button>
		</Flex>
	);
};
