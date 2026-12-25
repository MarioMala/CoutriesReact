/** @format */

import './styles/global.css';
import './styles/theme.css';
import React from 'react';
import ReactDOM from 'react-dom/client';
import { getData } from './api/getData';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { MainPage } from './views/MainPage';
import { CountrySearch } from './components/CountrySearch/CountrySearch';

const router = createBrowserRouter([
	{
		path: '/',
		element: <MainPage />,
		loader: getData,
	},
])

ReactDOM.createRoot(document.getElementById('root')).render(
	<React.StrictMode>
		<RouterProvider router={router} />
	</React.StrictMode>,
);
