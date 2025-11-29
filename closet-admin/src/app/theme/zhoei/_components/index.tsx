export type HomeContentProps = {
	content: any;
	dataModel: any;
	data?: any;
};

export { default as HeroComponent } from './HeroComponent';
export { default as DiscoverComponent } from './ZhoeiDiscover';
export { default as AboutComponent } from './AboutComponent';
export { default as ProductListComponent } from './ProductListComponent';
export { default as CollectionDetails } from './CollectionDetails';
export { default as CategoryComponent } from './CategoryComponent';
export { default as FeaturedCollection } from './FeaturedCollection';

export { default as heroData } from './heroData';
export { default as aboutUsData } from './aboutUsData';
export { default as discoverData } from './discoverData';
export { default as listData } from './listData';
export { default as collectionsData } from './collectionsData';
export { default as featuredCollectionData } from './featuredCollectionData';

export { default as storeData } from './storeData';

//Header
export { default as HeaderComponent } from './ZhoeiHeaderComponent';
export { default as headerData } from './headerData';

//Banner
export { default as BannerComponent } from './ZhoeiBanner';
export { default as bannerData } from './bannerData';

export { default as footerData } from './footerData';
export { default as FooterComponent } from './ZhoeiFooter';

export * from './models';
