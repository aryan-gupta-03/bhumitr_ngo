import Link from "next/link";
import { siteConfig } from "@/config/site";

export function Footer() {
	return (
		<footer className="mt-16 border-t border-black/10">
			<div className="mx-auto max-w-6xl px-4 py-10 text-sm text-zinc-600">
				<div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
					<div>
						<div className="text-base font-medium text-foreground">{siteConfig.name}</div>
						<p className="mt-2 max-w-sm">{siteConfig.tagline}</p>
						<p className="mt-2">{siteConfig.address}</p>
					</div>
					<div>
						<div className="text-base font-medium text-foreground">Links</div>
						<ul className="mt-2 space-y-2">
							{siteConfig.nav.map((item) => (
								<li key={item.href}>
									<Link href={item.href} className="hover:text-foreground">
										{item.label}
									</Link>
								</li>
							))}
						</ul>
					</div>
					<div>
						<div className="text-base font-medium text-foreground">Connect</div>
						<ul className="mt-2 space-y-2">
							<li>
								<a href={`mailto:${siteConfig.contact.email}`} className="hover:text-foreground">
									{siteConfig.contact.email}
								</a>
							</li>
							<li>
								<a href={siteConfig.contact.whatsapp} className="hover:text-foreground" target="_blank">
									WhatsApp
								</a>
							</li>
							<li>
								<a href={siteConfig.social.instagram} target="_blank" className="hover:text-foreground">
									Instagram
								</a>
							</li>
							<li>
								<a href={siteConfig.social.linkedin} target="_blank" className="hover:text-foreground">
									LinkedIn
								</a>
							</li>
							<li>
								<a href={siteConfig.social.facebook} target="_blank" className="hover:text-foreground">
									Facebook
								</a>
							</li>
						</ul>
					</div>
				</div>
				<div className="mt-10 text-xs text-zinc-500">
					© {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
				</div>
			</div>
		</footer>
	);
}


