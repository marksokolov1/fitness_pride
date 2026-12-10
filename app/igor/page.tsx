import type { Metadata } from 'next';
import Image from 'next/image';
import styles from './igor.module.css';

const pageUrl = 'https://fitnessprideschool.ru/igor/';
const portrait = '/teachers/igor-maistruk.jpg';
const title = 'Игорь Майструк — персональное онлайн-сопровождение';
const description =
  'Месяц тренировок по программе Игоря Майструка. Видео упражнений, рекомендации по питанию и личная обратная связь в Telegram.';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: pageUrl },
  openGraph: {
    title,
    description,
    url: pageUrl,
    siteName: 'Игорь Майструк',
    locale: 'ru_RU',
    type: 'website',
    images: [{ url: portrait, width: 1200, height: 1600, alt: 'Игорь Майструк в тренажёрном зале' }],
  },
  twitter: { card: 'summary', title, description, images: [portrait] },
};

const enrollmentOpen = true;
const telegramProfile = 'https://t.me/igor_maistruk';
const message = 'Игорь, здравствуйте! Хочу узнать условия онлайн-сопровождения.';

const benefits = [
  {
    title: 'Программа и мои видео',
    text: 'Я адаптирую свою программу под вашу цель, опыт, график и доступное оборудование. В FitFreak вы увидите план тренировок и мои видео с демонстрацией упражнений.',
  },
  {
    title: 'Питание под вашу нагрузку',
    text: 'Дам ориентиры по калориям, белкам, жирам и углеводам и подскажу, какие продукты помогут их набрать. При необходимости пересмотрю калорийность с учётом вашей активности и того, как идут тренировки.',
  },
  {
    title: 'Личная связь со мной',
    text: 'В течение месяца мы общаемся в Telegram. Вы рассказываете, как проходят занятия, а я отвечаю на вопросы и при необходимости меняю упражнения, нагрузку или расписание.',
  },
];

const steps = [
  ['Созваниваемся', 'На старте обсуждаем вашу цель, опыт и сколько времени вы готовы выделять на тренировки.'],
  ['Начинаете тренироваться', 'Я даю вам адаптированную программу, видео упражнений и рекомендации по питанию. Занимаетесь самостоятельно в удобное время.'],
  ['Сверяемся по ходу месяца', 'Вы делитесь обратной связью в Telegram. Я смотрю, как идёт работа, объясняю, что стоит изменить, и корректирую план.'],
];

function ConditionsLink({ className }: { className?: string }) {
  if (!enrollmentOpen) return null;

  return (
    <a className={className} href={`${telegramProfile}?text=${encodeURIComponent(message)}`}>
      Узнать условия
    </a>
  );
}

export default function IgorCoachingPage() {
  return (
    <div className={styles.page}>
      <a className={styles.skipLink} href="#coaching">К содержанию</a>
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <span className={styles.name}>Игорь Майструк</span>
          <span className={styles.headerDescriptor}>Персональное онлайн-сопровождение</span>
          <ConditionsLink className={`${styles.button} ${styles.headerButton}`} />
        </div>
      </header>

      <main id="coaching">
        <section className={`${styles.wrap} ${styles.hero}`} aria-labelledby="coaching-title">
          <div className={styles.heroCopy}>
            <p className={styles.status}>
              <span className={enrollmentOpen ? styles.openDot : styles.closedDot} aria-hidden="true" />
              {enrollmentOpen ? 'Набор открыт · места ограничены' : 'Набор закрыт'}
            </p>
            <h1 id="coaching-title">Месяц тренировок <em>под моим руководством</em></h1>
            <p className={styles.intro}>
              Я Игорь Майструк. Вы тренируетесь онлайн по моей программе с моими видео и рекомендациями по питанию. Я адаптирую план под вас и лично сопровождаю вас в течение месяца.
            </p>
            <div className={styles.heroAction}>
              <ConditionsLink className={styles.button} />
              {enrollmentOpen && <span>Откроется чат со мной в Telegram</span>}
            </div>
          </div>
          <figure className={styles.portrait}>
            <Image
              src={portrait}
              alt="Игорь Майструк в тренажёрном зале"
              fill
              preload
              sizes="(max-width: 760px) 100vw, (max-width: 1220px) 42vw, 500px"
            />
            <figcaption>Фитнес-тренер и нутрициолог <span>Более 15 лет в фитнесе</span></figcaption>
          </figure>
        </section>

        <section className={styles.lightSection} aria-labelledby="coaching-benefits">
          <div className={styles.wrap}>
            <h2 id="coaching-benefits">Что входит в месяц сопровождения</h2>
            <div className={styles.benefits}>
              {benefits.map(({ title, text }) => (
                <article key={title}>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className={`${styles.wrap} ${styles.process}`} aria-labelledby="coaching-process">
          <div>
            <h2 id="coaching-process">Как мы будем работать</h2>
            <p>Весь формат онлайн. Подойдёт, если вы уже занимаетесь самостоятельно или возвращаетесь к тренировкам после перерыва и хотите идти по понятному плану.</p>
          </div>
          <ol className={styles.steps}>
            {steps.map(([title, text]) => (
              <li key={title}><h3>{title}</h3><p>{text}</p></li>
            ))}
          </ol>
        </section>

        <section className={styles.bio} aria-labelledby="coaching-bio">
          <div className={`${styles.wrap} ${styles.bioInner}`}>
            <h2 id="coaching-bio">Обо мне</h2>
            <p>Я фитнес-тренер, нутрициолог и основатель школы Fitness Pride, где мы готовим фитнес-инструкторов. У меня высшее образование по адаптивной физической культуре и более 15 лет опыта в фитнесе. В работе я объясняю, зачем нужно каждое упражнение и как менять нагрузку по мере прогресса.</p>
          </div>
        </section>

        <section className={`${styles.wrap} ${styles.contact}`} aria-labelledby="coaching-contact">
          <div>
            <h2 id="coaching-contact">{enrollmentOpen ? 'Обсудим вашу цель?' : 'Сейчас набор закрыт'}</h2>
            {enrollmentOpen ? (
              <p>Напишите мне в Telegram. Расскажу о стоимости, доступе к FitFreak и условиях старта. Мест немного, потому что я лично работаю с каждым.</p>
            ) : (
              <p>Я лично работаю с каждым клиентом и открою набор снова, когда появятся места.</p>
            )}
          </div>
          <ConditionsLink className={styles.button} />
        </section>
      </main>

      <footer className={`${styles.wrap} ${styles.footer}`}>
        <span>Игорь Майструк</span>
        <a href={telegramProfile}>Telegram</a>
      </footer>
    </div>
  );
}
