/** @format */

import { useState } from 'react';
import { useLoaderData } from 'react-router-dom';
import styles from './CountrySearch.module.css';
import { Country } from '../Country/Country';

export function CountrySearch() {
	const countries = useLoaderData();
	const [region, setRegion] = useState('search');

	// Lista jest wyliczana przy każdym renderze na podstawie wybranego regionu
	const selectedCountries =
		region === 'search'
			? countries
			: countries.filter(country => country.region.toLowerCase() === region.toLowerCase());

	return (
		<>
			<div className={styles.searchBox}>
				<input
					className='input-text'
					type='text'
					placeholder='Search for a country'
					onChange={e => console.log(e.target.value)}
				/>

				<select
					value={region}
					onChange={e => setRegion(e.target.value)}
					name='region'
					className='select-region'
				>
					<option value='search'>Filter by Region</option>
					<option value='Asia'>Asia</option>
					<option value='Europe'>Europe</option>
					<option value='Americas'>Americas</option>
					<option value='Oceania'>Oceania</option>
					<option value='Africa'>Africa</option>
				</select>
			</div>

			<ul className={styles.coutryBox}>
				{selectedCountries.map(country => (
					<Country
						key={country.names.common}
						name={country.names.common}
						population={country.population}
						region={country.region}
						capital={country.capitals?.[0]?.name || 'Brak stolicy'}
						flag={country.flag.url_png}
						alt={country.flag.description}
					/>
				))}
			</ul>
		</>
	);
}
