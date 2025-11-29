import { VisitorCount } from '../models/index.js';

const visitorCountController = async (req: any, res: any) => {
	try {
		const visitor = await VisitorCount.findOne();
		res.status(200).json(visitor?.count || 0);
	} catch (error: any) {
		console.error('Error in visitorCountController:', error);
		res.status(500).json({ message: 'Internal server error' });
	}
};
export default visitorCountController;

export const countVisitor = async (req: any, res: any) => {
	try {
		// increment the visitor count in every req
		let visitor = await VisitorCount.findOne();
		if (!visitor) {
			visitor = new VisitorCount({ count: 0 });
		}
		visitor.count += 1;
		visitor.lastUpdated = new Date();
		await visitor.save();
		res.status(200).json({ message: 'Visit tracked successfully' });
	} catch (error: any) {
		console.error('Error in countVisitor middleware:', error);
		res.status(500).json({ message: 'Internal server error' });
	}
};
