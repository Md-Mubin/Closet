import { URL } from '../..';
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

// Create Delivery API
export const deliveryApi = createApi({
	reducerPath: 'deliveryApi',
	baseQuery: fetchBaseQuery({
		baseUrl: `${URL.api}/api`,
		prepareHeaders: (headers, { getState }) => {
			const token = process?.env?.NEXT_PUBLIC_PATHAO_AUTH_TOKEN || '';
			// console.log('token:', token);
			if (token) {
				headers.set('authorization', token);
			}
		},
	}),
	tagTypes: ['PathaoOrderDelivery'],
	endpoints: builder => ({
		// getDeliveryAuthToken: builder.mutation<
		// 	{ token: string },
		// 	{ clientId: string; clientSecret: string }
		// >({
		// 	query: credentials => ({
		// 		url: '/auth/token',
		// 		method: 'POST',
		// 		body: credentials,
		// 	}),
		// }),
		getCities: builder.query<any, void>({
			query: () => '/pathao/get-cities',
		}),
		getZonesByCityId: builder.query<any, string>({
			query: cityId => `/pathao/get-zones?cityId=${cityId}`,
		}),
		getAreasByZoneId: builder.query<any, string>({
			query: zoneId => `pathao/get-areas?zoneId=${zoneId}`,
		}),
		sendDeliveryInfo: builder.mutation<any, any>({
			query: (data: any) => ({
				url: '/pathao/deliveries',
				method: 'POST',
				body: data,
			}),
			  // Invalidate after success to trigger re-fetch of this specific order
			  invalidatesTags: (result, error, data) => [
				{ type: 'PathaoOrderDelivery', id: data?.formData?.orderId },
			  ],
		}),
		getPathaoOrderDelivery: builder.query({
			query: (id: string) => `/pathao/pathao-order-delivery/${id}`,
			providesTags: (result, error, id) => [{ type: 'PathaoOrderDelivery', id }],
		  }),
		fetchLocationFromAddress: builder.mutation<any, any>({
			query: body => ({
				url: '/pathao/find-address',
				method: 'POST',
				body,
			}),
		}),
	}),
});

export const {
	// useGetDeliveryAuthTokenMutation,
	useGetCitiesQuery,
	useGetZonesByCityIdQuery,
	useGetAreasByZoneIdQuery,
	useSendDeliveryInfoMutation,
	useFetchLocationFromAddressMutation,
	useGetPathaoOrderDeliveryQuery
} = deliveryApi;
