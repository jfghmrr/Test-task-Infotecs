import { useRef } from "react";
import styles from "./ResizeHandle.module.css";

export function ResizeHandle({ onResize }) {
  const dragging = useRef(false);
  const lastX = useRef(0);

  const handleMouseDown = (e) => {
    e.preventDefault();
    dragging.current = true;
    lastX.current = e.clientX;

    const onMouseMove = (ev) => {
      if (!dragging.current) return;
      onResize(ev.clientX - lastX.current);
      lastX.current = ev.clientX;
    };

    const onMouseUp = () => {
      dragging.current = false;
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseup", onMouseUp);
    };

    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseup", onMouseUp);
  };

  return <div className={styles.handle} onMouseDown={handleMouseDown} />;
}
