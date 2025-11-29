import { Text } from '@chakra-ui/react';
import { FC } from 'react';
import { DescriptionTabProps } from './types';
import { tabSectionStyles } from './styles';

const DescriptionTab: FC<DescriptionTabProps> = ({ description }) => {
	return (
		<Text {...tabSectionStyles.description}>
			{description || 'No description available for this product.'}
		</Text>
	);
};

export default DescriptionTab;
