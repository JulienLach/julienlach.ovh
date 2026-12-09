import { useTranslation } from 'react-i18next';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';
import type { Project, ScreenshotSrc } from '../data/projects';
import type { Language } from '../i18n';
import type { LightboxImage } from './Lightbox';

const SCREENSHOT_CLASS = {
	desktop: 'project-screenshot-desktop',
	tablet: 'project-screenshot-tablet',
	mobile: 'project-screenshot-mobile',
} as const;

function resolveSrc(src: ScreenshotSrc, language: Language): string {
	return typeof src === 'string' ? src : src[language];
}

type Props = {
	project: Project;
	onOpenLightbox: (image: LightboxImage) => void;
};

export default function ProjectCard({ project, onOpenLightbox }: Props) {
	const { ref, visible } = useRevealOnScroll<HTMLLIElement>();
	const { t, i18n } = useTranslation();
	const language = (i18n.resolvedLanguage ?? 'fr') as Language;
	const projectKey = `projects.${project.id}`;

	return (
		<li ref={ref} id={project.id} className={`project-card${visible ? ' visible' : ''}`}>
			{project.screenshotRows.map((row, rowIndex) => (
				<div className="project-screenshots-row" key={rowIndex}>
					{row.screenshots.map((shot) => {
						const alt = t(`${projectKey}.screenshots.${shot.altKey}`);
						const src = resolveSrc(shot.src, language);
						return (
							<div
								className="screenshot-wrap"
								key={shot.altKey}
								onClick={() => onOpenLightbox({ src, alt, variant: row.variant })}
							>
								<img
									src={src}
									alt={alt}
									width={shot.width}
									height={shot.height}
									loading="lazy"
									className={SCREENSHOT_CLASS[row.variant]}
								/>
							</div>
						);
					})}
				</div>
			))}
			<div className="project-header">
				<h3 className="project-name">{project.name}</h3>
				{project.statuses.map((status) => (
					<span className={`project-status ${status}`} key={status}>
						{t(`status.${status}`)}
					</span>
				))}
			</div>
			<p className="project-desc">{t(`${projectKey}.description`)}</p>
			<div className="project-footer">
				<ul className="project-tags">
					{project.tags.map((tag) => (
						<li key={tag}>{t(`tags.${tag}`)}</li>
					))}
				</ul>
				{project.link && (
					<a href={project.link.href} target="_blank" rel="noopener" className="project-link">
						{t(`link.${project.link.label}`)}
						<svg
							xmlns="http://www.w3.org/2000/svg"
							width="12"
							height="12"
							viewBox="0 0 24 24"
							fill="none"
							stroke="currentColor"
							strokeWidth="2"
							strokeLinecap="round"
							strokeLinejoin="round"
						>
							<path d="M7 7h10v10" />
							<path d="M7 17 17 7" />
						</svg>
					</a>
				)}
			</div>
		</li>
	);
}
