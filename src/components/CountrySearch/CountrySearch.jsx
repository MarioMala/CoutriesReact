/** @format */

// /** @format */

import { useLoaderData } from 'react-router-dom';
import styles from './CountrySearch.module.css';
import { Country } from '../Country/Country';

export function CountrySearch() {
	const countries = useLoaderData();

	return (
		<div className={styles.searchBox}>
			<input
				className='input-text'
				type='text'
				placeholder='Search for a country'
				onChange={e => console.log(e.target)}
			></input>

			<select
				onChange={e => {
					let regionSelected = e.target.value;

					let selectedCountries = countries.filter(
						country => country.region.toLowerCase() === regionSelected.toLowerCase(),
					);

					if (regionSelected === 'search') {
						selectedCountries = countries;
					}
					selectedCountries.map(country => {
						const name = country.names.common;
						const population = country.population;
						const region = country.region;
						const capital = country.capitals?.[0]?.name ? country.capitals?.[0]?.name : 'Brak stolicy';
						const flag = country.flag.url_png;
						const alt = country.flag.description;

						return <Country
							key={name}
							name={name}
							population={population}
							region={region}
							capital={capital}
							flag={flag}
							alt={alt}
						/>;
					});
				}}
				name='region'
				className='select-region'
			>
				<option value='search'>Filter by Region</option>
				<option value='Asia'>Asia</option>
				<option value='Europe'>Europa</option>
				<option value='Americas'>Americas</option>
				<option value='Oceania'>Oceania</option>
				<option value='Africa'>Africa</option>
			</select>
		</div>
	);
}
