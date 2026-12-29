"use client";

export default function ErrorPage() {
  return (
    <div className="py-16 text-center">
      <p className="mb-4 text-stone-600">We could not load the menu. Check that FastAPI is running on port 8000.</p>
      <button onClick={() => window.location.reload()} className="rounded-full bg-orange-600 px-6 py-3 font-semibold text-white">
        Try again
      </button>
    </div>
  );
}
