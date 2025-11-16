import Image from "next/image";

export type PhotoItem = {
	id: string;
	src: string;
	alt?: string;
};

export function PhotoGrid({ photos }: { photos: PhotoItem[] }) {
	return (
		<div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
			{photos.map((p) => (
				<div key={p.id} className="relative aspect-[4/3] overflow-hidden rounded-xl">
					<Image
						src={p.src}
						alt={p.alt || ""}
						fill
						className="object-cover transition-transform duration-300 hover:scale-105"
						sizes="(max-width: 768px) 50vw, (max-width: 1200px) 25vw, 25vw"
					/>
				</div>
			))}
		</div>
	);
}


