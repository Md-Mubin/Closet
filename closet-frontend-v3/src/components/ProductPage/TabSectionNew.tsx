'use client';
import { FC } from 'react';
import TabSection from './tab-section';

type TabSectionProps = {
	product: any;
	user?: any; // Current logged-in user
};

const TabSectionNew: FC<TabSectionProps> = ({ product, user }) => {
	return (
		<TabSection
			product={product}
			user={user}
		/>
	);
};

export default TabSection;
