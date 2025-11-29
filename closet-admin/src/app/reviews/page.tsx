'use client';
import React from 'react';
import { NextPage } from 'next';
import { BackendPageTable, BackendTableObjectProps } from '@/components/library';

import { formFields, tableFields, fields } from './config';

const table: BackendTableObjectProps = {
	title: 'Reviews',
	path: 'reviews',

	fields: tableFields,

	menu: [
		{
			type: 'edit-modal',
			title: 'Edit',
			layout: formFields,
		},

		{
			type: 'view-modal',
			title: 'Quick View',
			fields: fields,
		},
	],
};

const BannersPage: NextPage = () => {
	return <BackendPageTable table={table} />;
};

export default BannersPage;
