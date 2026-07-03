import { lazy, Suspense } from 'react';

// Code-split the Three.js scene into its own chunk so the heavy WebGL/Three
// bundle is fetched on demand instead of blocking the initial page load.
const Scene = lazy(() =>
  import('./components/Scene/Scene').then((module) => ({ default: module.Scene })),
);

function App() {
  return (
    <Suspense fallback={<div className="scene-loading">Loading 3D scene…</div>}>
      <Scene />
    </Suspense>
  );
}

export default App;
