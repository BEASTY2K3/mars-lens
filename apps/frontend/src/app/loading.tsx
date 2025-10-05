export default function Loading() {
  return (
    <div className="min-h-screen bg-mars-dark flex items-center justify-center">
      <div className="text-center">
        <div className="w-16 h-16 border-4 border-mars-red border-t-transparent rounded-full animate-spin mx-auto mb-4" />
        <p className="text-white text-lg">Loading Mars Explorer...</p>
        <p className="text-gray-400 text-sm mt-2">Preparing your journey to the Red Planet</p>
      </div>
    </div>
  );
}
