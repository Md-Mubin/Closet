import { Response } from 'express';
import PDFDocument from 'pdfkit';
import { Order } from '../../imports.js';
import path from 'path';
import { fileURLToPath } from 'url';
import https from 'https';
import fs from 'fs';

// Get __dirname equivalent in ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Helper function to fetch image as buffer
const fetchImageAsBuffer = (url: string): Promise<Buffer> => {
	return new Promise((resolve, reject) => {
		https
			.get(url, response => {
				const chunks: any[] = [];
				response.on('data', chunk => chunks.push(chunk));
				response.on('end', () => resolve(Buffer.concat(chunks)));
				response.on('error', reject);
			})
			.on('error', reject);
	});
};

const downloadInvoice = async (req: any, res: Response) => {
	try {
		const { fields } = req.body;

		// Fetch order with populated customer data
		const myOrder: any = await Order.findById(fields.id).populate('customer items._id');

		if (!myOrder) {
			return res.status(404).json({ message: 'Order not found' });
		}

		// Create PDF document
		const doc = new PDFDocument({
			margin: 50,
			size: 'A4',
		});

		// Set response headers for PDF download
		res.setHeader('Content-Type', 'application/pdf');
		res.setHeader('Content-Disposition', `attachment; filename="Invoice-${myOrder?.invoice}.pdf"`);

		// Pipe PDF to response
		doc.pipe(res);

		// Company Information
		const companyInfo = {
			name: 'Closet BD',
			address1: 'Shapla bhaban, 49, 2nd floor, Motijheel C/A,',
			address2: 'Motijheel, Dhaka',
			phone: '01568-258252',
			email: 'closetbd2024@gmail.com',
			website: 'www.closetbd.com',
		};

		// Colors
		const primaryColor = '#F740A5';
		const grayColor = '#6b7280';
		const darkColor = '#1f2937';

		// Currency formatting function
		const formatCurrency = (amount: number): string => {
			return `BDT ${amount?.toLocaleString()}`;
		};

		// Header Section with Logo
		const logoUrl = 'https://admin.closetbd.com/logo.png';
		const localLogoPath = path.join(__dirname, 'logo.jpg');
		let logoLoaded = false;

		console.log('=== Logo Loading Debug ===');
		console.log('Local logo path:', localLogoPath);
		console.log('Remote logo URL:', logoUrl);
		console.log('File exists:', fs.existsSync(localLogoPath));

		// Try local logo first (more reliable on Heroku)
		if (fs.existsSync(localLogoPath)) {
			try {
				const logoBuffer = fs.readFileSync(localLogoPath);
				console.log('Local logo buffer size:', logoBuffer.length);

				doc.image(logoBuffer, 50, 40, {
					width: 120,
					height: 60,
				});
				logoLoaded = true;
				console.log('✓ Local logo loaded successfully from buffer');
			} catch (err: any) {
				console.log('✗ Local logo buffer failed:', err.message);
				console.error('Full error:', err);
			}
		} else {
			console.log('✗ Local logo file does not exist');
		}

		// Fallback to remote logo if local failed
		if (!logoLoaded) {
			console.log('Attempting remote URL:', logoUrl);
			try {
				const logoBuffer = await fetchImageAsBuffer(logoUrl);
				console.log('Remote logo buffer size:', logoBuffer.length);

				doc.image(logoBuffer, 50, 40, {
					width: 120,
					height: 60,
				});
				logoLoaded = true;
				console.log('✓ Remote logo loaded successfully');
			} catch (remoteErr: any) {
				console.log('✗ Remote logo fetch failed:', remoteErr.message);
				console.error('Full error:', remoteErr);
			}
		}

		// Final fallback to text if no logo loaded
		if (!logoLoaded) {
			console.log('Using text fallback for company name');
			doc.fontSize(28).fillColor(primaryColor).text(companyInfo?.name, 50, 50);
		}

		// Company address and contact info (positioned below logo)
		doc
			.fontSize(10)
			.fillColor(grayColor)
			.text(companyInfo?.address1, 50, 110)
			.text(companyInfo?.address2, 50, 124)
			.text(`Phone: ${companyInfo?.phone}`, 50, 140)
			// .text(companyInfo?.email, 50, 161)
			.text(`${companyInfo?.website}`, 50, 155);

		// Invoice Title and Number
		const rightEdge = 560; // Right edge aligned with payment badge (460 + 100)
		const invoiceTextWidth = 160; // Width for text alignment

		doc
			.fontSize(24)
			.fillColor(darkColor)
			.text('INVOICE', rightEdge - invoiceTextWidth, 50, {
				width: invoiceTextWidth,
				align: 'right',
			});

		doc
			.fontSize(12)
			.fillColor(grayColor)
			.text(`Invoice #: ${myOrder?.invoice}`, rightEdge - invoiceTextWidth, 80, {
				width: invoiceTextWidth,
				align: 'right',
			})
			.text(`Order ID: ${myOrder?._id.toString().slice(-8)}`, rightEdge - invoiceTextWidth, 95, {
				width: invoiceTextWidth,
				align: 'right',
			})
			.text(
				`Date: ${new Date(myOrder?.orderDate).toLocaleDateString('en-GB')}`,
				rightEdge - invoiceTextWidth,
				110,
				{
					width: invoiceTextWidth,
					align: 'right',
				}
			)
			.text(
				`Status: ${myOrder?.status.replace('_', ' ').toUpperCase()}`,
				rightEdge - invoiceTextWidth,
				125,
				{
					width: invoiceTextWidth,
					align: 'right',
				}
			);

		// Payment Status Badge
		const paymentStatusColor = myOrder?.isPaid ? '#10b981' : '#f59e0b';
		const paymentStatusText = myOrder?.isPaid ? 'PAID' : 'PENDING';

		doc.rect(460, 140, 100, 20).fillColor(paymentStatusColor).fill();

		doc
			.fontSize(10)
			.fillColor('white')
			.text(paymentStatusText, 460, 147, { width: 100, align: 'center' });

		// Reset fill color
		doc.fillColor(darkColor);

		// Customer Information Section
		const customerY = 200;
		doc.fontSize(14).fillColor(primaryColor).text('Bill To:', 50, customerY);

		doc
			.fontSize(11)
			.fillColor(darkColor)
			.text(myOrder?.address?.name, 50, customerY + 20)
			.text(myOrder?.address?.email, 50, customerY + 35)
			.text(myOrder?.address?.phone, 50, customerY + 50)
			.text(myOrder?.address?.address?.replace(/\n/g, ', '), 50, customerY + 65, { width: 200 })
			.text(myOrder?.address?.country, 50, customerY + 95);

		doc.fontSize(14).fillColor(primaryColor).text('Order Summary', 320, customerY, {
			width: 240,
			align: 'right',
		});

		const summaryTextX = 420;
		const summaryValueX = 510;

		doc
			.fontSize(11)
			.fillColor(darkColor)
			.text('Payment Method:', summaryTextX, customerY + 20, {
				width: 140, // Added width
				align: 'left', // Changed to left align for labels
			})
			.text(myOrder?.paymentMethod?.toUpperCase(), summaryValueX, customerY + 20, {
				align: 'right',
				width: 50,
			})
			.text('Total Items:', summaryTextX, customerY + 35, {
				width: 140,
				align: 'left',
			})
			.text(myOrder?.totalItems.toString(), summaryValueX, customerY + 35, {
				align: 'right',
				width: 50,
			})
			.text('Shipping Charge:', summaryTextX, customerY + 50, {
				width: 140,
				align: 'left',
			})
			.text(formatCurrency(myOrder?.shippingCharge), summaryValueX, customerY + 50, {
				align: 'right',
				width: 50,
			});

		if (myOrder?.discount > 0) {
			doc
				.text('Discount:', summaryTextX, customerY + 65, {
					width: 140,
					align: 'left',
				})
				.text(formatCurrency(myOrder?.discount), summaryValueX, customerY + 65, {
					align: 'right',
					width: 50,
				});
		}

		// Items Table Header
		const tableTop = 350;
		const tableHeaders = ['Item', 'Variant', 'Qty', 'Unit Price', 'Total'];
		const columnWidths = [200, 100, 50, 80, 80];
		let xPosition = 50;

		// Table Header Background
		doc
			.rect(50, tableTop - 10, 510, 30)
			.fillColor('#f3f4f6')
			.fill();

		doc.fontSize(10).fillColor(darkColor);

		// Draw table headers
		tableHeaders.forEach((header, index) => {
			doc.text(header, xPosition, tableTop, {
				width: columnWidths[index],
				align: index == 0 ? 'left' : 'right',
			});
			xPosition += columnWidths[index];
		});

		// Items Table Content
		let currentY = tableTop + 30;

		myOrder.items.forEach(async (item: any, index: number) => {
			// Alternate row background
			if (index % 2 === 1) {
				doc
					.rect(50, currentY - 5, 510, 25)
					.fillColor('#f9fafb')
					.fill();
			}

			doc.fillColor(darkColor);

			// Item details
			let xPos = 50;
			doc.text(
				`${item?.name} ${item?.sku ? `(SKU: ${item?._id?.sku || '--'})` : ''}`,
				xPos,
				currentY,
				{
					width: columnWidths[0],
					align: 'left',
				}
			);
			xPos += columnWidths[0];

			doc.text(item?.variantName || 'Default', xPos, currentY, {
				width: columnWidths[1],
				align: 'right',
			});
			xPos += columnWidths[1];

			doc.text(item?.qty?.toString(), xPos, currentY, { width: columnWidths[2], align: 'right' });
			xPos += columnWidths[2];

			doc.text(formatCurrency(item?.unitPrice), xPos, currentY, {
				width: columnWidths[3],
				align: 'right',
			});
			xPos += columnWidths[3];

			doc.text(formatCurrency(item?.unitPrice * item?.qty), xPos, currentY, {
				width: columnWidths[4],
				align: 'right',
			});

			currentY += 25;
		});

		// Totals Section
		const totalsY = currentY + 80;
		const totalsLabelX = 350; // Move further left to fit page
		const totalsValueX = 490; // Move value column left to fit page

		const lWidth = 90;
		const rWidth = 70;

		// Subtotal
		doc
			.fontSize(11)
			.fillColor(darkColor)
			.text('Subtotal:', totalsLabelX, totalsY, { width: lWidth, align: 'left' })
			.text(formatCurrency(myOrder?.subTotal), totalsValueX, totalsY, {
				width: rWidth,
				align: 'right',
			});

		// Shipping
		doc
			.text('Shipping:', totalsLabelX, totalsY + 15, { width: lWidth, align: 'left' })
			.text(formatCurrency(myOrder?.shippingCharge), totalsValueX, totalsY + 15, {
				width: rWidth,
				align: 'right',
			});

		// Discount (if applicable)
		if (myOrder?.discount > 0) {
			doc
				.fillColor('#ef4444')
				.text('Discount:', totalsLabelX, totalsY + 30, { width: lWidth, align: 'left' })
				.text(`-${formatCurrency(myOrder?.discount)}`, totalsValueX, totalsY + 30, {
					width: rWidth,
					align: 'right',
				});
		}

		// Total line
		doc
			.rect(totalsLabelX, totalsY + (myOrder?.discount > 0 ? 48 : 32), 210, 1)
			.fillColor(grayColor)
			.fill();

		// Final Total
		doc
			.fontSize(14)
			.fillColor(grayColor)
			.text('Total:', totalsLabelX, totalsY + (myOrder?.discount > 0 ? 58 : 43), {
				width: lWidth,
				align: 'left',
			})
			.text(
				formatCurrency(myOrder.total),
				totalsValueX,
				totalsY + (myOrder?.discount > 0 ? 58 : 43),
				{
					width: rWidth,
					align: 'right',
				}
			);

		// Payment Information
		const paymentY = totalsY + (myOrder?.discount > 0 ? 90 : 75);

		if (!myOrder?.isPaid && myOrder?.paidAmount > 0) {
			doc
				.fontSize(11)
				.fillColor(darkColor)
				.text('Paid Amount:', totalsLabelX, paymentY, { width: lWidth, align: 'left' })
				.text(formatCurrency(myOrder?.paidAmount), totalsValueX, paymentY, {
					width: rWidth,
					align: 'right',
				})
				.fillColor('#ef4444')
				.text('Due Amount:', totalsLabelX, paymentY + 15, { width: lWidth, align: 'left' })
				.text(formatCurrency(myOrder?.dueAmount), totalsValueX, paymentY + 15, {
					width: rWidth,
					align: 'right',
				});
		}

		// Footer
		const footerY = doc.page.height - 100;

		doc
			.fontSize(9)
			.fillColor(grayColor)
			.text('Thank you for your purchase!', 50, footerY, { align: 'center', width: 500 })
			.text('For any queries, please contact us at ' + companyInfo?.phone, 50, footerY + 14, {
				align: 'center',
				width: 500,
			})
			.text('This is a computer-generated invoice.', 50, footerY + 28, {
				align: 'center',
				width: 500,
			});

		// Finalize PDF
		doc.end();
	} catch (error: any) {
		console.error('Invoice generation error:', error?.message);

		if (!res.headersSent) {
			res.status(500).json({
				message: 'Failed to generate invoice',
				error: error?.message,
			});
		}
	}
};

export default downloadInvoice;
