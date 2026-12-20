import { Link } from 'react-router';

export default function Header() {
	return (
		<header className="header">
			<Link to="/" className="home">
				Julien Lach
			</Link>
		</header>
	);
}
