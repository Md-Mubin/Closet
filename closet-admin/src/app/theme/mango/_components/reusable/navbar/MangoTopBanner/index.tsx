import { FC } from "react";
import { BoxProps, Flex, Text } from "@chakra-ui/react";
import {
	generateTextModel,
	generateTopBannerModel,
	HoverContentContainer,
} from '@/components/library';
import { useAppSelector } from '@/hooks';

type MangoTopBannerProps = BoxProps & {
  content: any;
  basic: any;
  dataModel: any;
  path: any;
  data: any;
};

const topBannerModel = [
  ...generateTopBannerModel("topBanner.css", "Banner Style"),
];

const textModel = [...generateTextModel("topBanner.contentCss", "Title Style")];

const MangoTopBanner: FC<MangoTopBannerProps> = ({
  dataModel,
  content,
  path,
  data,
  basic,
}) => {
	const { display } = useAppSelector(state => state.builder);
	return (
		<HoverContentContainer
			type='content'
			path={path}
			title='Banner Information'
			data={content}
			dataModel={topBannerModel}
			section={true}
		>
			<Flex {...content?.topBanner?.css}>
				<Flex>
					<HoverContentContainer
						component={true}
						type={'content'}
						path={path}
						title='Text'
						data={content}
						dataModel={textModel}
					>
						<Text
							{...content?.topBanner?.contentCss}
							fontSize={{
								base: `${content?.topBanner?.contentCss?.fontSize?.base}px`,
								md:
									display === 'sm'
										? `${content?.topBanner?.contentCss?.fontSize?.base}px`
										: `${content?.topBanner?.contentCss?.fontSize?.md}px`,
							}}
						>
							{content?.topBanner?.content}
						</Text>
					</HoverContentContainer>
				</Flex>
			</Flex>
		</HoverContentContainer>
	);
};

export default MangoTopBanner;
