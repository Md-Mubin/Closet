// components/CollectionPageComponent.tsx
import React from 'react';
import { getAllCollection } from '@/lib/ssr/getAllCollection';
import { getHomeProducts } from '@/lib/ssr/getHomeProducts';
import ProductSection from '../HomePage/ProductSection';

const CollectionPage = async () => {
	const collectionRes = await getAllCollection();
	const collections = collectionRes?.doc || [];

	return (
		<div className='max-w-7xl mx-auto px-4 py-10'>
			<h1 className='text-3xl font-bold mb-8'>All Collections</h1>

			<div className='space-y-12'>
				{collections.length > 0 ? (
					await Promise.all(
						collections.map(async (collection: any) => {
							const productsRes = await getHomeProducts(collection._id);
							const products = productsRes?.doc || [];

							return (
								<div key={collection._id}>
									<ProductSection
										title={collection.name}
										subtitle={collection.description}
										products={products}
										layout='grid'
										// ❌ no viewAllLink here — this is the "view all" page itself
									/>
								</div>
							);
						})
					)
				) : (
					<p className='text-gray-600'>No collections found.</p>
				)}
			</div>
		</div>
	);
};

export default CollectionPage;
