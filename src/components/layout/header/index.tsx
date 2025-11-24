import { Hamburger } from "../../../assets/svgs";
import styles from "./index.module.css";

function Header() {
  const handleScrollTo = (elementId: string) => {
    const element = document.getElementById(elementId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
      // Close mobile menu if open
      const menuToggle = document.getElementById(
        "menuToggle"
      ) as HTMLInputElement;
      if (menuToggle) {
        menuToggle.checked = false;
      }
    }
  };

  return (
    <div className={styles.headerContainer}>
      <h1 className={styles.headerTitle}>پویا احدی</h1>
      <nav className={styles.menu}>
        <input type="checkbox" id="menuToggle" className={styles.menuToggle} />
        <label htmlFor="menuToggle" className={styles.menuButton}>
          <Hamburger />
          <span className={styles.menuText}>منو تسک ها</span>
        </label>
        <ul className={styles.menuList}>
          <li>
            <a
              href="#slider"
              onClick={(e) => {
                e.preventDefault();
                handleScrollTo("slider");
              }}
            >
              اسلایدر <div className={styles.sliderBullet}/>
            </a>
          </li>
          <li>
            <a
              href="#tabMenu"
              onClick={(e) => {
                e.preventDefault();
                handleScrollTo("tabMenu");
              }}
            >
              تب منو
              <div className={styles.sliderBullet}/>
            </a>
          </li>
          <li>
            <a
              href="#signup"
              onClick={(e) => {
                e.preventDefault();
                handleScrollTo("signup");
              }}
            >
            
              فرم ثبت نام
              <div className={styles.sliderBullet}/>
            </a>
          </li>
          <li>
            <a
              href="#rangeSlider"
              onClick={(e) => {
                e.preventDefault();
                handleScrollTo("rangeSlider");
              }}
            >
              رنج اسلایدر
              <div className={styles.sliderBullet}/>
            </a>
          </li>
        </ul>
      </nav>
    </div>
  );
}

export default Header;
