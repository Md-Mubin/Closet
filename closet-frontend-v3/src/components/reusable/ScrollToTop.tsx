'use client';
import { useEffect } from 'react';

const ScrollToTop = () => {
	useEffect(() => {
		// Scroll to top on every page load/refresh (like normal webpages)
		window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
	}, []);

	return null;
};

export default ScrollToTop;

