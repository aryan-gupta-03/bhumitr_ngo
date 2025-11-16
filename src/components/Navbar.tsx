import Link from "next/link";
import { siteConfig } from "@/config/site";

export function Navbar() {
	return (
		<header className="sticky top-0 z-40 w-full border-b border-black/10 bg-background/80 backdrop-blur">
			<div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
				<Link href="/" className="flex items-baseline gap-2">
					<span className="text-lg font-semibold tracking-tight">{siteConfig.name}</span>
					<span className="hidden text-xs text-zinc-500 sm:inline">{siteConfig.tagline}</span>
				</Link>
				<nav className="flex items-center gap-6 text-sm">
					{siteConfig.nav.map((item) => (
						<Link
							key={item.href}
							href={item.href}
							className="text-foreground/80 hover:text-foreground transition-colors"
						>
							{item.label}
						</Link>
					))}
					<Link
						href={siteConfig.donateUrl || "/join"}
						className="inline-flex items-center rounded-full bg-primary px-4 py-2 text-primary-foreground shadow-sm transition-opacity hover:opacity-90"
					>
						Support
					</Link>
				</nav>
			</div>
		</header>
	);
}


