
"use client";

import { FiShoppingCart } from "react-icons/fi";
import styles from "./AnnouncementBar.module.css";

const messages = {
  ar: [
    "تجهيز وتأسيس الشركات بأثاث مكتبي بأفضل الأسعار من المصنع مباشرة",
    "خدمات الصيانة وتصليح الكراسي والأثاث متوفرة مدى الحياة",
    "تسليمات فورية وأثاث مصنوع بالطلب",
    "أسعار تنافسية وخصومات تصل إلى %35",
  ],
  en: [
    "Company furnishing and setup with office furniture at the best factory-direct prices",
    "Lifetime maintenance and repair services for chairs and furniture",
    "Immediate delivery and custom-made furniture",
    "Competitive prices and discounts up to 35%",
  ],
};

export default function AnnouncementBar({
  locale = "ar",
}: {
  locale?: string;
}) {
  const isArabic = locale === "ar";
  const items = isArabic ? messages.ar : messages.en;

  return (
    <div
      className={styles.announcementBar}
      dir={isArabic ? "rtl" : "ltr"}
    >
      <div className={styles.track}>
        {[0, 1].map((group) => (
          <div className={styles.group} key={group} aria-hidden={group === 1}>
            {items.map((message, index) => (
              <div className={styles.message} key={index}>
                <span>{message}</span>
                <FiShoppingCart className={styles.icon} />
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
