import { Request, Response } from 'express';
import { BannerV2 } from '../../models/index.js';

export const getBannersController = async (req: Request, res: Response) => {
	try {
		const banners = await BannerV2.find();

		// Filter and sort hero banners by -priority
		const hero = banners
			.filter(b => b.category === 'hero')
			.sort((a, b) => b.priority - a.priority); // Sort in descending order

		// Filter, group, and sort body banners by -priority
		const body = banners
			.filter(b => b.category === 'body' && b.show === 'true')
			.reduce(
				(acc, banner) => {
					const section = banner.section || 'default';
					acc[section] = [...(acc[section] || []), banner];
					return acc;
				},
				{} as Record<string, typeof banners>
			);

		// Sort each section's banners by -priority
		Object.keys(body).forEach(section => {
			body[section] = body[section].sort(
				(a: any, b: any) => b.priority - a.priority
			);
		});

		res.status(200).json({ hero, body });
	} catch (error) {
		res.status(500).json({ message: 'Server error' });
	}
};
