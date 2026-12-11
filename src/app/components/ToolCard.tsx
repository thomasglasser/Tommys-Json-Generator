import { Icons } from './Icons.js'
import { Octicon } from './Octicon.jsx'

interface Props {
	title: string,
	titleIcon?: keyof typeof Octicon | keyof typeof Icons,
	link: string,
	icon?: keyof typeof Icons,
	desc?: string,
	tabIndex?: number,
}
export function ToolCard({ title, desc, link, icon, titleIcon, tabIndex }: Props) {
	if (icon || desc) {
		return <a class="tool-card" href={link} tabIndex={tabIndex}>
			{icon && Icons[icon]}
			<div>
				<ToolHead title={title} titleIcon={titleIcon} />
				<p>{desc}</p>
			</div>
		</a>
	}

	return <a class="tool-card" href={link} tabIndex={tabIndex}>
		<ToolHead title={title} titleIcon={titleIcon} />
	</a>
}

function ToolHead({ title, titleIcon }: Pick<Props, 'title' | 'titleIcon'>) {
	return <h3 class="text-[1.17em]">
		{title}
		{titleIcon && (titleIcon in Octicon ? (Octicon as any)[titleIcon] : (Icons as any)[titleIcon])}
	</h3>
}
