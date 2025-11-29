export interface UserProfile {
	fullName: string;
	email: string;
	phone: string;
	address: string; // simplified to a single string
}

export interface ProfilePageComponentProps {
	user?: UserProfile;
	onUpdateProfile?: (profile: UserProfile) => void;
	onChangePassword?: () => void;
	onViewOrders?: () => void;
}
