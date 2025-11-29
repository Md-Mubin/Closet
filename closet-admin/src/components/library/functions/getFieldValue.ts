const getFieldValue = ({ name, formData }: { name: string; formData: any }) => {
	const getValue = (obj: any, keys: (string | number)[]): any => {
		if (keys.length === 0) return obj;
		const [firstKey, ...restKeys] = keys;
		const indexMatch = firstKey.toString().match(/^(\w+)\[(\d+)\]$/);
		if (indexMatch) {
			const [_, arrayKey, index] = indexMatch;
			if (
				!obj[arrayKey] ||
				!Array.isArray(obj[arrayKey]) ||
				obj[arrayKey].length <= Number(index)
			) {
				return undefined;
			}
			return getValue(obj[arrayKey][Number(index)], restKeys);
		}
		if (obj && obj[firstKey] === undefined) {
			return undefined;
		}
		if (!obj) {
			return undefined;
		}
		return getValue(obj[firstKey], restKeys);
	};

	const keys = name
		.split('.')
		.flatMap(k => k.match(/(\w+|\[\d+\])/g) || [])
		.map(k => {
			const indexMatch = k.match(/^\[(\d+)\]$/);
			return indexMatch ? Number(indexMatch[1]) : k;
		});

	return getValue(formData, keys);
};

export default getFieldValue;
