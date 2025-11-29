import React from 'react';
import HeroBanner from './HeroBanner';

import PageLayout from '../Layout/PageLayout';
import CollectionComponent from './CollectionComponent';
import CategoryGridNewVersion2 from './CategoryGridNewVersion2';
import ReviewSection from './ReviewSection';

interface homePageProps {
	categoryData: any[];
	collectionData: any;
	bannerData: any;
	contents: any;
	homeCategories: any;
}

const HomepageComponent = ({
	categoryData,
	collectionData,
	bannerData,
	contents,
	homeCategories,
}: homePageProps) => {
	// Helper to render feature banners dynamically
	// const getCategoryFeatureBanner = (index: number, fallback: any) => {
	// 	const category = categoryData && categoryData[index];

	// 	if (category) {
	// 		return (
	// 			<>
	// 				<FeatureBanner
	// 					title={category.name}
	// 					description={category.description}
	// 					buttonText='SHOP NOW'
	// 					buttonLink={`/category/${category.slug}`}
	// 					backgroundColor={fallback.backgroundColor}
	// 					imageContent={category.image}
	// 					textColor={fallback.textColor}
	// 					reverse={fallback.reverse}
	// 					subtitle={category?.shortDescription}
	// 					backgroundImage={fallback.backgroundImage}
	// 				/>
	// 			</>
	// 		);
	// 	}

	// 	return null;
	// };
	// Helper to render collections dynamically
	// const getCollectionComponent = (index: number) => {
	// 	const collection = collectionData && collectionData[index];
	// 	// console.log('collection index data:', collection);
	// 	if (collection) {
	// 		return <CollectionComponent collectionData={collection} />;
	// 	}

	// 	return null;
	// };

	// console.log('collectionData', collectionData);
	
	const homeCollections = collectionData?.filter((c: any) => c.displayInHome === true);
	console.log('homeCollections', homeCollections);

	return (
		<PageLayout
			contents={contents}
			categoryData={categoryData}
			collectionData={collectionData}
		>
			{/* Hero Banner */}
			<HeroBanner bannerData={bannerData} />

			{/* Category Grid */}
			{/* <CategoryGridNew categoryData={categoryData} /> */}
			<CategoryGridNewVersion2 data={homeCategories} />

			{homeCollections && homeCollections?.length > 0 && (
				homeCollections.map((collection: any, index: number) => (
					<CollectionComponent
						key={index}
						collectionData={collection}
					/>
				))
			)}

			{/* Feature Banner 1 - Dynamic or Metropólis */}
			{/* {getCategoryFeatureBanner(0, {
				title: 'METROPÓLIS',
				description:
					'Quisquemos sodales suscipit tortor ditaemcos condimentum de cosmo lacus meleifend menean diverra loremous.',
				buttonText: 'SHOP NOW',
				buttonLink: '/category/metropolis',
				backgroundColor: 'gray.200',
				imageContent: '/banner/banner1.jpg',
			})} */}

			{/* New Arrivals Section */}
			{/* Feature Banner 1 - Dynamic or Metropólis */}
			{/* {getCollectionComponent(0)} */}

			{/* Feature Banner 2 - Dynamic or Shoes */}
			{/* {getCategoryFeatureBanner(1, {
				title: 'SHOES',
				subtitle: 'STEP IN STYLE',
				description:
					'Discover our premium collection of footwear for every occasion',
				buttonText: 'EXPLORE COLLECTION',
				buttonLink: '/category/shoes',
				backgroundColor: 'black',
				textColor: 'white',
				reverse: true,
				imageContent: '/category/shoes.svg',
			})} */}

			{/* Trending Now Section */}
			{/* {getCollectionComponent(1)} */}

			{/* Feature Banner 3 - Dynamic or Accessories */}
			{/* {getCategoryFeatureBanner(2, {
				title: 'LOREM DE DORUS',
				description:
					'Nullam aliquet vestibulum augue non varius. Cras cosmo congue an melitos. Dui del ante le maliquam. Praesent murna de tellus laoreet cosmopolis.',
				buttonText: 'SHOP NOW',
				buttonLink: '/category/featured',
				backgroundColor: 'purple.200',
				imageContent: '/category/cat-accessories.jpg',
			})} */}

			{/* Accessories Section */}
			{/* {getCollectionComponent(2)} */}

			{/* Feature Banner 4 - Dynamic or Milan */}
			{/* {getCategoryFeatureBanner(3, {
				title: 'MILANCELOS LANOS',
				description:
					'Nullam aliquet vestibulum augue non varius. Cras cosmo congue an melitos. Dui del ante le maliquam. Praesent murna de tellus laoreet cosmopolis.',
				buttonText: 'SHOP NOW',
				buttonLink: '/category/milan',
				backgroundColor: 'red.200',
				reverse: true,
				imageContent: '/banner/banner2.jpg',
			})} */}

			{/* Instagram Follow Section */}
			{/* <InstagramFollowSection /> */}

			{/* Instagram Carousel */}
			{/* <InstagramCarousel contents={contents} /> */}

			{/* Feature Banner 5 - Dynamic or Final CTA */}
			{/* {getCategoryFeatureBanner(4, {
				title: 'COMO A MILANO',
				description:
					'Nullam aliquet vestibulum augue non varius. Cras cosmo congue an melitos. Dui del ante le maliquam. Praesent murna de tellus laoreet cosmopolis.',
				buttonText: 'DISCOVER MORE',
				buttonLink: '/category/como-milano',
				backgroundColor: 'gray.900',
				textColor: 'white',
				imageContent: '/banner/banner3.jpg',
				backgroundImage: '/banner/banner3.jpg',
			})} */}
			<ReviewSection data={contents} />
		</PageLayout>
	);
};

export default HomepageComponent;
