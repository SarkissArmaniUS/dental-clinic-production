// Site content per language. Keys (concern names, FAQ categories) are Ukrainian because they go into requests.
import type { Locale } from "./i18n";
import { fr as frData } from "./translations/fr";
import { de as deData } from "./translations/de";
import { it as itData } from "./translations/it";

export interface Service { title: string; icon: string; concern: string; text: string }
export interface Step { title: string; text: string }
export interface FaqItem { cat: string; q: string; a: string }
export interface Member { name: string; role: string; photo: string; lead?: boolean; bio?: string; tags: string[]; facts?: string[] }
export interface Content {
  city: string;
  street: string;
  address: string;
  hours: string;
  services: Service[];
  steps: Step[];
  // Pairs [value, label]
  concerns: string[][];
  faqCats: string[][];
  faq: FaqItem[];
  team: Member[];
}

const uk: Content = {
  city: "Полтава",
  street: "вул. Героїв Азова, 4",
  address: "вул. Героїв Азова, 4, Полтава",
  hours: "Пн–Сб 9:00–19:00",
  services: [
    { title: "Лікування карієсу", icon: "caries", concern: "Пломба", text: "Реставрація, яку не видно." },
    { title: "Імплантація зубів", icon: "implant", concern: "Імплантація", text: "Повне відновлення втраченого або зруйнованого зуба за допомогою дентальних імплантатів." },
    { title: "Протезування зубів", icon: "crown", concern: "Протезування", text: "Вирішимо будь які проблеми відсутності зубів, великий вибір відновлення жування та естетики за допомогою коронок, вінірів і протезів." },
    { title: "Професійна гігієна", icon: "clean", concern: "", text: "Видалення нальоту й каменю, полірування, поради щодо домашнього догляду." },
    { title: "Відбілювання зубів", icon: "whitening", concern: "Відбілювання", text: "Ваша усмішка може бути ще яскравішою, лише за один візит. Стаціонарне відбілювання за допомогою сучасних ламп і дієвих гелів, без шкоди для емалі." },
    { title: "Дитяча стоматологія", icon: "kids", concern: "Дитина", text: "Адаптація дитини до стоматологічного візиту, навчання гігієні, лікування карієсу з його ускладненнями, робота з прикусом (пластинки, капи, брекет система)." },
  ],
  steps: [
    { title: "Огляд і діагностика", text: "Детальний огляд лікаря, з аналізом всіх дентальних досліджень" },
    { title: "План і вартість", text: "Ви отримуєте не просто план лікування, а й чіткий алгоритм подальших дій, з повним переліком обʼєму робіт та вартості лікування" },
    { title: "Лікування", text: "Лікування проводить команда із вузькоспеціалізованих лікарів-стоматологів, які найкраще знаються в захворюваннях ваших зубів за погодженим планом" },
    { title: "Спостереження", text: "Нагадуємо про контрольні візити, щоб проблеми не поверталися." },
  ],
  concerns: [["Біль у зубі", "Біль у зубі"], ["Імплантація", "Імплантація"], ["Пломба", "Пломба"], ["Чутливість", "Чутливість"], ["Кровоточать ясна", "Кровоточать ясна"], ["Відбілювання", "Відбілювання"], ["Протезування", "Протезування"], ["Дитина", "Дитина"], ["Інше", "Інше"]],
  faqCats: [["Усі", "Усі"], ["Лікування", "Лікування"], ["Імплантація", "Імплантація"], ["Діти", "Діти"], ["Запис і ціни", "Запис і ціни"]],
  faq: [
    { cat: "Запис і ціни", q: "Як записатися на прийом до стоматолога?", a: "Ви можете записатися телефоном, через форму на сайті або написавши нам у месенджери. Наш адміністратор допоможе підібрати зручні для вас дату та час." },
    { cat: "Запис і ціни", q: "Чи потрібно попередньо записуватися?", a: "Так, ми рекомендуємо записуватися заздалегідь, щоб обрати зручний для вас час." },
    { cat: "Запис і ціни", q: "Чи можна потрапити до стоматолога терміново?", a: "Так, за можливості ми надаємо допомогу пацієнтам із гострим зубним болем та іншими невідкладними проблемами без попереднього запису." },
    { cat: "Запис і ціни", q: "Що потрібно взяти із собою на перший прийом?", a: "Бажано мати документ, що посвідчує особу, а також попередні стоматологічні знімки або медичні висновки, якщо вони є." },
    { cat: "Запис і ціни", q: "Скільки коштує консультація стоматолога?", a: "Вартість консультації залежить від спеціаліста та обсягу додаткових досліджень. Актуальні ціни можна дізнатися в адміністратора або у розділі «Послуги»." },
    { cat: "Запис і ціни", q: "Чи можна дізнатися вартість лікування заздалегідь?", a: "Так. Після огляду та необхідної діагностики лікар складе індивідуальний план лікування із зазначенням вартості." },
    { cat: "Запис і ціни", q: "Чи є можливість оплачувати лікування частинами?", a: "Можливість поетапної оплати залежить від виду лікування. Деталі можна уточнити в адміністратора клініки." },
    { cat: "Лікування", q: "Чи боляче лікувати зуби?", a: "Сучасна стоматологія використовує ефективні методи знеболення, які допомагають зробити лікування максимально комфортним." },
    { cat: "Лікування", q: "Чи використовуєте ви анестезію?", a: "Так, за показаннями ми застосовуємо місцеву анестезію з урахуванням індивідуальних особливостей пацієнта." },
    { cat: "Лікування", q: "Скільки часу триває лікування зуба?", a: "Тривалість залежить від складності клінічного випадку та обсягу необхідних процедур." },
    { cat: "Лікування", q: "Чи можна лікувати зуби під час вагітності?", a: "Так, багато стоматологічних процедур можна проводити під час вагітності. Важливо повідомити лікаря про положення, щоб правильно спланувати лікування у дозводений лікарем період вагітності." },
    { cat: "Імплантація", q: "Що таке імплантація зубів?", a: "Імплантація — це сучасний метод відновлення втрачених зубів за допомогою спеціального імплантату, який встановлюється в кісткову тканину." },
    { cat: "Імплантація", q: "Скільки часу займає імплантація?", a: "Тривалість залежить від стану кісткової тканини, обраного методу та індивідуальних особливостей пацієнта." },
    { cat: "Імплантація", q: "Чи можна встановити імплант, якщо давно немає зуба?", a: "У багатьох випадках так. Для цього необхідно провести діагностику та оцінити стан кісткової тканини." },
    { cat: "Лікування", q: "Як часто потрібно відвідувати стоматолога?", a: "Рекомендується проходити профілактичний огляд приблизно кожні 6 місяців." },
    { cat: "Лікування", q: "Як часто потрібно робити професійну чистку зубів?", a: "Частоту професійної гігієни визначає стоматолог залежно від стану порожнини рота та схильності до утворення зубного нальоту. В середньому раз на 6 місяців." },
    { cat: "Лікування", q: "Чи шкодить професійна чистка зубів емалі?", a: "Ні, професійна гігієна, виконана за показаннями та правильною методикою, не пошкоджує здорову емаль, навпаки це профілактична процедура, яка допомагає ідентифікувати нові проблеми та запобігти ускладненню наявних старих." },
    { cat: "Діти", q: "Чи лікуєте ви дітей?", a: "Так, клініка має дитячого стоматолога, ми приймаємо маленьких пацієнтів і створюємо комфортні умови для їхнього лікування, також працює ортодонт." },
    { cat: "Запис і ціни", q: "Чи можна перенести або скасувати запис?", a: "Так, просимо за можливості повідомити адміністратора заздалегідь, якщо ваші плани змінилися. Номер для зв’язку: +380 97 067 66 77." },
    { cat: "Лікування", q: "Чи надаєте ви гарантію на стоматологічні послуги?", a: "Умови гарантії залежать від виду процедури та стану зуба, який лікують. Детальну інформацію надає лікар після консультації." },
  ],
  team: [
    { name: "Саркисян Алена Игоревна", role: "Головний лікар, стоматолог-ортопед", photo: "/team/alena-sarkisian.jpg", lead: true, tags: [] },
    { name: "Полтавська Юлія Олександрівна", role: "Лікар-стоматолог терапевт, естетична реставрація", photo: "/team/yulia-poltavska.jpg", tags: [] },
  ],
};

