import { Request, Response, NextFunction } from 'express';

interface CustomRequest extends Request {
	store?: any;
}

const storeMiddleware = async (req: CustomRequest, res: Response, next: NextFunction) => {
	try {
		next();
	} catch (error) {
		console.error('Error in storeMiddleware:', error);
		return res.status(500).json({ message: 'Internal server error' });
	}
};

export default storeMiddleware;
