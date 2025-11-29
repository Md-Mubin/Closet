import './globals.css';
import type { Metadata } from 'next';
import { Provider } from '@/components/ui/provider';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import { CartProvider } from '@/components/contexts/CartContext';
import { Toaster } from '@/components/ui/toaster';
import { Providers } from './Providers';
import Script from 'next/script';

export const metadata: Metadata = {
	title: 'Closet 24/7',
	description: 'Closet 24/7',
};

export const viewport = {
	width: 'device-width',
	initialScale: 1,
	maximumScale: 1,
	userScalable: 'no',
};
//deploy1
export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang='en'>
			<head>
				<Script
					id='gtm-script'
					strategy='afterInteractive'
					dangerouslySetInnerHTML={{
						__html: `
							(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
							new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
							j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
							'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
							})(window,document,'script','dataLayer','GTM-TMH9KT8P');
						`,
					}}
				/>
				{/* Meta Pixel Code */}
				{/* <Script
					id='meta-pixel'
					strategy='afterInteractive'
					dangerouslySetInnerHTML={{
						__html: `
							!function(f,b,e,v,n,t,s)
							{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
							n.callMethod.apply(n,arguments):n.queue.push(arguments)};
							if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
							n.queue=[];t=b.createElement(e);t.async=!0;
							t.src=v;s=b.getElementsByTagName(e)[0];
							s.parentNode.insertBefore(t,s)}(window, document,'script',
							'https://connect.facebook.net/en_US/fbevents.js');
							fbq('init', '662878156891694');
							fbq('track', 'PageView');
						`,
					}}
				/> */}
				<link
					rel='preconnect'
					href='https://fonts.googleapis.com'
				/>
				<link
					rel='preconnect'
					href='https://fonts.gstatic.com'
					crossOrigin=''
				/>
				<link
					href='https://fonts.googleapis.com/css2?family=Zalando+Sans+Expanded:ital,wght@0,100..900;1,100..900&display=swap'
					rel='stylesheet'
				/>
			</head>
			<body>
				{/* Google Tag Manager (noscript) */}
				<noscript>
					<iframe
						src='https://www.googletagmanager.com/ns.html?id=GTM-TMH9KT8P'
						height='0'
						width='0'
						style={{ display: 'none', visibility: 'hidden' }}
					/>
				</noscript>

				{/* Meta Pixel (noscript) */}
				{/* <noscript>
					<img
						height='1'
						width='1'
						style={{ display: 'none' }}
						src='https://www.facebook.com/tr?id=662878156891694&ev=PageView&noscript=1'
						alt=''
					/>
				</noscript> */}
				<CartProvider>
					<Provider defaultTheme='light'>
						<Providers>{children}</Providers>
						<Toaster />
					</Provider>
				</CartProvider>
			</body>
		</html>
	);
}
