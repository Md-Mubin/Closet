'use client';
import { Box, Flex, FlexProps, Toaster } from '@chakra-ui/react';
import React, { FC, useEffect, useRef, useState } from 'react';
import Header from '../HomePage/Header';
import Footer from '../Footer/Footer';
import { colors } from '../data/color';
import LoaderWrapper from '../reusable/LoaderWrapper';

type PageLayoutProps = FlexProps & {
	children: any;
	props?: any;
	categoryData?: any[];
	collectionData?: any[];
	contents: any;
};

const PageLayout: FC<PageLayoutProps> = ({
	children,
	categoryData = [],
	collectionData = [],
	contents,
	...props
}) => {
	const [isLoading, setIsLoading] = useState(false);

	useEffect(() => {
		// check localStorage if loader was already shown
		const loaderShown = localStorage.getItem('loaderShown');

		if (loaderShown) {
			// if shown before, skip loader
			setIsLoading(false);
		} else {
			// show loader on very first visit
			setIsLoading(true);
			// store flag so it won't run again
			localStorage.setItem('loaderShown', 'true');
		}
	}, []);

	const handleLoaderComplete = () => {
		setIsLoading(false);
	};

	return (
		<Box backgroundColor={colors.bg}>
			{isLoading && (
				<LoaderWrapper
					onComplete={handleLoaderComplete}
					isLoading={isLoading}
				/>
			)}

			<Header contents={contents} />
			<Flex
				direction={'column'}
				minH={'100vh'}
				w={'full'}
				pt='0px'
				pb='0px'
				{...props}>
				{children}
			</Flex>
			<Footer
				contents={contents}
				categoryData={categoryData}
				collectionData={collectionData}
			/>
		</Box>
	);
};

export default PageLayout;
