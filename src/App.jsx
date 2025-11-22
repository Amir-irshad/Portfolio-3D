import React, { Suspense } from 'react';
import ThreeBackground from './components/ThreeBackground';
import Overlay from './components/Overlay';

function App() {
  return (
    <div className="relative w-full h-screen">
      {/* The 3D Canvas (Background) */}
      <Suspense fallback={<div className="text-white text-center pt-20">Loading 3D Assets...</div>}>
        <ThreeBackground />
      </Suspense>

      {/* The HTML Content (Foreground) */}
      <Overlay />
    </div>
  );
}

export default App;