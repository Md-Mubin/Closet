'use client';
import React, { useState } from 'react';
import {
	Box,
	Button,
	Container,
	Input,
	Text,
	VStack,
	Link,
	Separator,
	Field,
} from '@chakra-ui/react';
import { Mail, ArrowLeft, Lock, Eye, EyeOff } from 'lucide-react';

import NextLink from 'next/link';
import { authStyles } from '../Auth';

export default function ForgotPasswordPageComponent() {
	const [showPassword, setShowPassword] = useState(false);
	const [showConfirmPassword, setShowConfirmPassword] = useState(false);
	const [formData, setFormData] = useState({
		email: '',
		password: '',
		confirmPassword: '',
	});

	const handleInputChange = (field: string, value: string) => {
		setFormData(prev => ({
			...prev,
			[field]: value,
		}));
	};

	const handleSubmit = (e: React.FormEvent) => {
		e.preventDefault();
		// Static page - no functionality
		console.log('Form submitted:', formData);
	};

	return (
		<Box {...authStyles.pageContainer}>
			<Container maxW='container.sm'>
				<Box {...authStyles.formContainer}>
					{/* Header */}
					<Text {...authStyles.heading}>Forgot Password?</Text>
					<Text {...authStyles.subHeading}>
						Please enter the email address associated with your account. We will send you an email
						with instructions to reset your password.
					</Text>

					{/* Forgot Password Form */}
					<form onSubmit={handleSubmit}>
						<VStack {...authStyles.formStack}>
							{/* Email Field */}
							<Field.Root w='full'>
								<Field.Label {...authStyles.label}>Email Address</Field.Label>
								<Box {...authStyles.inputGroup}>
									<Input
										{...authStyles.inputField}
										type='email'
										placeholder='Enter your email'
										value={formData.email}
										onChange={e => handleInputChange('email', e.target.value)}
										pl='40px'
										required
									/>
									<Box
										position='absolute'
										left='12px'
										top='50%'
										transform='translateY(-50%)'
										color='gray.400'>
										<Mail size={16} />
									</Box>
								</Box>
							</Field.Root>

							{/* Password Field */}
							{/* <Field.Root w='full'>
								<Field.Label {...authStyles.label}>New Password</Field.Label>
								<Box {...authStyles.inputGroup}>
									<Input
										{...authStyles.inputField}
										type={showPassword ? 'text' : 'password'}
										placeholder='Enter new password'
										value={formData.password}
										onChange={e => handleInputChange('password', e.target.value)}
										pl='40px'
										pr='40px'
										required
									/>
									<Box
										position='absolute'
										left='12px'
										top='50%'
										transform='translateY(-50%)'
										color='gray.400'>
										<Lock size={16} />
									</Box>
									<Box
										{...authStyles.passwordToggle}
										onClick={() => setShowPassword(!showPassword)}>
										{showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
									</Box>
								</Box>
							</Field.Root> */}

							{/* Confirm Password Field */}
							{/* <Field.Root w='full'>
								<Field.Label {...authStyles.label}>Confirm Password</Field.Label>
								<Box {...authStyles.inputGroup}>
									<Input
										{...authStyles.inputField}
										type={showConfirmPassword ? 'text' : 'password'}
										placeholder='Confirm new password'
										value={formData.confirmPassword}
										onChange={e => handleInputChange('confirmPassword', e.target.value)}
										pl='40px'
										pr='40px'
										required
									/>
									<Box
										position='absolute'
										left='12px'
										top='50%'
										transform='translateY(-50%)'
										color='gray.400'>
										<Lock size={16} />
									</Box>
									<Box
										{...authStyles.passwordToggle}
										onClick={() => setShowConfirmPassword(!showConfirmPassword)}>
										{showConfirmPassword ? <EyeOff size={16} /> : <Eye size={16} />}
									</Box>
								</Box>
							</Field.Root> */}

							{/* Submit Button */}
							<Button
								{...authStyles.primaryButton}
								type='submit'>
								Send Email
							</Button>
						</VStack>
					</form>

					{/* Divider */}
					<Separator {...authStyles.divider} />

					{/* Back to Login Link */}
					<Link
						as={NextLink}
						href='/login'
						display='flex'
						alignItems='center'
						justifyContent='center'
						gap={2}
						{...authStyles.linkText}
						fontSize='sm'>
						<ArrowLeft size={16} />
						Back to Login
					</Link>

					{/* Sign Up Link */}
					<Text
						textAlign='center'
						fontSize='sm'
						color='gray.600'
						mt={4}>
						{`Don't have an account? `}
						<Link
							as={NextLink}
							{...authStyles.linkText}
							href='/signup'>
							Create an account
						</Link>
					</Text>
				</Box>
			</Container>
		</Box>
	);
}