const en: Content = {
  city: "Poltava",
  street: "Heroiv Azova St., 4",
  address: "Heroiv Azova St., 4, Poltava",
  hours: "Mon–Sat 9:00–19:00",
  services: [
    { title: "Caries treatment", icon: "caries", concern: "Пломба", text: "A restoration no one will notice." },
    { title: "Dental implants", icon: "implant", concern: "Імплантація", text: "Full restoration of a lost or damaged tooth with dental implants." },
    { title: "Dental prosthetics", icon: "crown", concern: "Протезування", text: "We solve any problem of missing teeth, with a wide choice of restorations for chewing and aesthetics: crowns, veneers and dentures." },
    { title: "Professional hygiene", icon: "clean", concern: "", text: "Removal of plaque and tartar, polishing, and advice on home care." },
    { title: "Teeth whitening", icon: "whitening", concern: "Відбілювання", text: "Your smile can be even brighter in a single visit. In-office whitening with modern lamps and effective gels, without harming enamel." },
    { title: "Pediatric dentistry", icon: "kids", concern: "Дитина", text: "Helping children get used to the dental visit, teaching hygiene, treating caries and its complications, and bite correction (plates, retainers, braces)." },
  ],
  steps: [
    { title: "Examination and diagnostics", text: "A detailed examination by the doctor, with analysis of all dental research." },
    { title: "Plan and price", text: "You get not just a treatment plan, but a clear sequence of next steps, with a full list of work and the cost of treatment." },
    { title: "Treatment", text: "Treatment is carried out by a team of specialist dentists who know your dental conditions best, following the agreed plan." },
    { title: "Follow-up", text: "We remind you about check-up visits so that problems don't come back." },
  ],
  concerns: [["Біль у зубі", "Toothache"], ["Імплантація", "Implants"], ["Пломба", "Filling"], ["Чутливість", "Sensitivity"], ["Кровоточать ясна", "Bleeding gums"], ["Відбілювання", "Whitening"], ["Протезування", "Prosthetics"], ["Дитина", "Children"], ["Інше", "Other"]],
  faqCats: [["Усі", "All"], ["Лікування", "Treatment"], ["Імплантація", "Implants"], ["Діти", "Children"], ["Запис і ціни", "Booking & prices"]],
  faq: [
    { cat: "Запис і ціни", q: "How do I book an appointment with a dentist?", a: "You can book by phone, through the form on our website, or by writing to us in messengers. Our administrator will help you choose a convenient date and time." },
    { cat: "Запис і ціни", q: "Do I need to book in advance?", a: "Yes, we recommend booking ahead so you can choose a convenient time." },
    { cat: "Запис і ціни", q: "Can I see a dentist urgently?", a: "Yes. Where possible, we help patients with acute toothache and other urgent problems without prior booking." },
    { cat: "Запис і ціни", q: "What should I bring to the first visit?", a: "It's best to bring an identity document, as well as previous dental X-rays or medical reports, if you have them." },
    { cat: "Запис і ціни", q: "How much does a dental consultation cost?", a: "The cost of the consultation depends on the specialist and the scope of additional examinations. For current prices, ask the administrator or see the Services section." },
    { cat: "Запис і ціни", q: "Can I find out the cost of treatment in advance?", a: "Yes. After the examination and the necessary diagnostics, the doctor will draw up an individual treatment plan with the cost indicated." },
    { cat: "Запис і ціни", q: "Can I pay for treatment in installments?", a: "Staged payment depends on the type of treatment. You can clarify the details with the clinic administrator." },
    { cat: "Лікування", q: "Does tooth treatment hurt?", a: "Modern dentistry uses effective pain-relief methods that help make treatment as comfortable as possible." },
    { cat: "Лікування", q: "Do you use anesthesia?", a: "Yes. Where indicated, we use local anesthesia, taking into account the patient's individual characteristics." },
    { cat: "Лікування", q: "How long does tooth treatment take?", a: "The duration depends on the complexity of the clinical case and the scope of the necessary procedures." },
    { cat: "Лікування", q: "Can teeth be treated during pregnancy?", a: "Yes, many dental procedures can be done during pregnancy. It's important to tell the doctor about your pregnancy so that treatment can be planned for the period the doctor allows." },
    { cat: "Імплантація", q: "What is dental implantation?", a: "Implantation is a modern method of replacing lost teeth using a special implant that is placed into the jawbone." },
    { cat: "Імплантація", q: "How long does implantation take?", a: "The duration depends on the condition of the bone tissue, the chosen method and the patient's individual characteristics." },
    { cat: "Імплантація", q: "Can an implant be placed if a tooth has been missing for a long time?", a: "In many cases, yes. This requires diagnostics and an assessment of the bone tissue." },
    { cat: "Лікування", q: "How often should I see a dentist?", a: "A preventive check-up is recommended about every 6 months." },
    { cat: "Лікування", q: "How often should I have a professional teeth cleaning?", a: "The dentist determines how often professional hygiene is needed, depending on the condition of the oral cavity and the tendency to plaque build-up. On average, once every 6 months." },
    { cat: "Лікування", q: "Does professional teeth cleaning damage enamel?", a: "No. Professional hygiene performed as indicated and with the correct technique does not damage healthy enamel. On the contrary, it is a preventive procedure that helps identify new problems and prevent complications of existing ones." },
    { cat: "Діти", q: "Do you treat children?", a: "Yes, the clinic has a pediatric dentist. We welcome young patients and create comfortable conditions for their treatment. An orthodontist also works here." },
    { cat: "Запис і ціни", q: "Can I reschedule or cancel an appointment?", a: "Yes. Please let the administrator know in advance if your plans change. Contact number: +380 97 067 66 77." },
    { cat: "Лікування", q: "Do you provide a guarantee for dental services?", a: "Warranty terms depend on the type of procedure and the condition of the tooth being treated. The doctor provides detailed information after the consultation." },
  ],
  team: [
    { name: "Alena Sarkisian", role: "Chief dentist, orthopedic dentist", photo: "/team/alena-sarkisian.jpg", lead: true, tags: [] },
    { name: "Yulia Poltavska", role: "Dentist-therapist, aesthetic restoration", photo: "/team/yulia-poltavska.jpg", tags: [] },
  ],
};

export const content: Record<Locale, Content> = { uk, en, fr: frData.content, de: deData.content, it: itData.content };
