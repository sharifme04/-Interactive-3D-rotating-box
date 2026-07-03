import { useSceneExperience } from '../../hooks/useSceneExperience';
import { SceneHud } from './SceneHud';
import styles from './Scene.module.css';

/** Full-viewport interactive Three.js box scene with an overlaid HUD. */
export function Scene() {
  const { containerRef, stats } = useSceneExperience();

  return (
    <div className={styles.root}>
      <div ref={containerRef} className={styles.canvas} />
      <SceneHud stats={stats} />
    </div>
  );
}
