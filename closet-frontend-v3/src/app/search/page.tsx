import React from 'react';
import SearchPageComponent from '../../components/Category/SearchPageComponent';
import { getContents } from '@/hooks/getContents';

const SearchPage = async () => {
	const contents = await getContents();
	return (
		<SearchPageComponent
			query={''}
			contents={contents}
		/>
	);
};

export default SearchPage;
