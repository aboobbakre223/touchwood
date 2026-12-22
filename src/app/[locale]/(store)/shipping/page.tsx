
"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import {
  FiArrowLeft,
  FiArrowRight,
  FiTruck,
  FiMapPin,
  FiPackage,
  FiClock,
  FiCheckCircle,
  FiAlertCircle,
  FiHome,
  FiPhone,
  FiCalendar,
  FiBox,
  FiClipboard,
} from "react-icons/fi";

import styles from "./ShippingPage.module.css";

type Locale = "ar" | "en";

const sections = {
  ar: [
    {
      title: "1. كيفية تحديد تكلفة الشحن",
      intro: "لا تتم إضافة تكلفة شحن ثابتة أثناء إتمام الطلب على الموقع. بعد تسجيل الطلب، يقوم أحد ممثلي فريق المبيعات بالتواصل مع العميل من أجل:",
      items: [
        "مراجعة المنتجات والكميات المطلوبة.",
        "تأكيد المحافظة والمنطقة وعنوان التسليم.",
        "تحديد وسيلة النقل المناسبة.",
        "تحديد تكلفة الشحن وفقًا لموقع العميل وحجم الطلب.",
        "توضيح موعد التسليم المتوقع.",
        "توضيح تكلفة التركيب أو الرفع، إذا كانت مطلوبة.",
      ],
      end: "لا يبدأ تجهيز أو شحن الطلب إلا بعد موافقة العميل على تكلفة الشحن والتفاصيل النهائية للطلب.",
    },
    {
      title: "2. العوامل المؤثرة في تكلفة الشحن",
      intro: "يتم تحديد تكلفة الشحن وفقًا لعدة عوامل، منها:",
      items: [
        "المحافظة والمنطقة.",
        "المسافة بين موقعنا وعنوان التسليم.",
        "حجم ووزن المنتجات.",
        "عدد القطع المطلوبة.",
        "نوع السيارة أو وسيلة النقل اللازمة.",
        "الحاجة إلى فك أو تركيب المنتج.",
        "الطابق ووجود مصعد مناسب.",
        "الحاجة إلى ونش أو وسيلة رفع خاصة.",
        "وجود صعوبات في الوصول إلى مكان التسليم.",
      ],
    },
    {
      title: "3. مناطق التوصيل",
      paragraphs: [
        "نوفر خدمة الشحن والتوصيل إلى مختلف محافظات جمهورية مصر العربية، وفقًا لإمكانية التوصيل إلى المنطقة وطبيعة الطلب.",
        "قد تختلف التكلفة ومدة التوصيل من محافظة إلى أخرى. ويتم تأكيد إمكانية التوصيل والتكلفة مع العميل بعد استلام الطلب.",
      ],
    },
    {
      title: "4. تأكيد الطلب والشحن",
      intro: "إنشاء الطلب على الموقع لا يعني أن تكلفة الشحن قد تم اعتمادها أو أن موعد التسليم أصبح نهائيًا.",
      end: "يصبح الطلب مؤكدًا بعد استكمال الخطوات التالية:",
      items: [
        "مراجعة بيانات الطلب.",
        "التواصل مع العميل.",
        "تأكيد عنوان التسليم.",
        "الاتفاق على تكلفة الشحن.",
        "تأكيد طريقة الدفع.",
        "سداد الدفعة المقدمة، إذا كانت مطلوبة.",
        "اعتماد مواصفات المنتج، إذا كان مصنعًا حسب الطلب.",
      ],
      note: "إذا لم يوافق العميل على تكلفة الشحن التي تم توضيحها له، يمكنه طلب إلغاء الطلب قبل بدء التجهيز أو التصنيع، دون الإخلال بأي تكاليف تم الاتفاق عليها مسبقًا.",
    },
    {
      title: "5. مدة تجهيز الطلب",
      intro: "تختلف مدة تجهيز الطلب حسب حالة المنتج:",
      items: [
        "المنتجات الجاهزة يتم ترتيب توصيلها وفقًا لتوافرها وجدول الشحن.",
        "المنتجات المصنعة حسب الطلب تحتاج إلى مدة تصنيع يتم توضيحها للعميل قبل بدء التنفيذ.",
        "الطلبات الكبيرة أو الخاصة بالشركات قد تحتاج إلى جدول تصنيع وتسليم منفصل.",
      ],
      end: "يتم إبلاغ العميل بالمدة المتوقعة بعد مراجعة الطلب. وتعتبر مواعيد التسليم مواعيد تقديرية حتى يتم تأكيدها من فريق المبيعات.",
    },
    {
      title: "6. موعد التوصيل",
      intro: "يتواصل فريقنا مع العميل قبل التوصيل لتأكيد:",
      items: [
        "يوم التوصيل المتوقع.",
        "عنوان التسليم.",
        "وجود شخص مسؤول عن الاستلام.",
        "المبلغ المطلوب سداده، إن وجد.",
        "أي متطلبات خاصة بالنقل أو الرفع أو التركيب.",
      ],
      end: "يجب أن يكون العميل أو شخص مفوض منه موجودًا في العنوان خلال الموعد المتفق عليه لاستلام الطلب.",
    },
    {
      title: "7. التأخير في التوصيل",
      intro: "نبذل أقصى جهد للالتزام بموعد التسليم المتفق عليه، لكن قد يحدث تأخير بسبب ظروف خارجة عن السيطرة، مثل:",
      items: [
        "ظروف الطرق أو الأحوال الجوية.",
        "تعطل وسائل النقل.",
        "تأخر وصول الخامات.",
        "العطلات الرسمية.",
        "صعوبة الوصول إلى عنوان العميل.",
        "ظروف طارئة أو قوة قاهرة.",
      ],
      end: "إذا حدث تأخير مؤثر، سيتواصل فريقنا مع العميل لتوضيح الموقف وتحديد موعد بديل.",
    },
    {
      title: "8. مسؤولية العميل قبل التوصيل",
      intro: "يلتزم العميل قبل موعد التسليم بالتأكد من:",
      items: [
        "صحة العنوان ورقم الهاتف.",
        "سهولة وصول سيارة النقل إلى الموقع.",
        "ملاءمة أبعاد المداخل والأبواب والسلالم والمصاعد للمنتج.",
        "إبلاغنا بالطابق ووجود مصعد من عدمه.",
        "إبلاغنا مسبقًا بالحاجة إلى ونش أو وسيلة رفع.",
        "تجهيز المكان لاستلام وتركيب المنتج.",
        "الحصول على أي تصاريح دخول لازمة للمجمعات السكنية أو الشركات.",
      ],
      end: "إذا لم يتم إبلاغنا بوجود صعوبات في الدخول أو الرفع، فقد يتم احتساب تكلفة إضافية أو إعادة جدولة التسليم.",
    },
    {
      title: "9. الرفع للأدوار والتركيب",
      paragraphs: [
        "لا تكون تكلفة الرفع للأدوار أو استخدام الونش أو التركيب مشمولة ضمن تكلفة الشحن إلا إذا تم توضيح ذلك للعميل صراحةً.",
        "إذا احتاج الطلب إلى خدمة إضافية، يتم تحديد تكلفتها بعد معرفة:",
      ],
      items: [
        "الطابق المطلوب.",
        "وجود مصعد ومدى ملاءمته.",
        "حجم المنتج.",
        "إمكانية فك المنتج وتركيبه.",
        "الحاجة إلى ونش أو عمالة إضافية.",
      ],
    },
    {
      title: "10. فحص الطلب عند الاستلام",
      intro: "يجب على العميل أو الشخص المفوض منه فحص الطلب عند الاستلام والتأكد من:",
      items: [
        "عدد القطع المستلمة.",
        "مطابقة المنتجات للطلب.",
        "سلامة المنتجات من أي تلف ظاهر.",
        "صحة اللون والمقاس والمواصفات.",
        "وجود الأجزاء والملحقات المتفق عليها.",
      ],
      note: "إذا وُجد تلف ظاهر أو نقص في الطلب، يجب إبلاغ مندوب التوصيل وفريق خدمة العملاء فورًا، مع إرسال صور واضحة للمشكلة.",
    },
    {
      title: "11. تعذر التسليم",
      intro: "إذا تعذر تسليم الطلب بسبب:",
      items: [
        "عدم وجود العميل أو من ينوب عنه.",
        "عدم الرد على الهاتف.",
        "خطأ أو نقص في العنوان.",
        "عدم تجهيز المبلغ المطلوب.",
        "رفض الاستلام بعد وصول الطلب دون سبب متعلق بعيب أو عدم مطابقة.",
        "عدم إبلاغنا بمشكلة تمنع إدخال المنتج أو رفعه.",
      ],
      end: "فقد يتم إعادة الطلب وترتيب موعد جديد، ويتحمل العميل تكلفة إعادة الشحن وأي مصروفات نقل أو تخزين إضافية ناتجة عن تعذر التسليم، بعد إبلاغه بها.",
    },
    {
      title: "12. تغيير عنوان التسليم",
      paragraphs: [
        "يمكن للعميل طلب تعديل عنوان التسليم قبل خروج الطلب للشحن.",
        "قد يؤدي تغيير المحافظة أو المنطقة إلى:",
      ],
      items: [
        "تعديل تكلفة الشحن.",
        "تغيير موعد التسليم.",
        "تغيير وسيلة النقل المطلوبة.",
      ],
      end: "لا يمكن ضمان تغيير العنوان بعد خروج الطلب للتوصيل.",
    },
    {
      title: "13. التواصل معنا",
      paragraphs: [
        "للاستفسار عن تكلفة الشحن أو متابعة الطلب، يمكنكم التواصل معنا عبر قنوات التواصل الرسمية المتاحة على موقع Touchwood.",
      ],
    },
  ],
  en: [
    {
      title: "1. How Shipping Costs Are Determined",
      intro: "A fixed shipping fee is not added during checkout. After an order is placed, a member of our sales team will contact the customer to:",
      items: [
        "Review the requested products and quantities.",
        "Confirm the governorate, area, and delivery address.",
        "Determine the appropriate transportation method.",
        "Calculate shipping costs based on the location and order size.",
        "Provide the estimated delivery date.",
        "Clarify installation or lifting costs, if required.",
      ],
      end: "Order preparation or shipping will not begin until the customer approves the shipping cost and final order details.",
    },
    {
      title: "2. Factors Affecting Shipping Costs",
      intro: "Shipping costs are determined by several factors, including:",
      items: [
        "Governorate and area.",
        "Distance between our location and the delivery address.",
        "Product size and weight.",
        "Number of items ordered.",
        "Required vehicle or transportation method.",
        "Whether disassembly or installation is needed.",
        "Floor level and availability of a suitable elevator.",
        "Whether a crane or special lifting equipment is required.",
        "Any difficulties accessing the delivery location.",
      ],
    },
    {
      title: "3. Delivery Areas",
      paragraphs: [
        "We provide shipping and delivery services to various governorates across the Arab Republic of Egypt, subject to delivery availability and the nature of the order.",
        "Shipping costs and delivery times may vary by governorate. Delivery availability and costs will be confirmed with the customer after receiving the order.",
      ],
    },
    {
      title: "4. Order and Shipping Confirmation",
      intro: "Placing an order on the website does not mean that shipping costs have been approved or that the delivery date is final.",
      end: "An order is confirmed after completing the following steps:",
      items: [
        "Reviewing the order details.",
        "Contacting the customer.",
        "Confirming the delivery address.",
        "Agreeing on the shipping cost.",
        "Confirming the payment method.",
        "Paying an advance, if required.",
        "Approving product specifications for made-to-order items.",
      ],
      note: "If the customer does not approve the quoted shipping cost, they may request cancellation before preparation or manufacturing begins, without affecting any costs previously agreed upon.",
    },
    {
      title: "5. Order Preparation Time",
      intro: "Preparation time varies depending on product availability:",
      items: [
        "Ready-made products are scheduled for delivery according to availability and the shipping schedule.",
        "Made-to-order products require a manufacturing period that will be communicated before production begins.",
        "Large or corporate orders may require a separate manufacturing and delivery schedule.",
      ],
      end: "The expected timeframe will be communicated after reviewing the order. Delivery dates remain estimates until confirmed by our sales team.",
    },
    {
      title: "6. Delivery Appointment",
      intro: "Our team will contact the customer before delivery to confirm:",
      items: [
        "Expected delivery day.",
        "Delivery address.",
        "Availability of a person to receive the order.",
        "Any outstanding payment, if applicable.",
        "Special transportation, lifting, or installation requirements.",
      ],
      end: "The customer or an authorized representative must be present at the address during the agreed delivery appointment.",
    },
    {
      title: "7. Delivery Delays",
      intro: "We do our best to meet agreed delivery dates. However, delays may occur due to circumstances beyond our control, including:",
      items: [
        "Road or weather conditions.",
        "Transportation breakdowns.",
        "Delays in receiving materials.",
        "Public holidays.",
        "Difficulty accessing the delivery address.",
        "Emergencies or force majeure events.",
      ],
      end: "If a significant delay occurs, our team will contact the customer to explain the situation and arrange an alternative date.",
    },
    {
      title: "8. Customer Responsibilities Before Delivery",
      intro: "Before the delivery date, the customer is responsible for ensuring:",
      items: [
        "The address and phone number are correct.",
        "The delivery vehicle can access the location.",
        "Entrances, doors, staircases, and elevators can accommodate the product dimensions.",
        "The floor level and elevator availability have been communicated.",
        "Any need for a crane or special lifting equipment has been communicated in advance.",
        "The space is ready to receive and install the product.",
        "Any required access permits for residential compounds or companies have been obtained.",
      ],
      end: "If access or lifting difficulties are not communicated in advance, additional costs may apply or delivery may need to be rescheduled.",
    },
    {
      title: "9. Floor Delivery and Installation",
      paragraphs: [
        "Floor lifting, crane use, and installation are not included in the shipping cost unless explicitly confirmed to the customer.",
        "If additional services are required, their costs will be determined based on:",
      ],
      items: [
        "The required floor level.",
        "Elevator availability and suitability.",
        "Product size.",
        "Whether the product can be disassembled and reassembled.",
        "Whether a crane or additional labor is required.",
      ],
    },
    {
      title: "10. Inspecting Your Order Upon Delivery",
      intro: "The customer or their authorized representative should inspect the order upon delivery and verify:",
      items: [
        "The number of items received.",
        "That the products match the order.",
        "That there is no visible damage.",
        "The correct color, dimensions, and specifications.",
        "That all agreed parts and accessories are included.",
      ],
      note: "Any visible damage or missing items must be reported immediately to the delivery representative and customer service team, with clear photos of the issue.",
    },
    {
      title: "11. Failed Delivery",
      intro: "Delivery may fail for reasons including:",
      items: [
        "The customer or their representative is unavailable.",
        "The customer cannot be reached by phone.",
        "The address is incorrect or incomplete.",
        "The required payment is not ready.",
        "The order is refused after arrival for reasons unrelated to defects or non-conformity.",
        "An access or lifting issue prevents the product from being brought inside.",
      ],
      end: "The order may be returned and a new appointment arranged. The customer may be responsible for reshipping and any additional transportation or storage costs resulting from the failed delivery, after being notified.",
    },
    {
      title: "12. Changing the Delivery Address",
      paragraphs: [
        "Customers may request a delivery address change before the order is dispatched.",
        "Changing the governorate or area may result in:",
      ],
      items: [
        "A change in shipping costs.",
        "A change in the delivery date.",
        "A different transportation method being required.",
      ],
      end: "Address changes cannot be guaranteed once the order has been dispatched for delivery.",
    },
    {
      title: "13. Contact Us",
      paragraphs: [
        "For shipping cost inquiries or order updates, please contact us through the official communication channels available on the Touchwood website.",
      ],
    },
  ],
};

