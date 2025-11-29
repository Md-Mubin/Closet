import React from 'react';
import PageLayout from '@/components/Layout/PageLayout';
import { getContents } from '@/hooks/getContents';
import ContactUs from '@/components/Category/ContactUs';

type ContactUsPageProps = {};

const Contact = async () => {
	const contents = await getContents();
	return (
		<PageLayout contents={contents}>
			<ContactUs />
		</PageLayout>
	);
};

export default Contact;

//
