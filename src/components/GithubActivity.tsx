import type { TFunction } from 'i18next';
import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';

const EVENTS_URL = 'https://api.github.com/users/JulienLach/events/public';

function formatRelativeTime(date: Date, t: TFunction): string {
	const seconds = Math.floor((Date.now() - date.getTime()) / 1000);
	if (seconds < 60) return t('github.justNow');

	const minutes = Math.floor(seconds / 60);
	if (minutes < 60) return t('github.minutesAgo', { count: minutes });

	const hours = Math.floor(minutes / 60);
	if (hours < 24) return t('github.hoursAgo', { count: hours });

	const days = Math.floor(hours / 24);
	return t('github.daysAgo', { count: days });
}

export default function GithubActivity() {
	const { t } = useTranslation();
	// On stocke la date brute (pas le texte formaté) pour que le libellé se re-traduise au changement de langue.
	const [lastActive, setLastActive] = useState<Date | null>(null);
	const hasFetched = useRef(false);

	useEffect(() => {
		if (hasFetched.current) return;
		hasFetched.current = true;

		fetch(EVENTS_URL)
			.then((res) => res.json())
			.then((events: { created_at: string }[]) => {
				if (events[0]) setLastActive(new Date(events[0].created_at));
			})
			.catch(() => {});
	}, []);

	if (lastActive === null) return null;

	return (
		<a href="https://github.com/JulienLach" target="_blank" rel="noopener" className="github-activity">
			{t('github.active', { time: formatRelativeTime(lastActive, t) })}
		</a>
	);
}
