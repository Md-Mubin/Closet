'use client';

import { Box, Text, VStack, HStack, Button } from '@chakra-ui/react';
import { Tabs } from '@chakra-ui/react';
import { User, Package } from 'lucide-react';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { profileStyles } from './profileStyles';
import ProfileForm from './ProfileForm';
import { UserProfile } from './types';
import { useGetSelfQuery, useUpdateSelfMutation } from '@/store/services/authApi';
import { Toaster, toaster } from '@/components/ui/toaster';

export default function ProfilePageComponent({
	onUpdateProfile,
	onChangePassword,
	onViewOrders,
}: any) {
	const router = useRouter();

	const { data } = useGetSelfQuery({});
	const [updateSelf, { isLoading: isUpdating, error: updateError, isError, isSuccess }] =
		useUpdateSelfMutation();
	const [formData, setFormData] = useState<UserProfile>({
		fullName: '',
		email: '',
		phone: '',
		address: '',
	});
	const [isEditing, setIsEditing] = useState(false);

	useEffect(() => {
		if (isError && !isUpdating) {
			toaster.create({
				title: 'Update Failed',
				description:
					(updateError as any)?.data?.message ||
					(updateError as any)?.message ||
					'An error occurred during update.',
				type: 'error',
				duration: 5000,
			});
		}
	}, [isError]);

	useEffect(() => {
		if (isSuccess && !isUpdating) {
			toaster.create({
				title: 'Update Successful',
				description: 'Your profile has been updated successfully.',
				type: 'sueccess',
				duration: 5000,
			});
			setIsEditing(false);
		}
	}, [isSuccess]);

	useEffect(() => {
		if (data) {
			setFormData({
				fullName: data?.name || '',
				email: data?.email || '',
				phone: data?.phone || '',
				address: data?.address || '',
			});
		}
	}, [data]);

	const handleInputChange = (field: string, value: string) => {
		if (field === 'fullName') {
			setFormData(prev => ({ ...prev, [field]: value }));
		} else if (field === 'phone') {
			setFormData(prev => ({ ...prev, [field]: value }));
		}
	};

	const handleSaveProfile = async () => {
		updateSelf({ name: formData.fullName, phone: formData.phone });
	};

	const handleCancelEdit = () => {
		if (data) {
			setFormData({
				fullName: data?.name || '',
				email: data?.email || '',
				phone: data?.phone || '',
				address: data?.address || '',
			});
		}
		setIsEditing(false);
	};

	const handleChangePassword = () => {
		onChangePassword?.();
	};

	const handleViewOrders = () => {
		onViewOrders?.();
		router.push('/my-orders');
	};

	return (
		<Box {...profileStyles.pageContainer}>
			<Toaster />
			<Box {...profileStyles.mainContainer}>
				<Tabs.Root defaultValue='profile'>
					<Tabs.List {...profileStyles.tabList}>
						<Tabs.Trigger
							{...profileStyles.tab}
							value='profile'>
							<HStack gap={2}>
								<User size={16} />
								<Text>Profile</Text>
							</HStack>
						</Tabs.Trigger>
						<Tabs.Trigger
							{...profileStyles.tab}
							value='orders'
							onClick={handleViewOrders}>
							<HStack gap={2}>
								<Package size={16} />
								<Text>My Orders</Text>
							</HStack>
						</Tabs.Trigger>
					</Tabs.List>

					<Tabs.Content
						value='profile'
						{...profileStyles.tabPanel}>
						{updateError && (
							<Box
								p={4}
								mb={4}
								border='1px'
								borderColor='red.300'
								bg='red.100'
								color='red.700'>
								Failed to update profile. Please try again.
							</Box>
						)}

						<ProfileForm
							formData={formData}
							isEditing={isEditing}
							loading={isUpdating}
							onInputChange={handleInputChange}
							onSaveProfile={handleSaveProfile}
							onCancelEdit={handleCancelEdit}
							onChangePassword={handleChangePassword}
							onStartEditing={() => setIsEditing(true)}
						/>
					</Tabs.Content>

					<Tabs.Content
						value='orders'
						{...profileStyles.tabPanel}>
						<VStack
							alignItems='stretch'
							gap={6}>
							<Box>
								<Text {...profileStyles.sectionHeading}>My Orders</Text>
								<Text
									fontSize='sm'
									color='gray.600'>
									View and track your order history
								</Text>
							</Box>

							<Box {...profileStyles.emptyState}>
								<Package {...profileStyles.emptyStateIcon} />
								<Text {...profileStyles.emptyStateText}>Your orders will appear here</Text>
								<Text {...profileStyles.emptyStateSubtext}>
									Start shopping to see your order history
								</Text>
								<Link href='/'>
									<Button
										{...profileStyles.primaryButton}
										mt={4}>
										Start Shopping
									</Button>
								</Link>
							</Box>
						</VStack>
					</Tabs.Content>
				</Tabs.Root>
			</Box>
		</Box>
	);
}
