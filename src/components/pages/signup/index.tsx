import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import styles from "./index.module.css";

function useIsMobile() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  return isMobile;
}

function Signup() {
  const [formData, setFormData] = useState({
    username: "",
    contact: "",
    password: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errors, setErrors] = useState({
    username: "",
    contact: "",
    password: "",
  });
  const [currentWord, setCurrentWord] = useState("Easier");
  const isMobile = useIsMobile();

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentWord((prev) => (prev === "Easier" ? "Better" : "Easier"));
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  const validatePassword = (password: string) => {
    const errors = [];
    if (password.length < 8) {
      errors.push("حداقل باید 8 حرف باشد");
    }
    if (!/\d/.test(password)) {
      errors.push("باید شامل عدد باشد");
    }
    if (!/[؟\-@#%&^]/.test(password)) {
      errors.push("شامل حروف خاص مثل : ؟-#% باشد");
    }
    return errors;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    if (name === "password") {
      const passwordErrors = validatePassword(value);
      setErrors((prev) => ({
        ...prev,
        password: passwordErrors.length > 0 ? passwordErrors.join(", ") : "",
      }));
    } else {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Validate all fields
    const passwordErrors = validatePassword(formData.password);
    const newErrors = {
      username: formData.username.trim() === "" ? "نام کاربری الزامی است" : "",
      contact: formData.contact.trim() === "" ? "شماره تماس الزامی است" : "",
      password: passwordErrors.length > 0 ? passwordErrors[0] : "",
    };

    setErrors(newErrors);

    // Check if form is valid
    if (
      formData.username.trim() !== "" &&
      formData.contact.trim() !== "" &&
      passwordErrors.length === 0
    ) {
      setIsSubmitted(true);
    }
  };

  const handleCancel = () => {
    setFormData({ username: "", contact: "", password: "" });
    setErrors({ username: "", contact: "", password: "" });
  };

  return (
    <div className={styles.signupContainer}>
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
          فرم ثبت نام
        </h2>
        <h2 className={styles.headerTitle2}>Signup Form</h2>
      </div>

      <div className={styles.formWrapper}>
        {!isSubmitted ? (
          <>
            <div className={styles.formSection}>
              <form onSubmit={handleSubmit} className={styles.form}>
                <div className={styles.formGroup}>
                  <label htmlFor="username" className={styles.label}>
                    نام کاربری
                  </label>
                  <input
                    type="text"
                    id="username"
                    name="username"
                    value={formData.username}
                    onChange={handleChange}
                    placeholder="مثلا : حمیدرضا"
                    className={`${styles.input} ${
                      errors.username ? styles.inputError : ""
                    }`}
                  />
                  {errors.username && (
                    <span className={styles.errorText}>{errors.username}</span>
                  )}
                </div>

                <div className={styles.formGroup}>
                  <label htmlFor="contact" className={styles.label}>
                    شماره تماس
                  </label>
                  <input
                    type="tel"
                    id="contact"
                    name="contact"
                    value={formData.contact}
                    onChange={handleChange}
                    placeholder="مثلا : ۰۹۱۲۱۱۴۴۵۵۸۸"
                    className={`${styles.input} ${
                      errors.contact ? styles.inputError : ""
                    }`}
                  />
                  {errors.contact && (
                    <span className={styles.errorText}>{errors.contact}</span>
                  )}
                </div>

                <div className={styles.formGroup}>
                  <label htmlFor="password" className={styles.label}>
                    رمز عبور
                  </label>
                  <input
                    type="password"
                    id="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="رمز عبور مورد نظر خود را وارد کنید ..."
                    className={`${styles.input} ${
                      errors.password ? styles.inputError : ""
                    }`}
                  />

                  <div className={styles.passwordRequirements}>
                    <div
                      className={`${styles.requirement} ${
                        formData.password.length >= 8
                          ? styles.requirementMet
                          : ""
                      }`}
                    >
                      <svg
                        width="12"
                        height="1"
                        viewBox="0 0 12 1"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M12 0.5C12 0.632608 11.9473 0.759786 11.8536 0.853554C11.7598 0.947322 11.6326 1 11.5 1H0.5C0.367392 1 0.240215 0.947322 0.146447 0.853554C0.0526785 0.759786 0 0.632608 0 0.5C0 0.367392 0.0526785 0.240215 0.146447 0.146447C0.240215 0.0526785 0.367392 0 0.5 0H11.5C11.6326 0 11.7598 0.0526785 11.8536 0.146447C11.9473 0.240215 12 0.367392 12 0.5Z"
                          fill="#777777"
                        />
                      </svg>
                      حداقل باید 8 حرف باشد
                    </div>
                    <div
                      className={`${styles.requirement} ${
                        /\d/.test(formData.password)
                          ? styles.requirementMet
                          : ""
                      }`}
                    >
                      <svg
                        width="12"
                        height="1"
                        viewBox="0 0 12 1"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M12 0.5C12 0.632608 11.9473 0.759786 11.8536 0.853554C11.7598 0.947322 11.6326 1 11.5 1H0.5C0.367392 1 0.240215 0.947322 0.146447 0.853554C0.0526785 0.759786 0 0.632608 0 0.5C0 0.367392 0.0526785 0.240215 0.146447 0.146447C0.240215 0.0526785 0.367392 0 0.5 0H11.5C11.6326 0 11.7598 0.0526785 11.8536 0.146447C11.9473 0.240215 12 0.367392 12 0.5Z"
                          fill="#777777"
                        />
                      </svg>
                      باید شامل عدد باشد
                    </div>
                    <div
                      className={`${styles.requirement} ${
                        /[؟\-@#%&^]/.test(formData.password)
                          ? styles.requirementMet
                          : ""
                      }`}
                    >
                      <svg
                        width="12"
                        height="1"
                        viewBox="0 0 12 1"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M12 0.5C12 0.632608 11.9473 0.759786 11.8536 0.853554C11.7598 0.947322 11.6326 1 11.5 1H0.5C0.367392 1 0.240215 0.947322 0.146447 0.853554C0.0526785 0.759786 0 0.632608 0 0.5C0 0.367392 0.0526785 0.240215 0.146447 0.146447C0.240215 0.0526785 0.367392 0 0.5 0H11.5C11.6326 0 11.7598 0.0526785 11.8536 0.146447C11.9473 0.240215 12 0.367392 12 0.5Z"
                          fill="#777777"
                        />
                      </svg>
                      شامل حروف خاص مثل : ؟-#% باشد
                    </div>
                  </div>

                  {errors.password && (
                    <span className={styles.errorText}>{errors.password}</span>
                  )}
                </div>

                <div className={styles.buttonGroup}>
                  <button 
                    type="submit" 
                    className={styles.submitButton}
                    disabled={!formData.username.trim() || !formData.contact.trim() || !formData.password.trim()}
                  >
                    ثبت نام
                    <img
                      src="src/assets/vectors/signup.svg"
                      alt="submit"
                    />
                  </button>
                  <button
                    type="button"
                    onClick={handleCancel}
                    className={styles.cancelButton}
                  >
                    انصراف
                  </button>
                </div>
              </form>
            </div>
            <div className={styles.promotionalSection}>
              <motion.div
                initial={{ opacity: 1, y: 0 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 2 }}
                className={styles.promotionalContent}
              >
                <h2 className={styles.promotionalTitle}>
                  Let's Make{" "}
                  <span className={styles.highlightedWordContainer}>
                    <span className={styles.highlightedWord}>
                      <motion.span
                        key="easier"
                        animate={{
                          y: currentWord === "Easier" ? 0 : 55,
                        }}
                        transition={{ duration: 0.5, ease: "easeInOut" }}
                        className={styles.highlightedWordText}
                      >
                        Easier
                      </motion.span>
                      <motion.span
                        key="better"
                        animate={{
                          y: currentWord === "Better" ? 0 : -55,
                        }}
                        transition={{ duration: 0.5, ease: "easeInOut" }}
                        className={styles.highlightedWordText}
                      >
                        Better
                      </motion.span>
                    </span>
                    <span style={{ marginRight: "10px" }}>a</span>
                  </span>{" "}
                  World together
                </h2>
              </motion.div>

            </div>
          </>
        ) : null}
        
        <div>
        <motion.img
          src="src/assets/vectors/smiley.svg"
          alt="promotional"
          className={styles.smileyIcon}
          animate={isSubmitted ? {
            // Center position when submitted (same for both mobile and desktop)
            left: isMobile ? "50%" : "calc(59% + 20px)",
            right: isMobile ? "auto" : "20px",
            top: isMobile ? "30%" : "50%",
            x: isMobile ? "-50%" : 50,
            y: isMobile ? "-50%" : "-50%"
          } : {
            // Initial position - in promotional section
            // Desktop: right side of promotional section (left side of formWrapper)
            // Mobile: right side of promotional section (which is now at top)
            right: isMobile ? "20px" : "calc(59% + 20px)",
            left: "auto",
            top: isMobile ? "20px" : "50%",
            x: isMobile ? -160 : 50,
            y: isMobile ? 130 : "-50%",
          }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
        />

        {isSubmitted && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className={styles.successMessage}
          >
            <h3 className={styles.successTitle}>
              ثبت نام شما با موفقیت انجام شد!
            </h3>
            <p className={styles.successText}>
              به مجموعه ما خوش آمدید...
            </p>
            <button 
              className={styles.returnButton}
              onClick={() => {
                setIsSubmitted(false);
                setFormData({ username: "", contact: "", password: "" });
                setErrors({ username: "", contact: "", password: "" });
              }}
            >
              بازگشت
            </button>
          </motion.div>
        )}
        </div>
      </div>
    </div>
  );
}

export default Signup;
