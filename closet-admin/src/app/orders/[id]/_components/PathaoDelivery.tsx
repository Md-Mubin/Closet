'use client';
import { FormContainer } from '@/app/pathao-deliveries/_components';
import { useCustomToast } from '@/components/library';
import {
	useFetchLocationFromAddressMutation,
	useGetAreasByZoneIdQuery,
	useGetCitiesQuery,
	useGetZonesByCityIdQuery,
	useSendDeliveryInfoMutation,
} from '@/components/library/store/services/deliveryApi';
import React, { useEffect, useState } from 'react';
import {
	Modal,
	ModalOverlay,
	ModalContent,
	ModalHeader,
	ModalBody,
	ModalCloseButton,
	Button,
	Flex,
	Heading,
	useDisclosure,
} from '@chakra-ui/react';
import { useDebounce } from '@/hooks';
const MODAL_OPACITY = 'rgba(255, 255, 255, 0.6)';
const MODAL_OPACITY_DARK = 'rgba(12, 10, 10, 0.377)';
const MODAL_BG = 'white';
const MODAL_MAX_W = { base: '375px', md: '700px' };
const PathaoDelivery = ({ orderData }: any) => {
	// console.log('order data:', orderData);
	const [formData, setFormData] = useState<any>({
		// store_id: '',
		merchant_order_id: orderData?._id,
		recipient_name: orderData?.customer?.name,
		recipient_phone: orderData?.address?.phone,
		recipient_address: orderData?.address?.street,
		recipient_city: '',
		recipient_zone: '',
		recipient_area: '',
		delivery_type: '48',
		item_type: '2',
		item_quantity: orderData?.totalItems,
		item_weight: '',
		amount_to_collect: Math.round(Number(orderData?.total)),
		item_description: '',
	});

	const [cityZoneArea, setCityZoneArea] = useState<any>({
		city: '',
		zone: '',
		area: '',
	});
	// console.log('form data:', formData);
	// console.log('cityZoneArea:', cityZoneArea);
	const { isOpen, onOpen, onClose } = useDisclosure();
	const [fetchLocationFromAddress, locationMatchResult] = useFetchLocationFromAddressMutation();
	// const { isLoading } = locationMatchResult;
	const { data: cities } = useGetCitiesQuery();
	const { data: zones } = useGetZonesByCityIdQuery(formData?.recipient_city, {
		skip: !formData?.recipient_city,
	});
	const { data: areas } = useGetAreasByZoneIdQuery(formData?.recipient_zone, {
		skip: !formData?.recipient_zone,
	});
	// Delivery Info Mutation
	const [sendDeliveryInfo, result] = useSendDeliveryInfoMutation();

	// debounce
	const debouncedAddress = useDebounce(formData?.recipient_address, 500);
	const handleSubmit = async (e: any) => {
		e.preventDefault();

		try {
			await sendDeliveryInfo({ formData, cityZoneArea }).unwrap();
			onClose();
		} catch (error) {
			console.error('Failed to Send Delivery Info:', error);
		}
	};
	const cityData = cities?.data?.map((city: any) => (
		<option
			key={city?.city_id}
			value={city?.city_id}>
			{city?.city_name}
		</option>
	));
	const zoneData = zones?.data?.map((zone: any) => (
		<option
			key={zone?.zone_id}
			value={zone?.zone_id}>
			{zone?.zone_name}
		</option>
	));
	const areaData = areas?.data?.map((area: any) => (
		<option
			key={area?.area_id}
			value={area?.area_id}>
			{area?.area_name}
		</option>
	));

	const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
		const { name, value } = e.target;
		// Convert to number if the field requires it
		const numericFields = ['item_quantity', 'item_weight', 'amount_to_collect'];
		const parsedValue = numericFields.includes(name) ? Number(value) : value;

		setFormData((prev: any) => ({
			...prev,
			[name]: parsedValue,
		}));
		// Update cityZoneArea with name (not ID)
		if (name === 'recipient_city') {
			const selectedCity = cities?.data?.find((c: any) => c.city_id == value);
			setCityZoneArea((prev: any) => ({
				...prev,
				city: selectedCity?.city_name || '',
				zone: '',
				area: '',
			}));
		}
		if (name === 'recipient_zone') {
			const selectedZone = zones?.data?.find((z: any) => z.zone_id == value);
			console.log('selected zone:', selectedZone);
			setCityZoneArea((prev: any) => ({
				...prev,
				zone: selectedZone?.zone_name || '',
				area: '',
			}));
		}
		if (name === 'recipient_area') {
			const selectedArea = areas?.data?.find((a: any) => a.area_id == value);
			setCityZoneArea((prev: any) => ({
				...prev,
				area: selectedArea?.area_name || '',
			}));
		}
	};

	useCustomToast({ ...result, successText: 'Delivery placed' });
	// Fetch location based on address
	useEffect(() => {
		const fetchLocation = async () => {
			if (debouncedAddress) {
				try {
					const response = await fetchLocationFromAddress({
						recipient_address: debouncedAddress,
					}).unwrap();
					setFormData((prev: any) => ({
						...prev,
						recipient_city: response?.data?.city?.city_id,
						recipient_zone: response?.data?.zone?.zone_id,
						recipient_area: response?.data?.area?.area_id,
					}));
					setCityZoneArea((prev: any) => ({
						...prev,
						city: response?.data?.city?.city_name || '',
						zone: response?.data?.zone?.zone_name || '',
						area: response?.data?.area?.area_name || '',
					}));
				} catch (error) {
					console.error('Failed to fetch location:', error);
				}
			}
		};

		fetchLocation();
	}, [debouncedAddress, fetchLocationFromAddress]);
	return (
		<>
			<Button
				onClick={onOpen}
				size='sm'>
				Pathao Delivery
			</Button>

			<Modal
				isOpen={isOpen}
				onClose={onClose}
				size='lg'>
				<ModalOverlay
					bg={MODAL_OPACITY}
					_dark={{ bg: isOpen ? MODAL_OPACITY_DARK : MODAL_OPACITY }}
				/>
				<ModalContent
					maxW={MODAL_MAX_W}
					borderRadius='xl'
					overflow='hidden'>
					<ModalHeader
						bg={MODAL_BG}
						_dark={{ bg: isOpen ? 'menu.dark' : 'background.dark' }}>
						Pathao Delivery Form
					</ModalHeader>
					<ModalCloseButton />
					<ModalBody
						bg={MODAL_BG}
						_dark={{ bg: isOpen ? 'menu.dark' : 'background.dark' }}>
						<form onSubmit={handleSubmit}>
							<FormContainer
								formData={formData}
								handleChange={handleChange}
								cityData={cityData}
								zoneData={zoneData}
								areaData={areaData}
							/>
							<DeliveryButton isLoading={result.isLoading} />
						</form>
					</ModalBody>
				</ModalContent>
			</Modal>
		</>
	);
};

export default PathaoDelivery;

const DeliveryButton = ({ isLoading }: { isLoading: boolean }) => {
	return (
		<Flex
			justifyContent={'flex-end'}
			mt={8}>
			<Button
				type='submit'
				mr={2}
				size='sm'
				w='100px'
				isLoading={isLoading}>
				Submit
			</Button>
		</Flex>
	);
};
