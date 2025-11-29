export type ReviewType = {
	_id: string;
	name: string;
	phone: string;
	rating: number;
	title: string;
	createdAt: string;
};

export type UserType = {
	name?: string;
	phone?: string;
	_id?: string;
};

export type ReviewFormData = {
	name: string;
	phone: string;
	rating: number;
	title: string;
	images: string[];
	product: string;
};

export type TabSectionProps = {
	product: any;
	user?: UserType;
};

export type StarRatingProps = {
	rating: number;
	interactive?: boolean;
	size?: 'sm' | 'md' | 'lg' | 'xl';
	onChange?: (rating: number) => void;
};

export type ReviewCardProps = {
	review: ReviewType;
};

export type ReviewFormProps = {
	user?: UserType;
	productId: string;
	onSubmitSuccess: () => void;
};

export type DescriptionTabProps = {
	description: string;
};