export default function ShippingPage() {
  const params = useParams<{ locale?: string }>();
  const locale: Locale = params.locale === "en" ? "en" : "ar";
  const isArabic = locale === "ar";
  const content = sections[locale];
  const ArrowIcon = isArabic ? FiArrowLeft : FiArrowRight;

  const t = (ar: string, en: string) => (isArabic ? ar : en);

  const icons = [
    FiClipboard,
    FiPackage,
    FiMapPin,
    FiCheckCircle,
    FiClock,
    FiCalendar,
    FiAlertCircle,
    FiHome,
    FiTruck,
    FiBox,
    FiAlertCircle,
    FiMapPin,
    FiPhone,
  ];

  return (
    <main className={styles.page} dir={isArabic ? "rtl" : "ltr"}>
      <section className={styles.hero}>
        <div className={styles.heroPattern} />
        <div className={styles.heroContent}>
          <span className={styles.eyebrow}>
            TOUCHWOOD <span />
            {t("خدمة التوصيل", "DELIVERY SERVICE")}
          </span>

          <h1>
            {t("سياسة الشحن والتوصيل", "Shipping & Delivery Policy")}
          </h1>

          <div className={styles.orangeLine} />

          <p>
            {t(
              "نحرص على وصول أثاثك إليك بأمان، مع توضيح جميع تفاصيل الشحن والتوصيل قبل بدء تجهيز طلبك.",
              "We make sure your furniture reaches you safely, with all shipping and delivery details confirmed before your order is prepared."
            )}
          </p>

          <div className={styles.heroStats}>
            <div className={styles.stat}>
              <FiTruck />
              <div>
                <strong>7–14</strong>
                <span>{t("يومًا كحد أقصى", "Days maximum")}</span>
              </div>
            </div>

            <div className={styles.statDivider} />

            <div className={styles.stat}>
              <FiMapPin />
              <div>
                <strong>{t("مصر", "Egypt")}</strong>
                <span>{t("مختلف المحافظات", "Multiple governorates")}</span>
              </div>
            </div>
          </div>
        </div>

        <div className={styles.heroVisual}>
          <div className={styles.visualCircle} />
          <div className={styles.visualCard}>
            <div className={styles.visualIcon}>
              <FiTruck />
            </div>
            <span>{t("توصيل آمن", "Safe Delivery")}</span>
            <strong>{t("حتى باب منزلك", "To Your Door")}</strong>
            <div className={styles.visualLine} />
            <div className={styles.visualDots}>
              <i />
              <i />
              <i />
            </div>
          </div>
          <div className={styles.floatingPackage}>
            <FiPackage />
          </div>
        </div>
      </section>

      <nav className={styles.breadcrumb} aria-label="Breadcrumb">
        <Link href={`/${locale}`}>{t("الرئيسية", "Home")}</Link>
        <span>/</span>
        <span>{t("الشحن والتوصيل", "Shipping & Delivery")}</span>
      </nav>

      <section className={styles.summary}>
        <div className={styles.summaryIcon}>
          <FiClock />
        </div>
        <div>
          <span>{t("مدة التوصيل", "DELIVERY PERIOD")}</span>
          <h2>{t("من 7 إلى 14 يومًا كحد أقصى", "7 to 14 days maximum")}</h2>
          <p>
            {t(
              "يتم تأكيد موعد التسليم المتوقع مع العميل بعد مراجعة الطلب وتفاصيله.",
              "The expected delivery date is confirmed with the customer after reviewing the order details."
            )}
          </p>
        </div>
      </section>

      <section className={styles.intro}>
        <span className={styles.sectionLabel}>
          {t("معلومات مهمة", "IMPORTANT INFORMATION")}
        </span>
        <h2>{t("كل ما تحتاج معرفته عن الشحن", "Everything you need to know about delivery")}</h2>
        <p>
          {t(
            "نظرًا لاختلاف أحجام منتجات الأثاث ومسافات التوصيل، يتم تحديد تكلفة الشحن بصورة منفصلة بعد إنشاء الطلب. ويتواصل فريقنا معك لمراجعة التفاصيل والاتفاق على التكلفة والموعد قبل بدء التجهيز.",
            "Because furniture products vary in size and delivery distances, shipping costs are calculated separately after an order is placed. Our team will contact you to review the details and agree on the cost and schedule before preparation begins."
          )}
        </p>
      </section>

      <section className={styles.policy}>
        {content.map((section, index) => {
          const Icon = icons[index];

          return (
            <article className={styles.policyCard} key={section.title}>
              <div className={styles.policyHeading}>
                <div className={styles.policyIcon}>
                  <Icon />
                </div>
                <h2>{section.title}</h2>
                <span className={styles.number}>
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>

              <div className={styles.policyBody}>
                {"intro" in section && section.intro && (
                  <p>{section.intro}</p>
                )}

                {"paragraphs" in section &&
                  section.paragraphs?.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}

                {"end" in section && section.end && (
                  <p>{section.end}</p>
                )}

                {"items" in section && section.items && (
                  <ul>
                    {section.items.map((item) => (
                      <li key={item}>
                        <FiCheckCircle />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {"note" in section && section.note && (
                  <div className={styles.note}>
                    <FiAlertCircle />
                    <p>{section.note}</p>
                  </div>
                )}
              </div>
            </article>
          );
        })}
      </section>

      <section className={styles.finalNotice}>
        <div className={styles.finalIcon}>
          <FiCheckCircle />
        </div>
        <div>
          <h2>{t("نحن هنا لمساعدتك", "We're Here to Help")}</h2>
          <p>
            {t(
              "فريق Touchwood يحرص على توضيح تفاصيل طلبك وتوصيله بأفضل طريقة ممكنة. تواصل معنا عبر قنوات الموقع الرسمية لأي استفسار.",
              "The Touchwood team is committed to keeping you informed and delivering your order in the best possible way. Contact us through our official website channels if you have any questions."
            )}
          </p>
          <Link href={`/${locale}/shop`} className={styles.shopButton}>
            {t("تصفح المنتجات", "Browse Products")}
            <ArrowIcon />
          </Link>
        </div>
      </section>
    </main>
  );
}
