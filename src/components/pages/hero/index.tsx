import React from "react";
import styles from "./index.module.css";
function Hero() {
  return (
    <div className={styles.heroContainer}>
      <h1 className={styles.heroTitle}>
        بزار کٌدت{" "}
        <span className={styles.codeIcon}>
          <img src="/src/assets/vectors/code.svg" alt="code" />
        </span>{" "}
        حرف بزنه...
      </h1>
      <p className={styles.heroDescription}>صفحه ای ساده اما با جزئیات ریز!</p>

      <div>
        <img src="/src/assets/vectors/pointDown.svg" alt="hero" />
      </div>
    </div>
  );
}

export default Hero;
