'use client';
import { Box, RadioGroup, Stack, Text } from '@chakra-ui/react';

interface Option {
	id: string;
	label: string;
}

interface SelectorProps {
	title: string;
	options: Option[];
	defaultValue?: string;
	onChange?: (value: string) => void;
}

export default function DynamicSelector({ title, options, defaultValue, onChange }: SelectorProps) {
	return (
		<Box>
			<Text
				mb={3}
				fontWeight='medium'>
				{title}
			</Text>
			<RadioGroup.Root
				value={defaultValue}
				onValueChange={details => {
					if (details.value) onChange?.(details.value);
				}}>
				<Stack
					direction='row'
					gap={6}
					mt={2}>
					{options.map(option => (
						<RadioGroup.Item
							key={option.id}
							value={option.id}>
							<RadioGroup.ItemHiddenInput />
							<RadioGroup.ItemControl>
								<RadioGroup.ItemIndicator />
							</RadioGroup.ItemControl>
							<RadioGroup.ItemText ml={2}>{option.label}</RadioGroup.ItemText>
						</RadioGroup.Item>
					))}
				</Stack>
			</RadioGroup.Root>
		</Box>
	);
}
