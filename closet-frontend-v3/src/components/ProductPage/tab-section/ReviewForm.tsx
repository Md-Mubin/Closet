import { Box, Text, VStack, Input, Textarea, Button } from '@chakra-ui/react';
import { FC, useEffect, useState } from 'react';
import { ReviewFormProps, ReviewFormData } from './types';
import { tabSectionStyles } from './styles';
import StarRating from './StarRating';
import { useGetSelfQuery } from '@/store/services/authApi';
import { useAuth } from '@/hooks/useAuth';
import { usePostMutation } from '@/store/services/commonApi';
import { Toaster, toaster } from '../../ui/toaster';

const ReviewForm: FC<ReviewFormProps> = ({ user, productId, onSubmitSuccess }) => {
	const [isSubmitting, setIsSubmitting] = useState(false);
	const { data } = useGetSelfQuery({});

	const [trigger, result] = usePostMutation();

	const [formData, setFormData] = useState<ReviewFormData>({
		name: '',
		phone: '',
		rating: 5,
		title: '',
		images: [],
		product: productId,
	});

	useEffect(() => {
		if (data) {
			setFormData({
				name: data?.name || '',
				phone: data?.phone || '',
				rating: 5,
				title: '',
				images: [],
				product: productId,
			});
		}
	}, [data]);

	const { isLoggedIn } = useAuth();

	const showToast = (message: string, type: 'success' | 'error') => {
		toaster.create({
			title: type === 'success' ? 'Success' : 'Error',
			description: message,
			type: type,
			duration: 5000,
		});
	};

	const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
		setFormData({
			...formData,
			[e.target.name]: e.target.value,
		});
	};

	const handleRatingChange = (rating: number) => {
		setFormData({
			...formData,
			rating,
		});
	};

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();

		if (!formData.title.trim()) {
			showToast('Please write a review', 'error');
			return;
		}

		trigger({
			path: '/user-api/reviews',
			body: formData,
			invalidate: ['reviews'],
		});
	};

	useEffect(() => {
		if (result?.isLoading) return;
		if (result.isSuccess) {
			showToast('Review submitted successfully', 'success');
			setFormData({
				...formData,
				title: '',
				rating: 5,
			});
		} else if (result.isError) {
			showToast((result as any).error.data.message || 'Failed to submit review', 'error');
		}
	}, [result]);

	return (
		<Box {...tabSectionStyles.formContainer}>
			<Text {...tabSectionStyles.sectionTitle}>Write a Review</Text>

			<form onSubmit={handleSubmit}>
				<VStack
					gap={4}
					align='stretch'>
					<Box>
						<Text
							{...tabSectionStyles.label}
							mb={2}>
							Name
						</Text>
						<Input
							size='sm'
							name='name'
							readOnly={isLoggedIn}
							borderRadius='none'
							value={formData.name}
							onChange={handleInputChange}
							required
						/>
					</Box>

					<Box>
						<Text
							{...tabSectionStyles.label}
							mb={2}>
							Phone Number
						</Text>
						<Input
							borderRadius='none'
							size='sm'
							name='phone'
							value={formData.phone}
							onChange={handleInputChange}
						/>
					</Box>

					<Box>
						<Text
							{...tabSectionStyles.label}
							mb={2}>
							Rating
						</Text>
						<StarRating
							rating={formData.rating}
							interactive
							onChange={handleRatingChange}
						/>
					</Box>

					<Box>
						<Text
							{...tabSectionStyles.label}
							mb={2}>
							Review
						</Text>
						<Textarea
							borderRadius='none'
							size='sm'
							name='title'
							value={formData.title}
							onChange={handleInputChange}
							placeholder='Share your thoughts about this product...'
							rows={4}
							required
						/>
					</Box>

					<Button
						colorScheme='black'
						bg='black'
						color='white'
						size='sm'
						borderRadius='none'
						_hover={{ bg: 'gray.800' }}
						type='submit'
						loadingText='Submitting...'
						loading={result.isLoading}>
						Submit Review
					</Button>
					<Toaster />
				</VStack>
			</form>
		</Box>
	);
};

export default ReviewForm;
