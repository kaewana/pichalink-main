import Link from "next/link";
import Image from "next/image";
import AuthControls from "../../components/AuthControls";

// generic provider type that covers photographers, videographers, editors, etc.

type Provider = {
	id: number;
	name: string;
	location: string;
	profession: string; // photographer, videographer, video editor, etc.
	rating: string;
	price: string;
	description?: string;
	avatarUrl?: string;
};

const providers: Provider[] = [
	{ id: 1, name: "Alex Mwangi", location: "Westlands", profession: "Photographer", rating: "4.8", price: "KES 3,000/hr", description: "Passionate street photographer.", avatarUrl: "https://via.placeholder.com/150" },
	{ id: 2, name: "Sarah Kimani", location: "Kileleshwa", profession: "Photographer", rating: "4.7", price: "KES 2,500/hr", description: "Portrait specialist.", avatarUrl: "https://via.placeholder.com/150" },
	{ id: 3, name: "John Kamau", location: "CBD", profession: "Photographer", rating: "4.9", price: "KES 4,000/hr", description: "Fashion enthusiast.", avatarUrl: "https://via.placeholder.com/150" },
	{ id: 4, name: "Amina Yusuf", location: "Mombasa", profession: "Videographer", rating: "4.6", price: "KES 2,200/hr", description: "Weddings and events.", avatarUrl: "https://via.placeholder.com/150" },
	{ id: 5, name: "Brian Otieno", location: "Nairobi", profession: "Video Editor", rating: "4.8", price: "KES 3,200/hr", description: "Corporate videos.", avatarUrl: "https://via.placeholder.com/150" },
	{ id: 6, name: "Mercy Njeri", location: "Kisumu", profession: "Wedding Photographer", rating: "4.9", price: "KES 5,000/hr", description: "Capturing love stories.", avatarUrl: "https://via.placeholder.com/150" },
];

type ExplorePageProps = {
	searchParams?: Promise<{
		q?: string;
	}>;
};

export default async function ExplorePage({ searchParams }: ExplorePageProps) {
	const resolvedSearchParams = await searchParams;
	const query = (resolvedSearchParams?.q || "").trim();
	const normalizedQuery = query.toLowerCase();

	const filteredProviders = providers.filter((provider) => {
		if (!normalizedQuery) {
			return true;
		}

		return (
			provider.name.toLowerCase().includes(normalizedQuery) ||
			provider.location.toLowerCase().includes(normalizedQuery) ||
			provider.profession.toLowerCase().includes(normalizedQuery)
		);
	});

	return (
		<div className="min-h-screen bg-white text-[#1A1A1A]">
			<nav className="sticky top-0 z-50 bg-white border-b border-gray-200">
				<div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
					<h1 className="text-xl font-bold">PichaLink</h1>
<AuthControls />
				</div>
			</nav>

			<section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
				<h2 className="text-3xl font-bold mb-2">Search service providers</h2>
				<p className="text-gray-600">
					{query
						? `Showing results for "${query}"`
						: "Browse trusted providers near you"}
				</p>

				<form
					action="/explore"
					method="get"
					className="mt-6 max-w-3xl flex items-center gap-2 rounded-2xl border border-gray-200 bg-white p-2 shadow-sm"
				>
					<input
						type="text"
						name="q"
						defaultValue={query}
						placeholder="Search by name, location, or profession"
						className="flex-1 px-4 py-3 text-sm outline-none"
					/>
					<button
						type="submit"
						className="rounded-xl bg-[#FFD700] px-5 py-3 text-sm font-semibold text-[#1A1A1A]"
					>
						Search
					</button>
					{query ? (
						<Link
							href="/explore"
							className="rounded-xl border border-gray-300 px-4 py-3 text-sm font-medium"
						>
							Clear
						</Link>
					) : null}
				</form>
			</section>

			<section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
				{filteredProviders.length === 0 ? (
					<div className="text-center py-20">
						<p className="text-lg font-medium">No providers found</p>
						<p className="text-sm text-gray-500 mt-2">
							Try searching by location or profession
						</p>
					</div>
				) : (
					<div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
						{filteredProviders.map((provider) => (
							<Link
								href={`/profile/${provider.id}`}
								key={provider.id}
								className="rounded-2xl border p-4 hover:shadow-sm transition block"
							>
								{provider.avatarUrl ? (
									<Image
										className="w-full h-40 object-cover rounded-xl mb-4"
										src={provider.avatarUrl}
										alt={provider.name}
										width={400}
										height={240}
									/>
								) : (
									<div className="h-40 bg-gray-200 rounded-xl mb-4" />
								)}
								<div className="flex items-start justify-between gap-2">
									<div>
										<h3 className="font-semibold">{provider.name}</h3>
										<p className="text-sm text-gray-500">{provider.location}</p>
									</div>
									<span className="text-sm font-medium whitespace-nowrap">{provider.price}</span>
								</div>
								<p className="mt-1 text-sm">{provider.profession}</p>
								<p className="mt-2 text-sm">⭐ {provider.rating}</p>
								{provider.description && (
									<p className="mt-1 text-xs text-gray-500">{provider.description}</p>
								)}
							</Link>
						))}					</div>
				)}
			</section>
		</div>
	);
}
