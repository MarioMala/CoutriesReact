/** @format */

import { Header } from '../components/Header/Header';
import { Main } from '../components/Main/Main';
import { CountrySearch } from '../components/CountrySearch/CountrySearch';
export function MainPage() {
	return (
		<>
			<Header />
			<CountrySearch />
			<Main />
		</>
	);
}
