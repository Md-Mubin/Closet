import { NextFunction, Response } from 'express';

const appStoreMiddleware = async (req: any, res: Response, next: NextFunction) => {
	try {
		let query: any = (req as any).queryHelper || {};
		req.queryHelper = query;

		next();
	} catch (e: any) {
		console.error(e.message);
		return res.status(500).json({ message: e.message });
	}
};

export default appStoreMiddleware;
