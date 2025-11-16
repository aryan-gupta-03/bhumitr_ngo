import Image from "next/image";

export type EventItem = {
	id: string;
	title: string;
	date: string;
	location: string;
	image?: string;
	description?: string;
};

export function EventCard({ event }: { event: EventItem }) {
	return (
		<article className="overflow-hidden rounded-xl border border-black/10 bg-white shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-lg dark:bg-zinc-900">
			{event.image ? (
				<div className="relative aspect-[16/9] w-full">
					<Image
						src={event.image}
						alt={event.title}
						fill
						className="object-cover"
						sizes="(max-width: 768px) 100vw, 33vw"
					/>
				</div>
			) : null}
			<div className="p-4">
				<div className="text-sm text-zinc-500">
					<time dateTime={event.date}>
						{new Date(event.date).toLocaleDateString(undefined, {
							year: "numeric",
							month: "short",
							day: "numeric"
						})}
					</time>{" "}
					• {event.location}
				</div>
				<h3 className="mt-1 text-lg font-semibold tracking-tight">{event.title}</h3>
				{event.description ? (
					<p className="mt-1 text-sm text-zinc-600">{event.description}</p>
				) : null}
			</div>
		</article>
	);
}


