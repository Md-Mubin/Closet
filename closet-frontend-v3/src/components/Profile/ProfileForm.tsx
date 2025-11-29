'use client';

import { Box, Text, VStack, HStack, Button, Input, Field } from '@chakra-ui/react';
import { Phone, Mail } from 'lucide-react';
import { profileStyles } from './profileStyles';
import { UserProfile } from './types';

import ChangePasswordDialog from './ChangePasswordDialog';

interface ProfileFormProps {
	formData: UserProfile;
	isEditing: boolean;
	loading: boolean;
	onInputChange: (field: string, value: string) => void;
	onSaveProfile: () => void;
	onCancelEdit: () => void;
	onChangePassword: () => void;
	onStartEditing: () => void;
}

export default function ProfileForm({
	formData,
	isEditing,
	loading,
	onInputChange,
	onSaveProfile,
	onCancelEdit,
	onChangePassword,
	onStartEditing,
}: ProfileFormProps) {
	return (
		<VStack
			alignItems='center'
			gap={8}>
			{/* Profile Header */}
			<Box>
				<Text
					textAlign={'center'}
					{...profileStyles.sectionHeading}>
					Personal Information
				</Text>
				<Text
					textAlign={'center'}
					fontSize='sm'
					color='gray.600'>
					Manage your account details and preferences
				</Text>
			</Box>

			<Box {...profileStyles.formContainer}>
				<VStack
					alignItems='stretch'
					gap={6}>
					{/* Full Name (Editable) */}
					<Field.Root w='100%'>
						<Field.Label {...profileStyles.formLabel}>Full Name</Field.Label>
						<Input
							{...profileStyles.input}
							value={formData.fullName}
							onChange={e => onInputChange('fullName', e.target.value)}
							readOnly={!isEditing}
							bg={isEditing ? 'white' : 'gray.50'}
						/>
					</Field.Root>

					{/* Email (Read-only) */}
					<Field.Root w='100%'>
						<Field.Label {...profileStyles.formLabel}>
							<HStack gap={2}>
								<Mail size={16} />
								<Text>Email Address</Text>
							</HStack>
						</Field.Label>
						<Input
							{...profileStyles.input}
							type='email'
							value={formData.email}
							readOnly
							bg='gray.50'
						/>
					</Field.Root>

					{/* Phone (Read-only) */}
					<Field.Root w='100%'>
						<Field.Label {...profileStyles.formLabel}>
							<HStack gap={2}>
								<Phone size={16} />
								<Text>Phone Number</Text>
							</HStack>
						</Field.Label>
						<Input
							{...profileStyles.input}
							value={formData.phone}
							onChange={e => onInputChange('phone', e.target.value)}
							readOnly={!isEditing}
							bg={isEditing ? 'white' : 'gray.50'}
						/>
					</Field.Root>

					{/* Password Section with Modal */}
					<Box {...profileStyles.infoCard}>
						<HStack
							justify='space-between'
							align='center'>
							<VStack
								alignItems='start'
								gap={2}>
								<Text
									fontSize='sm'
									fontWeight='500'
									color='gray.900'>
									Password
								</Text>
								<Text
									fontSize='xs'
									color='gray.600'>
									Update your password regularly to keep your account secure
								</Text>
							</VStack>
							<ChangePasswordDialog />
						</HStack>
					</Box>

					{/* Action Buttons */}
					<HStack
						gap={3}
						justify='flex-end'>
						{isEditing ? (
							<>
								<Button
									{...profileStyles.secondaryButton}
									onClick={onCancelEdit}
									disabled={loading}>
									Cancel
								</Button>
								<Button
									{...profileStyles.primaryButton}
									onClick={onSaveProfile}
									loading={loading}>
									Save Changes
								</Button>
							</>
						) : (
							<Button
								{...profileStyles.primaryButton}
								onClick={onStartEditing}>
								Edit Profile
							</Button>
						)}
					</HStack>
				</VStack>
			</Box>
		</VStack>
	);
}
