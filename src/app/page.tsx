"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplit from '@/components/sections/contact/ContactSplit';
import FaqSplitText from '@/components/sections/faq/FaqSplitText';
import FeatureCardTwentyOne from '@/components/sections/feature/FeatureCardTwentyOne';
import FooterBase from '@/components/sections/footer/FooterBase';
import HeroBillboardRotatedCarousel from '@/components/sections/hero/HeroBillboardRotatedCarousel';
import MetricCardThree from '@/components/sections/metrics/MetricCardThree';
import NavbarStyleFullscreen from '@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen';
import SplitAbout from '@/components/sections/about/SplitAbout';
import TestimonialCardThirteen from '@/components/sections/testimonial/TestimonialCardThirteen';
import { BookOpen, Lock, ShieldCheck, Users } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="shift-hover"
        defaultTextAnimation="reveal-blur"
        borderRadius="soft"
        contentWidth="small"
        sizing="mediumLargeSizeLargeTitles"
        background="noise"
        cardStyle="glass-elevated"
        primaryButtonStyle="radial-glow"
        secondaryButtonStyle="glass"
        headingFontWeight="light"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleFullscreen
      navItems={[
        {
          name: "الرئيسية",
          id: "#hero",
        },
        {
          name: "عنا",
          id: "#about",
        },
        {
          name: "الخدمات",
          id: "#services",
        },
        {
          name: "لماذا نحن",
          id: "#why-us",
        },
        {
          name: "الشهادات",
          id: "#testimonials",
        },
        {
          name: "الأسئلة الشائعة",
          id: "#faq",
        },
        {
          name: "اتصل بنا",
          id: "#contact",
        },
      ]}
      logoSrc="http://img.b2bpic.net/free-vector/decorative-business-card-design-vintage-style_1017-18950.jpg"
      logoAlt="شعار يوسف آيت صالح"
      brandName="يوسف آيت صالح"
      button={{
        text: "احجز موعدا",
        href: "#contact",
      }}
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroBillboardRotatedCarousel
      background={{
        variant: "plain",
      }}
      title="الرقية الشرعية على منهاج الكتاب والسنة"
      description="الشيخ يوسف آيت صالح يقدم لكم الرقية الشرعية الشافية، ملتزمين بمنهج الشريعة الإسلامية في علاج العين والحسد والسحر والمس."
      buttons={[
        {
          text: "احجز موعدا",
          href: "#contact",
        },
        {
          text: "تواصل عبر الواتساب",
          href: "https://wa.me/212693441880",
        },
      ]}
      carouselItems={[
        {
          id: "hero-slide-1",
          imageSrc: "http://img.b2bpic.net/free-photo/columns-palace-alhambra-granada-spain-with-view-court-lions_181624-21717.jpg",
          imageAlt: "مسجد هادئ بضوء الشمس",
        },
        {
          id: "hero-slide-2",
          imageSrc: "http://img.b2bpic.net/free-vector/abstract-pattern-design_1010-595.jpg",
          imageAlt: "قرآن مفتوح على حامل خشبي",
        },
        {
          id: "hero-slide-3",
          imageSrc: "http://img.b2bpic.net/free-photo/vintage-background_1048-3132.jpg",
          imageAlt: "يد تحمل سبحة للصلاة",
        },
        {
          id: "hero-slide-4",
          imageSrc: "http://img.b2bpic.net/free-vector/decorative-background-with-gold-mandala-design_1048-21471.jpg",
          imageAlt: "فن إسلامي هندسي أنيق",
        },
        {
          id: "hero-slide-5",
          imageSrc: "http://img.b2bpic.net/free-photo/still-life-cozy-room-with-beautiful-cup_169016-2283.jpg",
          imageAlt: "بخور يشتعل في أجواء روحانية",
        },
        {
          id: "hero-slide-6",
          imageSrc: "http://img.b2bpic.net/free-photo/muslim-men-reading-quran-ramadan_53876-15259.jpg",
          imageAlt: "يد تحمل مصحفاً مفتوحاً",
        },
      ]}
      autoPlay={true}
      autoPlayInterval={5000}
    />
  </div>

  <div id="about" data-section="about">
      <SplitAbout
      textboxLayout="default"
      useInvertedBackground={false}
      title="من نحن: الشيخ يوسف آيت صالح"
      description="الشيخ يوسف آيت صالح هو معالج بالرقية الشرعية ملتزم بتطبيق تعاليم القرآن الكريم والسنة النبوية الشريفة. يقدم خدماته بعلم وإخلاص، ويهدف إلى مساعدة الأفراد والأسر في التخلص من الأمراض الروحية والآفات النفسية باستخدام الوسائل الشرعية فقط."
      bulletPoints={[
        {
          title: "نهجنا القائم على القرآن والسنة",
          description: "نلتزم بأسس الرقية الشرعية المستمدة مباشرة من كتاب الله وسنة رسوله صلى الله عليه وسلم.",
        },
        {
          title: "الالتزام بالسرية التامة",
          description: "نضمن لكم خصوصية كاملة لجميع استشاراتكم وجلساتكم، مع أعلى مستويات السرية.",
        },
        {
          title: "الخبرة في العلاج الشرعي",
          description: "نمتلك سنوات من الخبرة في تشخيص وعلاج مختلف الحالات الروحية بمنهجية شرعية وصحيحة.",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/waist-up-portrait-calm-middle-aged-doctor-with-file-folder-his-hand-staring-front-him_259150-57830.jpg"
      imageAlt="صورة للشيخ يوسف آيت صالح"
      mediaAnimation="slide-up"
    />
  </div>

  <div id="services" data-section="services">
      <FeatureCardTwentyOne
      useInvertedBackground={true}
      title="خدمات الرقية الشرعية"
      description="نقدم مجموعة شاملة من خدمات الرقية الشرعية لمساعدتكم على التخلص من الأمراض الروحية وحماية أنفسكم وأحبائكم."
      accordionItems={[
        {
          id: "service-1",
          title: "الرقية من العين والحسد",
          content: "علاج فعال للآثار السلبية للعين الحاسدة والحسد، باستعمال آيات القرآن الكريم والأدعية النبوية.",
        },
        {
          id: "service-2",
          title: "الشفاء القرآني والإرشاد الروحي",
          content: "جلسات رقية شاملة مصممة لتعزيز السلام الداخلي والشفاء الروحي، مع إرشادات لمواجهة التحديات.",
        },
        {
          id: "service-3",
          title: "الاستشارات الأسرية",
          content: "تقديم الدعم والمشورة الشرعية للأسر التي تواجه مشكلات روحية، بهدف استعادة السكينة والتوازن.",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/artistic-blurry-colorful-wallpaper-background_58702-9928.jpg"
      imageAlt="توضيح للعلاج الروحي"
      mediaAnimation="opacity"
    />
  </div>

  <div id="why-us" data-section="why-us">
      <MetricCardThree
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      metrics={[
        {
          id: "metric-1",
          icon: ShieldCheck,
          title: "المهنية العالية",
          value: "نقدم خدماتنا بمعايير مهنية وأخلاقية صارمة، لضمان أعلى جودة للعلاج الروحي.",
        },
        {
          id: "metric-2",
          icon: Lock,
          title: "السرية التامة",
          value: "خصوصية عملائنا هي أولويتنا القصوى، ونضمن سرية جميع المعلومات والجلسات.",
        },
        {
          id: "metric-3",
          icon: Users,
          title: "المعاملة باحترام",
          value: "نتعامل مع كل عميل باحترام وتقدير، ونؤمن بأهمية بناء علاقة مبنية على الثقة المتبادلة.",
        },
        {
          id: "metric-4",
          icon: BookOpen,
          title: "المنهج الشرعي",
          value: "جميع ممارساتنا مستمدة حصريًا من القرآن الكريم والسنة النبوية الصحيحة.",
        },
      ]}
      title="لماذا تختارون الشيخ يوسف آيت صالح؟"
      description="نلتزم بمجموعة من القيم والمبادئ لضمان تقديم أفضل رعاية روحية لكم، مبنية على الثقة والاحترام."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardThirteen
      textboxLayout="default"
      useInvertedBackground={true}
      testimonials={[
        {
          id: "t1",
          name: "فاطمة الزهراء",
          handle: "@fatima_z",
          testimonial: "بفضل الله ثم الشيخ يوسف، تخلصت من أرق وسواس كان يؤرقني. أنصح به بشدة لكل من يبحث عن الشفاء الروحي.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/smiling-woman-with-hijab-winking_23-2148262878.jpg",
          imageAlt: "صورة عميلة سعيدة",
        },
        {
          id: "t2",
          name: "محمد الأمين",
          handle: "@mohamed_a",
          testimonial: "كانت تجربتي ممتازة. الشيخ يوسف محترف وملتزم بمنهج القرآن والسنة. شعرت براحة نفسية بعد الجلسات.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-portrait-smiling-handsome-bearded-african-american-businessman-brown-classic-jacket-isolated-dark-background_613910-17763.jpg",
          imageAlt: "صورة عميل مرتاح",
        },
        {
          id: "t3",
          name: "سارة العلوي",
          handle: "@sara_a",
          testimonial: "ساعدني الشيخ في التخلص من الحسد الذي أثر على حياتي بشكل كبير. أسأل الله أن يجزيه خيراً.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/blonde-lady-pink-sweatshirt-makes-terrified-scared-face-hoodie_114579-27002.jpg",
          imageAlt: "صورة عميلة راضية",
        },
        {
          id: "t4",
          name: "علي بن عبد الله",
          handle: "@ali_b",
          testimonial: "الاحترافية والسرية هي ما يميز الشيخ يوسف. أوصي بخدماته لكل من يحتاج إلى علاج روحي موثوق.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/stylish-kuwaiti-man-trench-coat_627829-5600.jpg",
          imageAlt: "صورة عميل يثق بالخدمة",
        },
        {
          id: "t5",
          name: "عائلة بن يوسف",
          handle: "@bnyousef_f",
          testimonial: "أعاد الشيخ يوسف السكينة والطمأنينة لعائلتنا بعد فترة عصيبة. نعم المعالج ونعم الناصح.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/people-celebrating-ramadan-together_23-2151404382.jpg",
          imageAlt: "صورة عائلة سعيدة",
        },
      ]}
      showRating={true}
      title="ماذا يقول عملاؤنا"
      description="شهادات حقيقية من عملائنا الذين شهدوا الفوائد الروحية للرقية الشرعية واستعادوا السكينة في حياتهم."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitText
      useInvertedBackground={false}
      faqs={[
        {
          id: "q1",
          title: "ما هي الرقية الشرعية؟",
          content: "الرقية الشرعية هي تلاوة آيات من القرآن الكريم والأدعية النبوية على المريض، طلبًا للشفاء من الله عز وجل من الأمراض الروحية والجسدية.",
        },
        {
          id: "q2",
          title: "هل الرقية الشرعية حلال؟",
          content: "نعم، الرقية الشرعية حلال ومشروعة في الإسلام، بشرط أن تكون بآيات من القرآن الكريم أو أدعية نبوية صحيحة، وألا يكون فيها شرك أو ما يخالف الشريعة.",
        },
        {
          id: "q3",
          title: "كيف تتم جلسة الرقية؟",
          content: "تتضمن الجلسة تلاوة القرآن والأدعية على المريض، مع التركيز على حالات العين والحسد والسحر والمس، في جو من الخشوع والسكينة.",
        },
        {
          id: "q4",
          title: "ما هي مدة جلسة الرقية؟",
          content: "تختلف مدة الجلسة حسب الحالة، ولكنها عادة ما تتراوح بين 30 دقيقة إلى ساعة، ويمكن أن تتكرر حسب الحاجة.",
        },
        {
          id: "q5",
          title: "هل يمكن الرقية عن بعد؟",
          content: "الرقية الشرعية تعتمد على التفاعل المباشر بين الراقي والمريض، لذا يفضل أن تتم الجلسات حضورياً لتحقيق أقصى استفادة.",
        },
      ]}
      sideTitle="الأسئلة الشائعة حول الرقية الشرعية"
      sideDescription="نقدم لكم إجابات واضحة ومفصلة لأكثر الأسئلة تكراراً حول الرقية الشرعية، لتبديد أي مخاوف أو استفسارات لديكم."
      faqsAnimation="slide-up"
      textPosition="right"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplit
      useInvertedBackground={true}
      background={{
        variant: "plain",
      }}
      tag="تواصل معنا"
      title="احجز موعدك اليوم"
      description="لا تتردد في التواصل معنا لحجز موعد أو لأي استفسارات أخرى. \n<br/><br/>رقم الهاتف: <b>+212 693 441 880</b> \n<br/>تواصل عبر الواتساب: <a href=\"https://wa.me/212693441880\" class=\"text-blue-600 hover:underline\">+212 693 441 880</a> \n<br/><br/>الموقع: [عنوان تقريبي في المغرب] (سيتم توفير العنوان الدقيق عند الحجز)"
      imageSrc="http://img.b2bpic.net/free-photo/abstract-city-bokeh-light_74190-1293.jpg"
      imageAlt="خريطة المغرب"
      mediaAnimation="opacity"
      inputPlaceholder="أدخل اسمك وبريدك الإلكتروني"
      buttonText="إرسال الطلب"
      termsText="بالضغط على إرسال الطلب، فإنك تؤكد موافقتك على شروطنا وأحكامنا."
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBase
      columns={[
        {
          title: "روابط سريعة",
          items: [
            {
              label: "الرئيسية",
              href: "#hero",
            },
            {
              label: "عنا",
              href: "#about",
            },
            {
              label: "الخدمات",
              href: "#services",
            },
          ],
        },
        {
          title: "الدعم",
          items: [
            {
              label: "الأسئلة الشائعة",
              href: "#faq",
            },
            {
              label: "اتصل بنا",
              href: "#contact",
            },
            {
              label: "الخصوصية",
              href: "#",
            },
          ],
        },
        {
          title: "تواصل",
          items: [
            {
              label: "واتساب",
              href: "https://wa.me/212693441880",
            },
            {
              label: "البريد الإلكتروني",
              href: "mailto:info@youssefaitsaleh.com",
            },
          ],
        },
      ]}
      logoText="يوسف آيت صالح"
      copyrightText="© 2024 يوسف آيت صالح. جميع الحقوق محفوظة."
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
