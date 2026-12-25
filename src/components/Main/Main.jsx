/** @format */

import styles from './Main.module.css';
import { useLoaderData } from 'react-router-dom';
import { Country } from '../Country/Country';

export function Main() {
	const countries = useLoaderData();

	return (
		<ul className={styles.main}>
			{countries.map(country => {
				const name = country.names.common;
				const population = country.population;
				const region = country.region;
				const capital = country.capitals?.[0]?.name ? country.capitals?.[0]?.name : 'Brak stolicy';
				const flag = country.flag.url_png;
				const alt = country.flag.description;

				return (
					<Country
						key={name}
						name={name}
						population={population}
						region={region}
						capital={capital}
						flag={flag}
						alt={alt}
					/>
				);
			})}
		</ul>
	);
}
