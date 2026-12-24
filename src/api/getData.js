/** @format */

import { API_URL_ALL, API_KEY } from '../constans/api';

export const getData = async () => {
	const response = await fetch(API_URL_ALL, {
		headers: { Authorization: `Bearer ${API_KEY}` },
	});
	if (!response.ok) throw new Error(`HTTP ${response.status}`);
	const json = await response.json();
	return json.data.objects;
};
