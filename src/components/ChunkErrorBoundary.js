import React from "react";

// <Suspense> only handles loading. If a chunk fails to download (offline, or an old
// tab after a new deploy), React.lazy throws and this boundary shows a way to recover.
class ChunkErrorBoundary extends React.Component {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error) {
    console.error("Failed to load this section:", error);
  }

  render() {
    if (!this.state.hasError) return this.props.children;

    return (
      <div
        role="alert"
        className="min-h-screen bg-black text-white flex flex-col items-center justify-center px-4 text-center"
      >
        <p className="text-lg font-semibold mb-4">This section could not be loaded.</p>
        <button
          type="button"
          onClick={() => window.location.reload()}
          className="bg-red-600 hover:bg-red-700 px-5 py-2.5 rounded-lg text-sm font-semibold"
        >
          Reload page
        </button>
      </div>
    );
  }
}

export default ChunkErrorBoundary;
