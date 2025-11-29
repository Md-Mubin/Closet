import { useGetByIdQuery, useGetItemNameById } from '@/components/library';
import { Text } from '@chakra-ui/react';
import Link from 'next/link';
import React, { FC } from 'react';

type NavItemProps = {
	item?: any;
	css?: any;
	navItemsCss?: any;
	basic?: any;
	path?: any;
	id?: any;
	data?: any;
};

const NavItem: FC<NavItemProps> = ({
	item,
	path,
	css,
	navItemsCss,
	basic,
	id,
	data,
	...props
}) => {
	const { name } = useGetItemNameById({
		id,
		path,
	});

	return (
		<Link href={`/category/${id}`}>
			<Text
				// fontFamily={navItemsCss?.fontFamily}
				{...navItemsCss}
				color={css?.color}
			>
				{name}
			</Text>
		</Link>
	);
};

export default NavItem;
