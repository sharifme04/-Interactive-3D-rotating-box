import { useEffect, useRef, useState } from 'react';

import { SceneExperience } from '../three/SceneExperience';

export interface SceneStats {
  clickCount: number;
  lastPointer: { x: number; y: number } | null;
}

const INITIAL_STATS: SceneStats = { clickCount: 0, lastPointer: null };

/**
 * Mounts a {@link SceneExperience} into the returned container ref and exposes
 * its interaction stats reactively. The experience is fully disposed on unmount
 * (and on React 19 StrictMode's mount/unmount/mount cycle in development).
 */
export function useSceneExperience() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [stats, setStats] = useState<SceneStats>(INITIAL_STATS);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const experience = new SceneExperience(container);
    experience.setPickListener(({ clickCount, pointer }) => {
      setStats({ clickCount, lastPointer: pointer });
    });
    experience.start();

    return () => experience.dispose();
  }, []);

  return { containerRef, stats };
}
