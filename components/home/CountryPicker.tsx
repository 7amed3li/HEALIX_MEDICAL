import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Locale } from "@/lib/i18n/config";
import { guidePath } from "@/lib/i18n/routes";
import type { GuideId } from "@/content/guides";

/**
 * Country picker in all five languages: visa rules and kinship documents
 * differ by the patient's country, so each reader is linked to the guide
 * written for that country, in the language they are reading.
 */
const COUNTRY_IDS: GuideId[] = [
  "documents-iraqi-patients",
  "documents-saudi-gulf-patients",
  "documents-egyptian-patients",
  "documents-libyan-patients",
  "documents-algerian-patients",
  "documents-moroccan-patients",
  "documents-tunisian-patients",
  "documents-jordanian-patients",
  "documents-syrian-patients",
  "documents-yemeni-patients",
  "documents-sudanese-patients",
  "documents-palestinian-patients",
  "documents-emirati-patients",
  "documents-kuwaiti-patients",
  "documents-lebanese-patients",
  "documents-qatari-patients",
  "documents-omani-patients",
  "documents-bahraini-patients",
  "documents-comparison-maghreb",
];

type PickerCopy = {
  heading: string;
  intro: string;
  countries: { label: string; text: string }[];
};

const COPY: Record<Locale, PickerCopy> = {
  ar: {
    heading: "من أي بلد أنت؟",
    intro:
      "قواعد التأشيرة وأوراق إثبات القرابة تختلف من بلد إلى بلد. اختر بلدك لتقرأ الدليل المكتوب لك: ما تحتاجه قبل السفر، وما يجهزه المتبرع والمرافق، وكيف تفهم عوامل التكلفة قبل أن تدفع شيئاً.",
    countries: [
      { label: "العراق", text: "التأشيرة بحسب السن للمريض والمتبرع والمرافق، وأوراق القرابة، وخطوات القلب والأورام والزراعة." },
      { label: "السعودية والخليج", text: "إعفاء التأشيرة، والحالات المعقدة والرأي الثاني، وما ترسله من تقارير قبل السفر." },
      { label: "مصر", text: "التأشيرة بحسب السن والشروط، ومتى تكون تركيا خياراً منطقياً لحالتك." },
      { label: "ليبيا", text: "التأشيرة بحسب السن، وكتيب العائلة، وتصديق الوثائق وترجمتها." },
      { label: "الجزائر", text: "التأشيرة بحسب السن، وأوراق ملف الزراعة، والأبوستيل والترجمة." },
      { label: "المغرب", text: "الدخول من دون تأشيرة، وأوراق القرابة، وخطوات المراجعة في تركيا." },
      { label: "تونس", text: "الدخول من دون تأشيرة، وأوراق القرابة، والأبوستيل والترجمة المحلفة." },
      { label: "الأردن", text: "التأشيرة والمستندات والتقارير قبل السفر للعلاج في تركيا." },
      { label: "سوريا", text: "التأشيرة والمستندات وخطوات التقييم قبل السفر." },
      { label: "اليمن", text: "التأشيرة والمستندات وتنظيم المرافق والمتابعة بعد الرجوع." },
      { label: "السودان", text: "التأشيرة والمستندات والتقارير المطلوبة قبل السفر." },
      { label: "فلسطين", text: "وثيقة السفر والتأشيرة والمستندات وخطوات التقييم." },
      { label: "الإمارات", text: "الدخول والمستندات والرأي الثاني وتنسيق المتابعة." },
      { label: "الكويت", text: "الدخول والمستندات والتقارير وخطوات العلاج في تركيا." },
      { label: "لبنان", text: "إعفاء بصياغة سياحية يجب تأكيده للعلاج، وإخراج القيد الإفرادي والعائلي." },
      { label: "قطر", text: "إعفاء بصياغة سياحية، وتصديق مستندات الأحوال الشخصية عبر الخارجية." },
      { label: "عمان", text: "تسعون يوما في أي 180 يوما، ووثائق السجل المدني والأبوستيل." },
      { label: "البحرين", text: "فرق الجواز العادي والرسمي، وشهادتا الميلاد والزواج والأبوستيل." },
      { label: "مقارنة المغرب العربي", text: "الفروق بين الجزائر وليبيا والمغرب وتونس في التأشيرة والوثائق والتصديق." },
    ],
  },
  en: {
    heading: "Where are you travelling from?",
    intro:
      "Visa rules and proof-of-kinship documents change from one country to the next. Pick your country and read the guide written for you: what to prepare before you fly, what your donor and companion need, and how treatment costs are built up before you pay anything.",
    countries: [
      { label: "Iraq", text: "Visa rules by age for the patient, donor and companion, kinship papers, and the steps for heart, cancer and transplant care." },
      { label: "Saudi Arabia and the Gulf", text: "Visa-free entry, complex cases and second opinions, and which reports to send before you travel." },
      { label: "Egypt", text: "Visa rules by age and conditions, and when treatment in Türkiye is the sensible option for your case." },
      { label: "Libya", text: "Visa rules by age, the family book, and how documents are legalised and translated." },
      { label: "Algeria", text: "Visa rules by age, transplant file documents, apostille and sworn translation." },
      { label: "Morocco", text: "Visa-free entry, kinship documents, and the review steps once you reach Türkiye." },
      { label: "Tunisia", text: "Visa-free entry, kinship documents, apostille and sworn translation." },
      { label: "Jordan", text: "Visa, documents and reports to prepare before treatment in Türkiye." },
      { label: "Syria", text: "Visa, documents and evaluation steps before travel." },
      { label: "Yemen", text: "Visa, documents, companion planning and follow-up after return." },
      { label: "Sudan", text: "Visa, documents and reports needed before travel." },
      { label: "Palestine", text: "Travel document, visa, documents and evaluation steps." },
      { label: "United Arab Emirates", text: "Entry, documents, second opinions and follow-up coordination." },
      { label: "Kuwait", text: "Entry, documents, reports and treatment steps in Türkiye." },
      { label: "Lebanon", text: "A touristic-worded exemption to confirm for treatment, and individual and family civil extracts." },
      { label: "Qatar", text: "A touristic-worded exemption, and personal-status document authentication through the foreign ministry." },
      { label: "Oman", text: "Ninety days in any 180, civil-register documents and apostille." },
      { label: "Bahrain", text: "Ordinary versus official passport, birth and marriage certificates and apostille." },
      { label: "Maghreb compared", text: "How Algeria, Libya, Morocco and Tunisia differ on visas, documents and legalisation." },
    ],
  },
  fr: {
    heading: "De quel pays venez-vous ?",
    intro:
      "Les règles de visa et les documents prouvant le lien de parenté changent d'un pays à l'autre. Choisissez votre pays et lisez le guide écrit pour vous : ce qu'il faut préparer avant le départ, ce que votre donneur et votre accompagnant doivent réunir, et comment se construit le coût d'un traitement avant de payer quoi que ce soit.",
    countries: [
      { label: "Irak", text: "Visa selon l'âge pour le patient, le donneur et l'accompagnant, documents de parenté, et les étapes en cardiologie, oncologie et greffe." },
      { label: "Arabie saoudite et Golfe", text: "Entrée sans visa, cas complexes et deuxième avis, et les rapports à envoyer avant le voyage." },
      { label: "Égypte", text: "Visa selon l'âge et les conditions, et quand se soigner en Türkiye est le choix logique pour votre cas." },
      { label: "Libye", text: "Visa selon l'âge, livret de famille, et légalisation et traduction des documents." },
      { label: "Algérie", text: "Visa selon l'âge, dossier de greffe, apostille et traduction assermentée." },
      { label: "Maroc", text: "Entrée sans visa, documents de parenté, et les étapes de l'évaluation en Türkiye." },
      { label: "Tunisie", text: "Entrée sans visa, documents de parenté, apostille et traduction assermentée." },
      { label: "Jordanie", text: "Visa, documents et rapports à préparer avant des soins en Turquie." },
      { label: "Syrie", text: "Visa, documents et étapes d’évaluation avant le voyage." },
      { label: "Yémen", text: "Visa, documents, accompagnant et suivi après le retour." },
      { label: "Soudan", text: "Visa, documents et rapports nécessaires avant le voyage." },
      { label: "Palestine", text: "Document de voyage, visa, documents et étapes d’évaluation." },
      { label: "Émirats arabes unis", text: "Entrée, documents, deuxième avis et suivi." },
      { label: "Koweït", text: "Entrée, documents, rapports et étapes de soins en Turquie." },
      { label: "Liban", text: "Exemption formulée pour le tourisme à confirmer pour des soins, extraits d’état civil individuel et familial." },
      { label: "Qatar", text: "Exemption formulée pour le tourisme, légalisation des documents d’état personnel par le ministère des Affaires étrangères." },
      { label: "Oman", text: "Quatre-vingt-dix jours sur toute période de 180, documents du registre civil et apostille." },
      { label: "Bahreïn", text: "Passeport ordinaire ou officiel, actes de naissance et de mariage, apostille." },
      { label: "Le Maghreb comparé", text: "Les différences entre l'Algérie, la Libye, le Maroc et la Tunisie pour les visas, les documents et la légalisation." },
    ],
  },
  ru: {
    heading: "Из какой вы страны?",
    intro:
      "Правила виз и документы, подтверждающие родство, различаются от страны к стране. Выберите свою страну и прочитайте гид, написанный для вас: что подготовить до вылета, что нужно донору и сопровождающему и из чего складывается стоимость лечения, прежде чем вы что-либо заплатите.",
    countries: [
      { label: "Ирак", text: "Виза по возрасту для пациента, донора и сопровождающего, документы о родстве и шаги при лечении сердца, онкологии и трансплантации." },
      { label: "Саудовская Аравия и Залив", text: "Безвизовый въезд, сложные случаи и второе мнение, а также какие заключения отправить до поездки." },
      { label: "Египет", text: "Виза по возрасту и условиям и когда лечение в Турции является разумным вариантом в вашем случае." },
      { label: "Ливия", text: "Виза по возрасту, семейная книга, легализация и перевод документов." },
      { label: "Алжир", text: "Виза по возрасту, документы для трансплантации, апостиль и присяжный перевод." },
      { label: "Марокко", text: "Безвизовый въезд, документы о родстве и этапы обследования в Турции." },
      { label: "Тунис", text: "Безвизовый въезд, документы о родстве, апостиль и присяжный перевод." },
      { label: "Иордания", text: "Виза, документы и заключения перед лечением в Турции." },
      { label: "Сирия", text: "Виза, документы и этапы оценки перед поездкой." },
      { label: "Йемен", text: "Виза, документы, сопровождающий и наблюдение после возвращения." },
      { label: "Судан", text: "Виза, документы и заключения перед поездкой." },
      { label: "Палестина", text: "Проездной документ, виза, документы и этапы оценки." },
      { label: "ОАЭ", text: "Въезд, документы, второе мнение и координация наблюдения." },
      { label: "Кувейт", text: "Въезд, документы, заключения и этапы лечения в Турции." },
      { label: "Ливан", text: "Освобождение с туристической формулировкой нужно подтвердить для лечения, индивидуальная и семейная выписки." },
      { label: "Катар", text: "Освобождение с туристической формулировкой и легализация личных документов через МИД." },
      { label: "Оман", text: "Девяносто дней в любом периоде 180, документы гражданского реестра и апостиль." },
      { label: "Бахрейн", text: "Обычный и служебный паспорта, свидетельства о рождении и браке, апостиль." },
      { label: "Сравнение стран Магриба", text: "Чем Алжир, Ливия, Марокко и Тунис различаются по визам, документам и легализации." },
    ],
  },
  tr: {
    heading: "Hangi ülkeden geliyorsunuz?",
    intro:
      "Vize kuralları ve akrabalık belgeleri ülkeden ülkeye değişir. Ülkenizi seçin, sizin için yazılan rehberi okuyun: yolculuktan önce ne hazırlanır, verici ve refakatçi ne getirir, tedavi maliyeti siz bir şey ödemeden önce hangi kalemlerden oluşur.",
    countries: [
      { label: "Irak", text: "Hasta, verici ve refakatçi için yaşa göre vize, akrabalık belgeleri, kalp, onkoloji ve nakil adımları." },
      { label: "Suudi Arabistan ve Körfez", text: "Vizesiz giriş, karmaşık vakalar ve ikinci görüş, yolculuktan önce gönderilecek raporlar." },
      { label: "Mısır", text: "Yaşa ve şartlara göre vize, Türkiye'de tedavinin vakanız için ne zaman mantıklı olduğu." },
      { label: "Libya", text: "Yaşa göre vize, aile cüzdanı, belgelerin onay ve çevirisi." },
      { label: "Cezayir", text: "Yaşa göre vize, nakil dosyası belgeleri, apostil ve yeminli çeviri." },
      { label: "Fas", text: "Vizesiz giriş, akrabalık belgeleri, Türkiye'de değerlendirme adımları." },
      { label: "Tunus", text: "Vizesiz giriş, akrabalık belgeleri, apostil ve yeminli çeviri." },
      { label: "Ürdün", text: "Türkiye’de tedavi öncesi vize, belgeler ve raporlar." },
      { label: "Suriye", text: "Yolculuk öncesi vize, belgeler ve değerlendirme adımları." },
      { label: "Yemen", text: "Vize, belgeler, refakatçi planı ve dönüş sonrası takip." },
      { label: "Sudan", text: "Yolculuk öncesi vize, belgeler ve raporlar." },
      { label: "Filistin", text: "Seyahat belgesi, vize, belgeler ve değerlendirme adımları." },
      { label: "Birleşik Arap Emirlikleri", text: "Giriş, belgeler, ikinci görüş ve takip koordinasyonu." },
      { label: "Kuveyt", text: "Giriş, belgeler, raporlar ve Türkiye’de tedavi adımları." },
      { label: "Lübnan", text: "Turistik ifadeli muafiyet tedavide teyit edilmeli, bireysel ve aile nüfus kayıt örnekleri." },
      { label: "Katar", text: "Turistik ifadeli muafiyet ve kişisel durum belgelerinin dışişleri üzerinden tasdiki." },
      { label: "Umman", text: "Her 180 günde doksan gün, medeni sicil belgeleri ve apostil." },
      { label: "Bahreyn", text: "Umumi ve resmi pasaport farkı, doğum ve evlilik belgeleri, apostil." },
      { label: "Mağrip karşılaştırması", text: "Cezayir, Libya, Fas ve Tunus arasında vize, belge ve onay farkları." },
    ],
  },
};

export function CountryPicker({ locale }: { locale: Locale }) {
  const copy = COPY[locale];
  return (
    <section className="bg-white py-14 sm:py-20">
      <div className="container-page">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-semibold text-navy sm:text-4xl">
            {copy.heading}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate">
            {copy.intro}
          </p>
        </div>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {COUNTRY_IDS.map((id, i) => (
            <Link
              key={id}
              href={guidePath(locale, id)}
              className="group rounded-2xl border border-line-soft bg-white p-5 shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:border-bright/40 hover:shadow-lift"
            >
              <span className="flex items-center justify-between gap-2 text-base font-semibold text-navy group-hover:text-action">
                {copy.countries[i].label}
                <ArrowRight
                  className="flip-rtl h-4 w-4 shrink-0 text-action"
                  aria-hidden="true"
                />
              </span>
              <span className="mt-2 block text-[13px] leading-relaxed text-slate">
                {copy.countries[i].text}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
