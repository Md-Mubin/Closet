type Option = { label: string; value: string; message?: string };

export const textAlignOptions: Option[] = [
	{ label: 'text-align-left', value: 'left' },
	{ label: 'text-align-center', value: 'center' },
	{ label: 'text-align-right', value: 'right' },
	{ label: 'text-align-justify', value: 'justify' },
];

export const flexAlignOptions: Option[] = [
	{ label: 'flex-start', value: 'start' },
	{ label: 'flex-center', value: 'center' },
	{ label: 'flex-end', value: 'end' },
];

export const flexJustifyOptions: Option[] = [
	{ label: 'justify-start', value: 'flex-start' },
	{ label: 'justify-end', value: 'flex-end' },
	{ label: 'justify-center', value: 'center' },
	{ label: 'justify-space-between', value: 'space-between' },
	{ label: 'justify-space-around', value: 'space-around' },
	{ label: 'justify-space-evenly', value: 'space-evenly' },
];
