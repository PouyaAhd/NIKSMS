import styles from "./index.module.css";

function index() {
  return (
    <div className={styles.endContainer}>
      <img 
        src="src/assets/images/theEnd.svg" 
        alt="The End" 
        className={styles.desktopImage}
      />
      <img 
        src="src/assets/images/theEndResponsive.svg" 
        alt="The End" 
        className={styles.mobileImage}
      />
    </div>
  );
}

export default index;
