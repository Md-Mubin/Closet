import { Box, Flex, Text } from '@chakra-ui/react';

type ReviewCardProps = {
	userName: string;
	rating: number;
	review?: string;
	platform: string;
	date?: string;
};

const ReviewCard= ({
	userName,
	rating,
	review,
	date = 'Jun 6, 2025',
}:ReviewCardProps) => {
	const renderStars = () => '★'.repeat(rating) + '☆'.repeat(5 - rating);

	return (
		<Box
  padding={6}
  bg={'#f4f4f5'}
  maxW={{ base: '250px', md: '300px' }}
>
  <Text fontWeight="semibold" fontSize={{ base: 'md', md: 'xl' }}>
    {userName}
  </Text>
  <Flex gap={2} color={'yellow.400'} alignItems="center">
    {renderStars()} <Text color={'#000'}>{rating}.0</Text>
  </Flex>
  <Text color={'#000'} fontSize={{ base: 'sm', md: 'md' }}>{date}</Text>
  <Text className="text-gray-700 dark:text-gray-300 mt-2 line-clamp-3" fontSize={{ base: 'sm', md: 'md' }}>
    {review}
		Lorem ipsum dolor sit amet consectetur adipisicing elit. Asperiores architecto inventore pariatur?
  </Text>
</Box>

	);
};

export default ReviewCard;