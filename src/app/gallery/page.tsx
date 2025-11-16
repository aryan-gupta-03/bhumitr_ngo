export const metadata = {
	title: "Gallery"
};
import photos from "@/data/gallery.json";
import { PhotoGrid, type PhotoItem } from "@/components/PhotoGrid";
import { siteConfig } from "@/config/site";

export default function GalleryPage() {
	const items = photos as PhotoItem[];
	return (
		<section className="py-10">
			<h1 className="text-3xl font-semibold">Gallery</h1>
			<p className="mt-2 text-zinc-600">
				Photos from our events and community work.
			</p>
			{siteConfig.galleryDriveUrl ? (
				<div className="mt-4">
					<a
						className="inline-flex items-center rounded border border-black/10 px-3 py-2 text-sm hover:bg-black/5"
						href={siteConfig.galleryDriveUrl}
						target="_blank"
					>
						Open full gallery on Google Drive
					</a>
				</div>
			) : null}
			<div className="mt-6">
				<PhotoGrid photos={items} />
			</div>
		</section>
	);
}


