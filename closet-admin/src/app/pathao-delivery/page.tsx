'use client';
import React from 'react';
import { NextPage } from 'next';
import {
	BackendTableObjectProps,
	BackendPageTable,
} from '@/components/library';

import { formFields, tableFields, fields } from './config';

const deliveryResponseTable: BackendTableObjectProps = {
	title: 'Pathao Delivey',
	path: 'pathao/delivery-responses',
	export: true,
	// button: {
	// 	title: 'Add Delivery',
	// 	isModal: true,
	// 	layout: formFields,

	// },
	fields: tableFields,

	menu: [
		// {
		// 	type: 'edit-modal',
		// 	title: 'Edit',
		// 	layout: formFields,
		// },

		{
			type: 'view-modal',
			title: 'Quick View',
			fields: fields,
		},
		{
			type: 'delete',
			title: 'Delete',
		},
	],
};

const PathaoDeliveryResponsePage: NextPage = () => {
	return <BackendPageTable table={deliveryResponseTable} />;
};

export default PathaoDeliveryResponsePage;
