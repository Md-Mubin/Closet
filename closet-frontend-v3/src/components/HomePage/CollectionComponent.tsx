import React, { FC } from 'react';
import ProductSection from './ProductSection';
import { getHomeProducts } from '@/lib/ssr/getHomeProducts';

type CollectionComponentProps = {
	collectionData: any;
};

//Col

const CollectionComponent: FC<CollectionComponentProps> = async ({ collectionData }) => {
	const products = await getHomeProducts(collectionData?._id);
	return (
		<ProductSection
			title={collectionData?.name}
			products={products?.doc}
			layout='grid'
			viewAllLink={`/collection/${collectionData?.slug}`}
			subtitle={collectionData?.description}
		/>
	);
};

export default CollectionComponent;
