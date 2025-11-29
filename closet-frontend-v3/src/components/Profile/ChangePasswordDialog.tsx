import React, { useMemo, useState, useEffect, useRef } from 'react';

import {
	Button,
	Box,
	Field,
	VStack,
	HStack,
	Text,
	Portal,
	CloseButton,
	Dialog,
	Flex,
} from '@chakra-ui/react';
import { Key } from 'lucide-react';
import { profileStyles } from './profileStyles';
import { useUpdatePasswordMutation } from '@/store/services/authApi';
import { PasswordInput, PasswordStrengthMeter } from '@/components/ui/password-input';
import { type Options, passwordStrength } from 'check-password-strength';
import { Toaster, toaster } from '@/components/ui/toaster';

const strengthOptions: Options<string> = [
	{ id: 1, value: 'weak', minDiversity: 0, minLength: 0 },
	{ id: 2, value: 'medium', minDiversity: 2, minLength: 6 },
	{ id: 3, value: 'strong', minDiversity: 3, minLength: 8 },
	{ id: 4, value: 'very-strong', minDiversity: 4, minLength: 10 },
];

const ChangePasswordDialog = () => {
	const [formData, setFormData] = useState({
		oldPassword: '',
		password: '',
		confirm: '',
	});

	const closeRef = useRef<any>(null);

	const strength = useMemo(() => {
		if (!formData.password) return 0;
		const result = passwordStrength(formData.password, strengthOptions);
		return result.id;
	}, [formData.password]);

	const onChange = (e: any) => {
		e.preventDefault();
		setFormData({ ...formData, [e.target.name]: e.target.value });
	};

	const [trigger, result] = useUpdatePasswordMutation();

	const handleSubmit = (e: any) => {
		e.preventDefault();
		trigger(formData);
	};

	const { isError, isSuccess, isLoading, error } = result;

	useEffect(() => {
		if (isSuccess && !isLoading) {
			toaster.create({
				title: 'Update Successful',
				description: 'Your profile has been updated successfully.',
				type: 'sueccess',
				duration: 5000,
			});
			closeRef.current?.click();
		}
	}, [isSuccess]);

	return (
		<Dialog.Root closeOnInteractOutside={false}>
			<Dialog.Trigger asChild>
				<Button
					{...profileStyles.secondaryButton}
					size='sm'>
					<HStack gap={2}>
						<Key size={14} />
						<Text>Change Password</Text>
					</HStack>
				</Button>
			</Dialog.Trigger>
			<Portal>
				<Dialog.Backdrop />
				<Dialog.Positioner>
					<Dialog.Content>
						<form onSubmit={handleSubmit}>
							<Dialog.Header>
								<Dialog.Title>Change Password</Dialog.Title>
							</Dialog.Header>
							<Dialog.Body>
								<VStack
									alignItems='stretch'
									gap={4}>
									{/* Old Password Field */}
									<Field.Root>
										<Field.Label>Old Password</Field.Label>
										<Box {...inputGroupStyle}>
											<PasswordInput
												placeholder='Enter your old password'
												name='oldPassword'
												borderRadius='none'
												value={formData.oldPassword}
												onChange={onChange}
												pr='40px'
												autoComplete='off'
											/>
										</Box>
									</Field.Root>

									<Flex
										flexDir='column'
										gap={2}>
										<Field.Root>
											<Field.Label>New Password</Field.Label>
											<Box {...inputGroupStyle}>
												<PasswordInput
													borderRadius='none'
													placeholder='New Password'
													name='password'
													mb={2}
													value={formData.password}
													onChange={onChange}
												/>
											</Box>
										</Field.Root>

										<PasswordStrengthMeter value={strength} />
									</Flex>

									<Field.Root>
										<Field.Label>Re-enter New Password</Field.Label>
										<Box {...inputGroupStyle}>
											<PasswordInput
												borderRadius='none'
												placeholder='Re-enter your new password'
												name='confirm'
												value={formData.confirm}
												onChange={onChange}
											/>
										</Box>
									</Field.Root>

									{result?.isError && (
										<Text
											color='red.500'
											fontSize='sm'>
											{(result as any)?.error?.data?.message || 'Error changing password'}
										</Text>
									)}
								</VStack>
							</Dialog.Body>
							<Dialog.Footer>
								<Dialog.ActionTrigger asChild>
									<Button
										borderRadius='none'
										variant='outline'>
										Cancel
									</Button>
								</Dialog.ActionTrigger>
								<Button
									borderRadius='none'
									type='submit'
									loading={result?.isLoading}
									disabled={
										!formData?.oldPassword ||
										!formData?.password ||
										!formData?.confirm ||
										result?.isLoading
									}>
									Change Password
								</Button>
							</Dialog.Footer>

							<Dialog.CloseTrigger
								asChild
								ref={closeRef}>
								<CloseButton size='sm' />
							</Dialog.CloseTrigger>
						</form>
					</Dialog.Content>
				</Dialog.Positioner>
			</Portal>
			<Toaster />
		</Dialog.Root>
	);
};

const inputGroupStyle = {
	position: 'relative' as const,
	width: '100%',
};

export default ChangePasswordDialog;
