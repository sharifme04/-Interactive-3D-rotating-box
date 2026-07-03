import type { SceneStats } from '../../hooks/useSceneExperience';
import styles from './Scene.module.css';

interface SceneHudProps {
  stats: SceneStats;
}

/** Heads-up overlay: click counter, last pointer position and usage hints. */
export function SceneHud({ stats }: SceneHudProps) {
  const { clickCount, lastPointer } = stats;

  return (
    <>
      <div className={styles.panel}>
        <h3 className={styles.title}>3D Box Demo</h3>
        <p className={styles.stat}>
          Clicks: <strong>{clickCount}</strong>
        </p>
        {lastPointer && (
          <p className={styles.coords}>
            Last click: ({Math.round(lastPointer.x)}, {Math.round(lastPointer.y)})
          </p>
        )}
        <p className={styles.hint}>Click the box to change its color!</p>
      </div>

      <div className={styles.instructions}>
        🖱️ Click the box • 🔄 Drag to orbit • 📦 3D with Three.js
      </div>
    </>
  );
}
