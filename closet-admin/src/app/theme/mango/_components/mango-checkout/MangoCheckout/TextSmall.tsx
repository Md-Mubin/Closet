import { Text } from '@chakra-ui/react';
import React from 'react';

const TextSmall = ({ children }: { children: React.ReactNode }) => {
	return <Text fontSize={'14px'}>{children}</Text>;
};

export default TextSmall;
