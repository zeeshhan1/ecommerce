import styles from "./Skeleton.module.css";
function Skeleton({ width, height, className }) {
  return (
    <div
      className={`${className} ${styles.skeleton}`}
      style={{ width, height }}
    ></div>
  );
}
export default Skeleton;
