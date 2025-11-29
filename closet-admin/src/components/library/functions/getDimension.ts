type GetDimension = {
	width: string;
};

const getDimension = ({ width }: GetDimension): string => {
	return isNaN(Number(width)) ? width : `${width}px`;
};

export default getDimension;
