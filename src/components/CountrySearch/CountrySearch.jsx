/** @format */

import styles from './CountrySearch.module.css';

export function CountrySearch() {
	return (
		<div className={styles.searchBox}>
			<input class='input-text' type='text' placeholder='Search for a country'></input>
			<select name='region' id='region' class='select-region'>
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
