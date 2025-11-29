'use client';
import {
	Box,
	Grid,
	GridItem,
	IconButton,
	Image,
	VStack,
	AspectRatio,
	HStack,
} from '@chakra-ui/react';
import React, { FC, useRef, useState } from 'react';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import { LuExpand, LuZoomIn, LuZoomOut } from 'react-icons/lu';
import Slider from 'react-slick';
import FullscreenImageModal from './FullscreenImageModal';

type GridLeftPartProps = {
	product: any;
	selectedImage: any;
	setSelectedImage: any;
};

const PrevArrow = (props: any) => {
	const { onClick } = props;
	return (
		<IconButton
			aria-label='Previous'
			onClick={onClick}
			position='absolute'
			top='50%'
			left='8px'
			transform='translateY(-50%)'
			bg='white'
			color='black'
			size='sm'
			boxShadow='md'
			_hover={{ bg: 'gray.100' }}
			zIndex={2}
			border='1px solid'
			borderColor='gray.200'>
			<FiChevronLeft size={16} />
		</IconButton>
	);
};

const NextArrow = (props: any) => {
	const { onClick } = props;
	return (
		<IconButton
			aria-label='Next'
			onClick={onClick}
			position='absolute'
			top='50%'
			right='8px'
			transform='translateY(-50%)'
			bg='white'
			color='black'
			size='sm'
			boxShadow='md'
			_hover={{ bg: 'gray.100' }}
			zIndex={2}
			border='1px solid'
			borderColor='gray.200'>
			<FiChevronRight size={16} />
		</IconButton>
	);
};

