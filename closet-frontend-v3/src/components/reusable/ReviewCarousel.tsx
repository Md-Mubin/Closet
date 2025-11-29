'use client';
import React, { FC } from 'react';
import Marquee from 'react-fast-marquee';
import ReviewCard from './ReviewCard';
import { Box, Flex, VStack } from '@chakra-ui/react';

type ReviewCarouselProps = {
  platform?: any;
};

const reviewsData = [
  {
    id: 1,
    platform: "Trustpilot",
    platformColor: "bg-green-600",
    userName: "Sophia",
    rating: 5,
    date: "Jun 6, 2025",
    reviewText: "The offline access feature is a game-changer for me. Highly recommended!",
    verified: true,
    badge: "Excellent"
  },
  {
    id: 2,
    platform: "Google",
    platformColor: "bg-blue-500",
    userName: "Marcus",
    rating: 5,
    date: "Aug 15, 2025",
    reviewText: "Outstanding customer service and seamless integration. The team went above and beyond to help us migrate our data. Couldn't be happier!",
    verified: true,
    badge: "Outstanding"
  },
  {
    id: 3,
    platform: "Amazon",
    platformColor: "bg-orange-500",
    userName: "Elena",
    rating: 4,
    date: "Sep 2, 2025",
    reviewText: "Great product with solid features. Setup was straightforward and the documentation is comprehensive. Minor UI improvements needed but overall excellent value.",
    verified: true,
    badge: "Great Value"
  }
];

const ReviewCarousel = ({ platform }: ReviewCarouselProps) => {

  return (
    <Marquee speed={50}>
      <Flex flexWrap={{ base: 'wrap', lg: 'nowrap' }}>
        {reviewsData.map((item) => (
          <Box key={item.id} flexShrink={0} maxW={{ base: '150px', md: '300px' }} marginInline={2}>
            <ReviewCard {...item} />
          </Box>
        ))}
      </Flex>
    </Marquee>
  );
};

export default ReviewCarousel;