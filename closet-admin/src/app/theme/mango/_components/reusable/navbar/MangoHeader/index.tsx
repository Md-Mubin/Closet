import { HoverContentContainer } from '@/components/library';
import { Flex, Image, Text } from '@chakra-ui/react';
import React, { FC } from 'react';
import NavItem from './NavItem';
import { useAppSelector } from '@/hooks';
import { IoMenuOutline } from 'react-icons/io5';
import { CiHeart, CiSearch, CiUser } from 'react-icons/ci';
import { PiShoppingCartThin } from 'react-icons/pi';

type MangoHeaderProps = {
	content: any;
	basic: any;
	path: any;
	data: any;
	dataModel: any;
};

const icons: { [key: string]: React.ElementType } = {
	search: CiSearch,
	login: CiUser,
	wishlist: CiHeart,
	bag: PiShoppingCartThin,
};

const headerIcons = [
	{ name: 'search' },
	{ name: 'login' },
	{ name: 'wishlist' },
	{ name: 'bag' },
];

const MangoHeader: FC<MangoHeaderProps> = ({
	dataModel,
	content,
	path,
	data,
	basic,
}) => {
	const { display } = useAppSelector(state => state.builder);
	console.log('data content:', data?.content);
	const BannerIcon = ({ name }: { name: string }) => {
		const IconComponent = icons[name];
		return <IconComponent size={20} color={content?.banner?.fgColor} />;
	};

	return (
		<HoverContentContainer
			title='Header Section'
			data={content}
			bg={data?.basic?.bgColor}
			dataModel={dataModel}
			path={path}
		>
			<Flex
				height={{
					base: content?.navbar?.css?.height?.base,
					md:
						display === 'sm'
							? content?.navbar?.css?.height?.base
							: content?.navbar?.css?.height?.md,
				}}
				justifyContent={{
					base: content?.navbar?.css?.justifyContent?.base,
					md: content?.navbar?.css?.justifyContent?.md,
				}}
				alignItems={{
					base: content?.navbar?.css?.alignItems?.base,
					md: content?.navbar?.css?.alignItems?.md,
				}}
				paddingX={{
					base: content?.navbar?.css?.paddingX?.base,
					md:
						display === 'sm'
							? content?.navbar?.css?.paddingX?.base
							: content?.navbar?.css?.paddingX?.md,
				}}
				bg={content?.navbar?.css?.bg}
				color={content?.navbar?.css?.color}
				// {...content?.navbar?.css}
			>
				<Flex
					gap={{
						base: content?.navbar?.css?.gap?.base,
						md: content?.navbar?.css?.gap?.md,
					}}
					display={display === 'sm' ? 'none' : 'flex'}
				>
					{content?.navbar?.navItems &&
						content.navbar.navItems
							.slice(0, 4)
							.map((item: any, index: number) => (
								<NavItem
									key={index}
									item={item}
									css={content?.navbar?.css}
									navItemsCss={content?.navbar?.navItemsCss}
									basic={basic}
									path={'categories'}
									id={item?.id}
									data={data}
								/>
							))}
				</Flex>
				<Flex display={display === 'sm' ? 'flex' : 'none'}>
					<IoMenuOutline />
				</Flex>

				<Flex
					alignItems={{
						base: 'center',
						md: display === 'sm' ? 'center' : 'center',
					}}
					justifyContent={{
						base: 'center',
						md: display === 'sm' ? 'center' : 'center',
					}}
					h='auto'
					w='full'
				>
					<Image
						alt=''
						objectFit='contain'
						src={content?.navbar?.navLogo}
						// h='auto'
						// w='full'
						width={{
							base: content?.navbar?.logoCss?.width?.base,
							md:
								display === 'sm'
									? content?.navbar?.logoCss?.width?.base
									: content?.navbar?.logoCss?.width?.md,
						}}
						height={{
							base: content?.navbar?.logoCss?.height?.base,
							md:
								display === 'sm'
									? content?.navbar?.logoCss?.height?.base
									: content?.navbar?.logoCss?.height?.md,
						}}
						// {...content?.navbar?.logoCss}
					/>
				</Flex>

				<Flex
					{...content?.navbar?.navItemsCss}
					gap={{
						base: content?.navbar?.css?.gap?.base,
						md: content?.navbar?.css?.gap?.md,
					}}
					display={display === 'sm' ? 'none' : 'flex'}
				>
					<Text
						{...content?.navbar?.navItemsCss}
						color={content?.navbar?.css?.color}
					>
						SEARCH
					</Text>
					<Text
						{...content?.navbar?.navItemsCss}
						color={content?.navbar?.css?.color}
					>
						LOGIN
					</Text>
					<Text
						{...content?.navbar?.navItemsCss}
						color={content?.navbar?.css?.color}
					>
						WISHLIST
					</Text>
					<Text
						{...content?.navbar?.navItemsCss}
						color={content?.navbar?.css?.color}
					>
						BAG
					</Text>
				</Flex>
				<Flex
					justifyContent={'center'}
					display={display === 'sm' ? 'flex' : 'none'}
				>
					<Flex align='center' gap={2}>
						{headerIcons.map((icon, idx) => (
							<BannerIcon key={idx} {...icon} />
						))}
					</Flex>
				</Flex>
			</Flex>
		</HoverContentContainer>
	);
};

export default MangoHeader;
