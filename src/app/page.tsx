type Release = {
  id: string;
  title: string;
  year?: number;
  coverUrl?: string;
  artist: string;
  reviews: any[];
};

async function getReleases(): Promise<Release[]> {
  const res = await fetch("http://localhost:3000/api/releases", {
    cache: "no-store",
  });
  
  if (!res.ok) {
    throw new Error("Failed to fetch releases");
  }
  
  return res.json();
}

// Helper function to check if URL is likely valid
function isValidImageUrl(url: string | null | undefined): boolean {
  if (!url) return false;
  // Simple check - you can make this more sophisticated
  return url.startsWith('http') && (url.includes('.jpg') || url.includes('.png') || url.includes('.jpeg'));
}

export default async function Home() {
  const releases = await getReleases();

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold mb-8 text-gray-900">Letterboxd for Music</h1>
        
        {releases.length === 0 ? (
          <p className="text-gray-600">No releases yet.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {releases.map((release) => (
              <div key={release.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
                <div className="aspect-square bg-gradient-to-br from-gray-200 to-gray-300 flex items-center justify-center">
                  {/* Only show image if URL looks valid */}
                  {isValidImageUrl(release.coverUrl) ? (
                    <img
                      src={release.coverUrl!}
                      alt={`${release.title} by ${release.artist}`}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    /* Show placeholder for invalid/missing images */
                    <div className="text-gray-500 text-center p-4">
                      <div className="text-4xl mb-2">🎵</div>
                      <div className="text-sm font-medium">{release.title}</div>
                      <div className="text-xs mt-1">by {release.artist}</div>
                    </div>
                  )}
                </div>
                <div className="p-4">
                  <h2 className="font-semibold text-lg truncate">{release.title}</h2>
                  <p className="text-gray-600 text-sm truncate">{release.artist}</p>
                  {release.year && (
                    <p className="text-gray-500 text-sm mt-1">({release.year})</p>
                  )}
                  <div className="mt-3">
                    <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
                      {release.reviews.length} review{release.reviews.length !== 1 ? 's' : ''}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
