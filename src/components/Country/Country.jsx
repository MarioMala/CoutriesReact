/** @format */

import styles from './Country.module.css';

export function Country({ name, population, region, capital, flag, alt }) {
	return (
		<li className={styles.country}>
			<div className={styles.imgBox}>
				<img src={flag} alt={alt} />
			</div>

			<div className={styles.textBox}>
				<h2>{`Nazwa: ${name}`}</h2>
				<p>{`Region: ${region}`}</p>
				<p>{`Stolica: ${capital}`}</p>
				<span> {`Populacja: ${population}`} </span>
			</div>
		</li>
	);
}
