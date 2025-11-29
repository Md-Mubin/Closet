import { Field } from '@chakra-ui/react';
import { Input, Textarea } from '@chakra-ui/react';

interface SelectOption {
	value: string | number;
	label: string;
	viewLabel?: string;
}

interface InputFieldProps {
	label: string;
	placeholder: string;
	isRequired?: boolean;
	type?: 'text' | 'textarea' | 'email' | 'tel' | 'select';
	value?: string;
	onChange?: (value: string) => void;
	disabled?: boolean;
	options?: SelectOption[];
	children?: React.ReactNode;
}

export const InputField = ({
	label,
	placeholder,
	isRequired,
	type = 'text',
	value,
	onChange,
	children,
	disabled = false,
	options = [],
	...props
}: InputFieldProps) => {
	const handleChange = (
		e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
	) => {
		if (onChange) {
			console.log(e.target.value);
			onChange(e.target.value);
		}
	};

	const commonStyles = {
		border: '1px solid',
		borderColor: 'gray.300',
		borderRadius: 'none',
		fontSize: 'sm',
		_hover: { borderColor: disabled ? 'gray.300' : 'gray.400' },
		_focus: {
			borderColor: 'blue.500',
			boxShadow: '0 0 0 1px var(--chakra-colors-blue-500)',
			outline: 'none',
		},
	};

	const selectStyles = {
		width: '100%',
		height: '44px',
		padding: '9px',
		border: '1px solid #d4d4d8',
		fontSize: '14px',
		backgroundColor: disabled ? '#f7f7f7' : 'white',
		opacity: disabled ? 0.6 : 1,
		cursor: disabled ? 'not-allowed' : 'pointer',
	};

	return (
		<Field.Root required={isRequired}>
			<Field.Label
				fontSize='sm'
				fontWeight='500'
				color='gray.700'
				mb={2}>
				{label}
			</Field.Label>

			{type === 'textarea' ? (
				<Textarea
					placeholder={placeholder}
					value={value}
					onChange={handleChange}
					minH='100px'
					p={3}
					{...commonStyles}
				/>
			) : type === 'select' ? (
				<select
					value={value}
					onChange={handleChange}
					disabled={disabled}
					style={selectStyles}>
					<option
						value=''
						disabled>
						{placeholder}
					</option>
					{children ||
						options.map((option: any) => (
							<option
								key={option.value}
								value={option.label}>
								{option.viewLabel || option.label}
							</option>
						))}
				</select>
			) : (
				<Input
					placeholder={placeholder}
					value={value}
					onChange={handleChange}
					h='44px'
					type={type}
					{...commonStyles}
					{...props}
				/>
			)}
		</Field.Root>
	);
};