const GridLeftPart: FC<GridLeftPartProps> = ({ product, selectedImage, setSelectedImage }) => {
	const sliderRef = useRef<Slider | null>(null);
	const [isHovered, setIsHovered] = useState(false);
	const [isFullscreenOpen, setIsFullscreenOpen] = useState(false);
	const [fullscreenIndex, setFullscreenIndex] = useState(0);
	const [zoomLevel, setZoomLevel] = useState(1);
	const imageContainerRef = useRef<HTMLDivElement>(null);

	const handleThumbnailClick = (img: string, index: number) => {
		setSelectedImage(img);
		sliderRef.current?.slickGoTo(index);
	};

	const handleFullscreenOpen = () => {
		const currentIndex = product.images.indexOf(selectedImage);
		setFullscreenIndex(currentIndex >= 0 ? currentIndex : 0);
		setIsFullscreenOpen(true);
	};

	const handleFullscreenNext = () => {
		const nextIndex = (fullscreenIndex + 1) % product.images.length;
		setFullscreenIndex(nextIndex);
		setSelectedImage(product.images[nextIndex]);
	};

	const handleFullscreenPrev = () => {
		const prevIndex = fullscreenIndex === 0 ? product.images.length - 1 : fullscreenIndex - 1;
		setFullscreenIndex(prevIndex);
		setSelectedImage(product.images[prevIndex]);
	};

	const handleZoomIn = (e: React.MouseEvent) => {
		e.stopPropagation();
		setZoomLevel(prev => Math.min(prev + 0.5, 3));
	};

	const handleZoomOut = (e: React.MouseEvent) => {
		e.stopPropagation();
		setZoomLevel(prev => Math.max(prev - 0.5, 1));
	};

	const handleResetZoom = () => {
		setZoomLevel(1);
	};

	// Reset zoom when image changes
	React.useEffect(() => {
		setZoomLevel(1);
	}, [selectedImage]);

	return (
		<GridItem>
			{/* Mobile: Stack layout */}
			<Box display={{ base: 'block', md: 'none' }}>
				<VStack gap={2}>
					{/* Main Image */}
					<Box
						position='relative'
						w='100%'
						overflow='hidden'
						bg='gray.50'
						cursor='pointer'
						// onClick={handleFullscreenOpen}
					>
						<AspectRatio ratio={1}>
							<Image
								src={selectedImage}
								alt={product.name}
								objectFit='cover'
							/>
						</AspectRatio>

						{/* Fullscreen Icon */}
						{/* <IconButton
							aria-label='View fullscreen'
							position='absolute'
							top='8px'
							right='8px'
							bg='blackAlpha.600'
							color='white'
							size='sm'
							_hover={{ bg: 'blackAlpha.800' }}
							zIndex={2}>
							<LuExpand size={16} />
						</IconButton> */}
					</Box>

					{/* Thumbnails */}
					<HStack
						gap={1}
						w='100%'
						overflowX='auto'
						py={1}>
						{product?.images?.map((img: any, index: number) => (
							<Box
								key={index}
								minW='50px'
								h='50px'
								overflow='hidden'
								border='1px solid'
								borderColor={selectedImage === img ? 'black' : 'gray.300'}
								cursor='pointer'
								onClick={() => setSelectedImage(img)}>
								<Image
									src={img}
									alt={`${product.name} ${index + 1}`}
									w='100%'
									h='100%'
									objectFit='cover'
								/>
							</Box>
						))}
					</HStack>
				</VStack>
			</Box>

			{/* Desktop: Side-by-side layout */}
			<Grid
				templateColumns={product?.images?.length > 0 ? '80px 1fr' : '1fr'}
				gap={2}
				display={{ base: 'none', md: 'grid' }}
				h='500px'>
				{/* Thumbnails */}
				<VStack
					gap={1}
					h='100%'
					overflowY='auto'>
					{product?.images?.map((img: any, index: number) => (
						<Box
							key={index}
							w='80px'
							h='80px'
							overflow='hidden'
							border='1px solid'
							borderColor={selectedImage === img ? 'black' : 'gray.300'}
							cursor='pointer'
							_hover={{ borderColor: 'black' }}
							onClick={() => handleThumbnailClick(img, index)}>
							<Image
								src={img}
								alt={`${product.name} ${index + 1}`}
								w='100%'
								h='100%'
								objectFit='cover'
							/>
						</Box>
					))}
				</VStack>

				{/* Main Image */}
				<Box
					ref={imageContainerRef}
					position='relative'
					overflow='hidden'
					bg='gray.50'
					h='100%'
					cursor={zoomLevel > 1 ? 'zoom-out' : 'pointer'}
					onClick={zoomLevel > 1 ? handleResetZoom : handleFullscreenOpen}
					onMouseEnter={() => setIsHovered(true)}
					onMouseLeave={() => setIsHovered(false)}>
					{/* Zoom Controls */}
					<HStack
						position='absolute'
						top='8px'
						right='8px'
						gap={1}
						zIndex={3}
						opacity={isHovered ? 1 : 0}
						transition='opacity 0.2s ease'>
						<IconButton
							aria-label='Zoom in'
							bg='blackAlpha.600'
							color='white'
							size='sm'
							_hover={{ bg: 'blackAlpha.800' }}
							onClick={handleZoomIn}
							disabled={zoomLevel >= 3}>
							<LuZoomIn size={16} />
						</IconButton>
						<IconButton
							aria-label='Zoom out'
							bg='blackAlpha.600'
							color='white'
							size='sm'
							_hover={{ bg: 'blackAlpha.800' }}
							onClick={handleZoomOut}
							disabled={zoomLevel <= 1}>
							<LuZoomOut size={16} />
						</IconButton>
						<IconButton
							aria-label='View fullscreen'
							bg='blackAlpha.600'
							color='white'
							size='sm'
							_hover={{ bg: 'blackAlpha.800' }}
							onClick={e => {
								e.stopPropagation();
								handleFullscreenOpen();
							}}>
							<LuExpand size={16} />
						</IconButton>
					</HStack>

					{/* Zoomed Image Container */}
					<Box
						w='100%'
						h='100%'
						overflow='hidden'
						position='relative'>
						<AspectRatio ratio={1}>
							<Box
								w='100%'
								h='100%'
								style={{
									transform: `scale(${zoomLevel})`,
									transformOrigin: 'center center',
									transition: 'transform 0.3s ease',
								}}>
								<Image
									src={selectedImage}
									alt={product.name}
									w='100%'
									h='100%'
									objectFit='cover'
									cursor={zoomLevel > 1 ? 'zoom-out' : 'zoom-in'}
								/>
							</Box>
						</AspectRatio>
					</Box>
				</Box>
			</Grid>

			{/* Fullscreen Modal */}
			<FullscreenImageModal
				isOpen={isFullscreenOpen}
				onClose={() => setIsFullscreenOpen(false)}
				images={[product?.image, ...product?.images]}
				currentIndex={fullscreenIndex}
				onNext={handleFullscreenNext}
				onPrev={handleFullscreenPrev}
			/>
		</GridItem>
	);
};

export default GridLeftPart;
