import { useState } from "react";
import type { ReactElement } from "react";
import styles from "./index.module.css";

// Tab data structure
interface TabData {
  id: number;
  icon: ReactElement;
  label: string;
  title: string;
  description: string;
  image: string;
}

const tabs: TabData[] = [
  {
    id: 1,
    icon: <img src="src/assets/vectors/Feather.svg" alt="tabIcon1" />,
    label: "منو شماره یک",
    title: "منو شماره یک",
    description:
      "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ، و با استفاده از طراحان گرافیک است، چاپگرها و متون بلکه روزنامه و مجله در ستون و برای شرایط فعلی تکنولوژی مورد نیاز، و کاربردهای متنوع با هدف بهبود ابزارهای کاربردی می باشد، کتابهای زیادی در شصت و سه درصد گذشته حال و آینده، شناخت فراوان جامعه و متخصصان را می طلبد..",
    image: "src/assets/images/tabVideo.svg",
  },
  {
    id: 2,
    icon: (
        <img src="src/assets/vectors/Vector.svg" alt="tabIcon1" />
    ),
    label: "منو شماره دوم",
    title: "منو شماره دوم",
    description:
      "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ، و با استفاده از طراحان گرافیک است، چاپگرها و متون بلکه روزنامه و مجله در ستون و برای شرایط فعلی تکنولوژی مورد نیاز، و کاربردهای متنوع با هدف بهبود ابزارهای کاربردی می باشد، کتابهای زیادی در شصت و سه درصد گذشته حال و آینده، شناخت فراوان جامعه و متخصصان را می طلبد..",
    image: "src/assets/images/tabVideo.svg",
  },
  {
    id: 3,
    icon: (
      <img src="src/assets/vectors/Vector-1.svg" alt="tabIcon1" />
    ),
    label: "منو شماره سوم",
    title: "منو شماره سوم",
    description:
      "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ، و با استفاده از طراحان گرافیک است، چاپگرها و متون بلکه روزنامه و مجله در ستون و برای شرایط فعلی تکنولوژی مورد نیاز، و کاربردهای متنوع با هدف بهبود ابزارهای کاربردی می باشد، کتابهای زیادی در شصت و سه درصد گذشته حال و آینده، شناخت فراوان جامعه و متخصصان را می طلبد..",
    image: "src/assets/images/tabVideo.svg",
  },
  {
    id: 4,
    icon: (
     <img src="src/assets/vectors/Flag.svg" alt="tabIcon1" />
    ),
    label: "منو شماره چهارم",
    title: "منو شماره چهارم",
    description:
      "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ، و با استفاده از طراحان گرافیک است، چاپگرها و متون بلکه روزنامه و مجله در ستون و برای شرایط فعلی تکنولوژی مورد نیاز، و کاربردهای متنوع با هدف بهبود ابزارهای کاربردی می باشد، کتابهای زیادی در شصت و سه درصد گذشته حال و آینده، شناخت فراوان جامعه و متخصصان را می طلبد..",
    image: "src/assets/images/tabVideo.svg",
  },
];

function TabMenu() {
  const [activeTab, setActiveTab] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const activeTabData = tabs[activeTab];

  const handleImageClick = () => {
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  return (
    <div className={styles.tabContainer}>
      <div className={styles.headerBox}>
        <h2 className={styles.headerTitle}>
          <div
            style={{
              width: "8px",
              height: "8px",
              backgroundColor: "#DFFCA1",
              borderRadius: "50%",
            }}
          />{" "}
          تب منو
        </h2>
        <h2 className={styles.headerTitle2}>Tab Menu</h2>
      </div>

      <div className={styles.tabsBoxWrapper}>
        <div className={styles.tabsBox}>
          {tabs.map((tab, index) => (
            <button
              key={tab.id}
              className={`${styles.tab} ${
                index === activeTab ? styles.active : ""
              }`}
              onClick={() => setActiveTab(index)}
              aria-label={tab.label}
            >
              <span className={styles.tabIcon}>{tab.icon}</span>
              <span className={styles.tabLabel}>{tab.label}</span>
            </button>
          ))}
        </div>
        <div className={styles.contentBox}>
          <div className={styles.contentText}>
            <h3 className={styles.contentTitle}>
              <span className={styles.titleIcon}>{activeTabData.icon}</span>
              {activeTabData.title}
            </h3>
            <p className={styles.contentDescription}>
              {activeTabData.description}
            </p>
            <button className={styles.contentButton}>
              اطلاعات بیشتر
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M6 12L2 8L6 4M2 8H14"
                  stroke="white"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>
          <div className={styles.contentImage}>
            <div 
              className={styles.contentImageWrapper}
              onClick={handleImageClick}
              style={{ cursor: 'pointer' }}
            >
              <img src={activeTabData.image} alt={activeTabData.title} />
            </div>

            <div className={styles.playButton}>
            
            </div>
          </div>
        </div>
      </div>

      {isModalOpen && (
        <div className={styles.modalOverlay} onClick={handleCloseModal}>
          <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
            <div className={styles.modalHeader}>
              <h3 className={styles.modalTitle}>
              پاپ آپ ویدیو
                {/* <span className={styles.titleIcon}>{activeTabData.icon}</span> */}
                {/* {activeTabData.title} */}
              </h3>
              <button 
                className={styles.modalCloseButton}
                onClick={handleCloseModal}
                aria-label="Close modal"
              >
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M18 6L6 18M6 6L18 18"
                    stroke="#094020"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            </div>
            <div className={styles.modalImageContainer}>
              <img 
                src={activeTabData.image} 
                alt={activeTabData.title}
                className={styles.modalImage}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default TabMenu;
