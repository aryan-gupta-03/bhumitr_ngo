export const metadata = {
	title: "Events"
};

import events from "@/data/events.json";
import { EventCard, type EventItem } from "@/components/EventCard";

export default function EventsPage() {
	const items = (events as EventItem[]).sort(
		(a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
	);
	return (
		<section className="py-10">
			<h1 className="text-3xl font-semibold">Events</h1>
			<p className="mt-2 text-zinc-600">Upcoming drives and past initiatives.</p>
			<div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
				{items.map((e) => (
					<EventCard key={e.id} event={e} />
				))}
			</div>
		</section>
	);
}


