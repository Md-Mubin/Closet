// Validation rules configuration
export const validationRules = {
	fullName: {
		required: true,
		minLength: 2,
		message: {
			required: 'Please enter your full name.',
			minLength: 'Name must be at least 2 characters long.',
		},
	},
	email: {
		// required: true,
		pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
		message: {
			// required: 'Please enter your email address.',
			pattern: 'Please enter a valid email address.',
		},
	},
	phone: {
		required: true,
		pattern: /^01[1-9]\d{8}$/,
		message: {
			required: 'Please enter your phone number.',
			pattern: 'Please enter a valid Bangladeshi phone number (01XXXXXXXXX).',
		},
	},
	address: {
		required: true,
		minLength: 10,
		message: {
			required: 'Please enter your delivery address.',
			minLength: 'Address must be at least 10 characters long.',
		},
	},
	district: {
		required: true,
		message: {
			required: 'Please select your delivery city.',
		},
	},
	division: {
		required: true,
		message: {
			required: 'Please select your delivery division.',
		},
	},
};

// Enhanced validator function
export const validateField = (value: any, rules: any) => {
	// Check if required
	if (rules.required && (!value || !value.toString().trim())) {
		return {
			isValid: false,
			message: rules.message.required,
		};
	}

	// Skip other validations if field is empty and not required
	if (!value) {
		return { isValid: true };
	}

	const stringValue = value.toString().trim();

	// Check minimum length
	if (rules.minLength && stringValue.length < rules.minLength) {
		return {
			isValid: false,
			message: rules.message.minLength,
		};
	}

	// Check maximum length
	if (rules.maxLength && stringValue.length > rules.maxLength) {
		return {
			isValid: false,
			message: rules.message.maxLength,
		};
	}

	// Check pattern/regex
	if (rules.pattern && !rules.pattern.test(stringValue)) {
		return {
			isValid: false,
			message: rules.message.pattern,
		};
	}

	// Check custom validator function
	if (rules.validator && typeof rules.validator === 'function') {
		const customResult = rules.validator(stringValue);
		if (!customResult.isValid) {
			return customResult;
		}
	}

	return { isValid: true };
};
