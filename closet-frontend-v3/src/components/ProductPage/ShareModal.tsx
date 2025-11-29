'use client';
import {
	Button,
	Text,
	VStack,
	Box,
	HStack,
	Dialog,
	Portal,
	Heading,
	CloseButton,
	useBreakpointValue,
} from '@chakra-ui/react';
import React, { FC, useState } from 'react';
import { Share2 } from 'lucide-react';
import {
	FacebookIcon,
	WhatsappIcon,
} from 'react-share';

type ShareModalProps = {
	product: any;
};

const ShareModal: FC<ShareModalProps> = ({ product }) => {
	const [isOpen, setIsOpen] = useState(false);
	const iconSize = useBreakpointValue({ base: 12, sm: 14, md: 15 });
	const productUrl = typeof window !== 'undefined' ? window.location.href : '';
	const productName = product?.name || 'Check out this product';
	const productPrice = product?.price ? `৳${product.price.toLocaleString()}` : '';
	const shareTitle = `${productName}${productPrice ? ` - ${productPrice}` : ''}`;

	// Facebook share handler (opens in new tab)
	const handleFacebookShare = (e: React.MouseEvent) => {
		e.preventDefault();
		const facebookUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(productUrl)}&hashtag=%23ClosetBD`;
		window.open(facebookUrl, '_blank', 'noopener,noreferrer');
		setIsOpen(false);
	};

	// WhatsApp share handler (opens in new tab)
	const handleWhatsAppShare = (e: React.MouseEvent) => {
		e.preventDefault();
		const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(shareTitle + '\n\n' + productUrl)}`;
		window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
		setIsOpen(false);
	};

	return (
		<Dialog.Root
			open={isOpen}
			onOpenChange={(e) => setIsOpen(e.open)}>
			<Dialog.Trigger asChild>
				<Button
					variant='ghost'
					bg='gray.200'
					borderRadius='none'
					fontWeight='600'
					fontSize={{ base: '10px', sm: 'xs', md: 'sm' }}
					h='48px'
					w='100%'
					px={2}
					_hover={{
						bg: 'gray.300',
					}}>
					<HStack gap={2} justify='center' flexWrap='nowrap'>
						<Share2 size={iconSize ?? 15} />
						<Text
							whiteSpace='nowrap'
							lineHeight='1.2'
							textAlign='center'
							fontSize={{ base: '11px', sm: 'sm', md: 'md' }}>
							Share on Social Media
						</Text>
					</HStack>
				</Button>
			</Dialog.Trigger>


			<Portal>
				<Dialog.Backdrop />
				<Dialog.Positioner>
					<Dialog.Content
						maxW={{ base: '90vw', sm: '400px', md: '450px' }}
						bg='white'
						borderRadius='none'
						p={{ base: 4, md: 6 }}>
						<Dialog.Header pb={4}>
							<Heading
								size={{ base: 'md', md: 'lg' }}
								fontWeight='600'>
								Share Product
							</Heading>
						</Dialog.Header>

						<Dialog.CloseTrigger asChild>
							<CloseButton
								position='absolute'
								top={{ base: 2, md: 4 }}
								right={{ base: 2, md: 4 }}
								size='md'
							/>
						</Dialog.CloseTrigger>

						<Dialog.Body>
							<VStack gap={4} align='stretch'>
								<Text
									fontSize='sm'
									color='gray.600'
									mb={2}>
									Share this product with your friends
								</Text>

								<HStack
									justify='center'
									gap={6}
									py={4}
									flexWrap='wrap'>
									{/* Facebook Share */}
									<VStack gap={2}>
										<Box
											as='button'
											onClick={handleFacebookShare}
											cursor='pointer'
											transition='transform 0.2s'
											_hover={{ transform: 'scale(1.1)' }}
											aria-label='Share on Facebook'
											bg='transparent'
											border='none'
											p={0}>
											<FacebookIcon
												size={48}
												round
											/>
										</Box>
										<Text
											fontSize='xs'
											fontWeight='500'>
											Facebook
										</Text>
									</VStack>

									{/* WhatsApp Share */}
									<VStack gap={2}>
										<Box
											as='button'
											onClick={handleWhatsAppShare}
											cursor='pointer'
											transition='transform 0.2s'
											_hover={{ transform: 'scale(1.1)' }}
											aria-label='Share on WhatsApp'
											bg='transparent'
											border='none'
											p={0}>
											<WhatsappIcon
												size={48}
												round
											/>
										</Box>
										<Text
											fontSize='xs'
											fontWeight='500'>
											WhatsApp
										</Text>
									</VStack>
								</HStack>
							</VStack>
						</Dialog.Body>

						<Dialog.Footer pt={4}>
							<Button
								onClick={() => setIsOpen(false)}
								variant='outline'
								w='full'
								borderRadius='none'>
								Close
							</Button>
						</Dialog.Footer>
					</Dialog.Content>
				</Dialog.Positioner>
			</Portal>
		</Dialog.Root>
	);
};

export default ShareModal;

