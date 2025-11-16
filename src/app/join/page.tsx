import { siteConfig } from "@/config/site";

export const metadata = {
	title: "Join Us"
};

export default function JoinPage() {
	return (
		<section className="py-10">
			<h1 className="text-3xl font-semibold">Join Our Community</h1>
			<p className="mt-2 max-w-2xl text-zinc-600">
				Fill out the form below to volunteer or join our community. We&apos;ll get back to you
				soon with next steps.
			</p>
			<div className="mt-6 rounded-lg border border-black/10">
				{/* Replace the src with your live Google Form embed URL */}
				<iframe
					title="Join Us Form"
					src="https://docs.google.com/forms/d/e/1FAIpQLSf-placeholder/viewform?embedded=true"
					width="100%"
					height="900"
					className="w-full rounded-lg"
				/>
			</div>
			<div className="mt-6 text-sm text-zinc-600">
				Prefer messaging? Reach us on{" "}
				<a className="underline" href={siteConfig.contact.whatsapp} target="_blank">
					WhatsApp
				</a>{" "}
				or email{" "}
				<a className="underline" href={`mailto:${siteConfig.contact.email}`}>
					{siteConfig.contact.email}
				</a>
				.
			</div>
		</section>
	);
}


