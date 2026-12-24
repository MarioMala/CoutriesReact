/** @format */

import styles from './Header.module.css';

export function Header() {
	return (
		<>
			<div className={styles.header}>
				<div className={styles.logo}>
					<h1>Where in the world?</h1>
				</div>
				<button className={styles.mode}>
					<span>Dark Mode</span>
					<img src='/img/moon.svg' />
				</button>
			</div>
		</>
	);
}
