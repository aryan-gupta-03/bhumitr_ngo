import Link from "next/link";
import { siteConfig } from "@/config/site";
import photos from "@/data/gallery.json";
import { PhotoGrid, type PhotoItem } from "@/components/PhotoGrid";
import Image from "next/image";
import ngoImage from "@/app/gallery/ngo.png";

export default function Home() {
	return (
		<section className="py-16">
			<div className="mx-auto max-w-6xl px-4">
				<div className="relative overflow-hidden rounded-3xl border border-black/10 bg-gradient-to-br from-white to-green-50 p-8 dark:from-zinc-900 dark:to-zinc-800">
					<div className="mx-auto max-w-3xl text-center sm:text-left">
						<h1 className="text-4xl font-semibold leading-tight tracking-tight animate-fade-in-up">
							{siteConfig.name}
						</h1>
						<p className="mt-3 text-lg text-zinc-700 dark:text-zinc-300 animate-fade-in-up" style={{ animationDelay: ".05s" } as any}>
							{siteConfig.tagline}
						</p>
						{Array.isArray(siteConfig.motto) && siteConfig.motto.length > 0 ? (
							<div className="mt-4 ticker">
								<div className="ticker__track">
									{[...siteConfig.motto, ...siteConfig.motto].map((line, idx) => {
										const trimmed = line.trim();
										const capitalized = trimmed ? trimmed.charAt(0).toUpperCase() + trimmed.slice(1) : trimmed;
										return (
											<span key={line + idx} className="ticker__item">
												{capitalized}
											</span>
										);
									})}
								</div>
							</div>
						) : null}
						<div className="mt-6 flex flex-col gap-3 sm:flex-row">
							<Link
								href={siteConfig.donateUrl || "/join"}
								className="inline-flex items-center justify-center rounded-full bg-primary px-6 py-3 text-primary-foreground shadow-sm transition-opacity hover:opacity-90"
							>
								Donate Now
							</Link>
							<Link
								href="/events"
								className="inline-flex items-center justify-center rounded-full border border-black/10 px-6 py-3 hover:bg-black/5"
							>
								Upcoming Drives
							</Link>
							<Link
								href="/gallery"
								className="inline-flex items-center justify-center rounded-full border border-black/10 px-6 py-3 hover:bg-black/5"
							>
								View Gallery
							</Link>
						</div>
					</div>
					<div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-primary/10 blur-3xl" />
					<div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-primary/10 blur-3xl" />
				</div>

				{/* Initiatives */}
				<div className="mx-auto mt-12 grid max-w-6xl grid-cols-1 gap-6 sm:grid-cols-3">
					<div className="rounded-xl border border-black/10 bg-white p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md dark:bg-zinc-900">
						<div className="text-2xl">👕</div>
						<div className="mt-2 text-sm text-zinc-500">Clothes Drive</div>
						<div className="mt-1 font-medium">Warm clothing for families</div>
					</div>
					<div className="rounded-xl border border-black/10 bg-white p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md dark:bg-zinc-900">
						<div className="text-2xl">🌳</div>
						<div className="mt-2 text-sm text-zinc-500">Plantation Drive</div>
						<div className="mt-1 font-medium">Greening neighborhoods</div>
					</div>
					<div className="rounded-xl border border-black/10 bg-white p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md dark:bg-zinc-900">
						<div className="text-2xl">🤝</div>
						<div className="mt-2 text-sm text-zinc-500">Community Outreach</div>
						<div className="mt-1 font-medium">Volunteering & awareness</div>
					</div>
				</div>

				{/* Our Community */}
				<div className="mx-auto mt-12 grid max-w-6xl grid-cols-1 items-center gap-8 rounded-2xl border border-black/10 bg-white p-6 shadow-sm dark:bg-zinc-900 sm:grid-cols-2">
					<div>
						<h2 className="text-2xl font-semibold">Our Community</h2>
						<p className="mt-2 text-zinc-600 dark:text-zinc-300">
							We organize Clothes Drives, Plantation Drives, and neighborhood clean-ups with volunteers and partners — building a kinder, greener community together.
						</p>
						<div className="mt-4">
							<Link href="/gallery" className="text-sm text-foreground/80 hover:text-foreground">
								Read more →
							</Link>
						</div>
					</div>
					<div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl">
						<Image
							src={ngoImage}
							alt="Our Community"
							fill
							className="object-cover"
							sizes="(max-width: 768px) 100vw, 50vw"
						/>
					</div>
				</div>

				{/* Stories */}
				<div className="mx-auto mt-12 max-w-6xl">
					<h2 className="text-2xl font-semibold">Stories of Impact</h2>
					<div className="mt-4 grid grid-cols-1 gap-6 sm:grid-cols-3">
						<blockquote className="rounded-xl border border-black/10 bg-white p-4 text-sm italic text-zinc-700 dark:bg-zinc-900 dark:text-zinc-300">
							“Winters are harsh. The jacket my daughter received at your Clothes Drive kept her warm through exams.”
							<div className="mt-2 text-xs not-italic text-zinc-500">— Rani, Ward 12</div>
						</blockquote>
						<blockquote className="rounded-xl border border-black/10 bg-white p-4 text-sm italic text-zinc-700 dark:bg-zinc-900 dark:text-zinc-300">
							“Our lane has shade now. Planting those saplings with you made our neighborhood cooler and greener.”
							<div className="mt-2 text-xs not-italic text-zinc-500">— Imran, Community Volunteer</div>
						</blockquote>
						<blockquote className="rounded-xl border border-black/10 bg-white p-4 text-sm italic text-zinc-700 dark:bg-zinc-900 dark:text-zinc-300">
							“I started volunteering on weekends. Meeting families face‑to‑face showed me how small efforts matter.”
							<div className="mt-2 text-xs not-italic text-zinc-500">— Meera, College Student</div>
						</blockquote>
					</div>
				</div>

				{/* Why Support */}
				<div className="mx-auto mt-12 max-w-6xl">
					<h2 className="text-2xl font-semibold">Why Support Our Work</h2>
					<div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
						<div className="rounded-xl border border-black/10 bg-white p-4 text-sm dark:bg-zinc-900">
							<div className="font-medium">Local Impact</div>
							<p className="mt-1 text-zinc-600 dark:text-zinc-300">Your support directly helps families in nearby communities.</p>
						</div>
						<div className="rounded-xl border border-black/10 bg-white p-4 text-sm dark:bg-zinc-900">
							<div className="font-medium">Transparent Use</div>
							<p className="mt-1 text-zinc-600 dark:text-zinc-300">We share outcomes with photos, reports, and open communication.</p>
						</div>
						<div className="rounded-xl border border-black/10 bg-white p-4 text-sm dark:bg-zinc-900">
							<div className="font-medium">Volunteer‑Driven</div>
							<p className="mt-1 text-zinc-600 dark:text-zinc-300">Lean operations and strong volunteers keep costs low, impact high.</p>
						</div>
					</div>
				</div>

				{/* CTA */}
				<div className="mx-auto mt-12 max-w-6xl rounded-2xl border border-black/10 bg-gradient-to-r from-primary/10 to-transparent p-6 text-center sm:text-left">
					<h3 className="text-xl font-semibold">Support the cause</h3>
					<p className="mt-1 text-zinc-600 dark:text-zinc-300">
						Every contribution powers Clothes Drives, Plantation Drives, and community outreach.
					</p>
					<div className="mt-4">
						<Link
							href={siteConfig.donateUrl || "/join"}
							className="inline-flex items-center justify-center rounded-full bg-primary px-6 py-3 text-primary-foreground shadow-sm transition-opacity hover:opacity-90"
						>
							Donate
						</Link>
					</div>
				</div>

				<div className="mx-auto mt-12 max-w-6xl">
					<div className="mb-4 flex items-center justify-between">
						<h2 className="text-2xl font-semibold">Featured Photos</h2>
						<Link href="/gallery" className="text-sm text-foreground/80 hover:text-foreground">
							View all →
						</Link>
					</div>
					<PhotoGrid photos={(photos as PhotoItem[]).slice(0, 8)} />
				</div>
			</div>
		</section>
	);
}
