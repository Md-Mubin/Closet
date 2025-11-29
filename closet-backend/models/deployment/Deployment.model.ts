import SettingType from '../../lib/types/settings.types.js';
import mongoose, { Schema, Types } from 'mongoose';

type DeploymentType = {
	slug: string;
	domain?: string;
	vercelDomain: string;
	vercelURI?: string;
	gitRepo: string;
	gitBranch?: string;
	gitOrg?: string;
	theme?: string;

	vercelId: string;
	vercelName: string;
	deployUrl?: string;
	deploymentId?: string;
};

const schema = new Schema<DeploymentType>(
	{
		deploymentId: String,
		vercelId: {
			type: String,
			required: true,
		},
		deployUrl: String,
		vercelName: {
			type: String,
			required: true,
		},
		slug: {
			type: String,
			required: true,
		},
		domain: String,
		vercelDomain: String,
		vercelURI: String,
		gitRepo: {
			type: String,
			required: true,
		},
		gitBranch: String,
		gitOrg: String,
		theme: String,
	},

	{
		timestamps: true,
	}
);

const Deployment = mongoose.model<DeploymentType>('Deployment', schema);
// export { default as settings } from './expense.settings.js';
export default Deployment;

type Settings = {
	[key: string]: SettingType;
};

export const settings: Settings = {
	slug: {
		search: true,
		title: 'Slug',
		type: 'string',
		required: true,
		trim: true,
	},
	theme: {
		search: true,
		title: 'Theme',
		type: 'string',
		required: true,
		trim: true,
	},
};
