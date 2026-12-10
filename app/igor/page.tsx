import type { Metadata } from 'next';
import Image from 'next/image';
import { SiTelegram } from 'react-icons/si';
import styles from './igor.module.css';

const pageUrl = 'https://fitnessprideschool.ru/igor/';
const portrait = '/teachers/igor-maistruk.jpg';
const title = 'Игорь Майструк — персональное онлайн-сопровождение';
const description =
  'Персональное онлайн-ведение с Игорем Майструком. Авторская программа, видео упражнений, рекомендации по питанию и личная обратная связь.';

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

const coachingStages = [
  {
    label: 'Перед стартом',
    title: 'Лично созваниваемся',
    text: 'Обсудим вашу цель, опыт, график и оборудование. Так я пойму, как адаптировать свою программу под вас.',
  },
  {
    label: 'Тренировки и питание',
    title: 'Вы получаете мой план и видео',
    text: 'В FitFreak будут тренировки и мои видео с демонстрацией упражнений. По питанию дам ориентиры по калориям и БЖУ и подскажу, какие продукты помогут их набрать.',
  },
  {
    label: 'По ходу работы',
    title: 'Я веду вас и корректирую план',
    text: 'Вы рассказываете в Telegram, как проходят занятия. Я отвечаю лично и при необходимости меняю упражнения, нагрузку или калорийность с учётом вашей активности.',
  },
  {
    label: 'После первого месяца',
    title: 'Определяем следующий шаг',
    text: 'Обсудим, что изменилось и над чем стоит работать дальше. Если решим продолжить, я обновлю программу под следующую цель.',
  },
];

const questions = [
  ['Кто будет отвечать мне в Telegram?', 'Я сам. Во время сопровождения вы можете писать мне о тренировках и питании. Формат и частоту сверок обсудим перед стартом.'],
  ['Что нужно для занятий?', 'Вы тренируетесь самостоятельно в удобное время. На созвоне обсудим, где вы занимаетесь и какое оборудование у вас есть. План и видео будут доступны в FitFreak.'],
  ['Как узнать стоимость и начать?', 'Напишите мне в Telegram. Обсудим вашу цель, стоимость сопровождения, условия доступа к FitFreak и когда сможем начать.'],
];

function ConditionsLink({ className }: { className?: string }) {
  if (!enrollmentOpen) return null;

  return (
    <a className={className} href={`${telegramProfile}?text=${encodeURIComponent(message)}`}>
      <SiTelegram aria-hidden="true" focusable="false" />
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
          <p className={styles.status}>
            <span className={enrollmentOpen ? styles.openDot : styles.closedDot} aria-hidden="true" />
            {enrollmentOpen ? 'Набор открыт' : 'Набор закрыт'}
          </p>
        </div>
      </header>

      <main id="coaching">
        <section className={styles.heroStage} aria-labelledby="coaching-title">
          <div className={`${styles.wrap} ${styles.hero}`}>
            <div className={styles.heroHeading}>
              <p className={styles.eyebrow}>Персональное онлайн-ведение 1:1</p>
              <h1 id="coaching-title"><span>Ваш тренер.</span> <em>На каждом этапе.</em></h1>
            </div>
            <figure className={styles.portrait}>
              <Image
                src={portrait}
                alt="Игорь Майструк в тренажёрном зале"
                fill
                preload
                sizes="(max-width: 760px) 100vw, (max-width: 1220px) 45vw, 560px"
              />
              <figcaption><strong>Игорь Майструк</strong><span>Фитнес-тренер и нутрициолог</span></figcaption>
            </figure>
            <div className={styles.heroCopy}>
              <p className={styles.intro}>Я лично веду вас в тренировках и помогаю с питанием. В первый месяц мы выстроим режим, а дальше я буду адаптировать программу по мере вашего прогресса.</p>
              <div className={styles.heroAction}>
                <ConditionsLink className={styles.button} />
                <span>{enrollmentOpen ? 'Мест немного. Вы общаетесь напрямую со мной.' : 'Сейчас все места заняты'}</span>
              </div>
            </div>
          </div>
        </section>

        <section className={styles.lightSection} aria-labelledby="coaching-process">
          <div className={`${styles.wrap} ${styles.process}`}>
            <div className={styles.processIntro}>
              <h2 id="coaching-process">Как мы будем работать</h2>
              <p>Начинаем с личного созвона. Дальше я веду вас по программе и помогаю понять, когда менять нагрузку, питание или график.</p>
            </div>
            <ol className={styles.steps} role="list">
              {coachingStages.map(({ label, title, text }) => (
                <li key={title}>
                  <p className={styles.phase}>{label}</p>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className={`${styles.wrap} ${styles.example} ${styles.reveal}`} aria-labelledby="coaching-example">
          <div>
            <h2 id="coaching-example">Как я корректирую вашу нагрузку</h2>
            <p>По вашим отчётам я вижу, как даётся нагрузка, и объясняю, что изменить к следующей тренировке.</p>
          </div>
          <div className={styles.exchange}>
            <p className={styles.eyebrow}>Пример переписки</p>
            <div className={styles.clientMessage}><strong>Вы</strong><p>В жиме гантелей сделал 12 повторений в первом подходе, а в последнем только 7. На следующей тренировке вес прибавлять?</p></div>
            <div className={styles.coachMessage}><strong>Игорь</strong><p>Вес пока оставим. В первом подходе остановись на 10 повторениях и чуть дольше отдохни перед следующим. Посмотрим, получится ли выполнить все подходы ровнее. Обновлю это в плане.</p></div>
          </div>
        </section>

        <section className={styles.bio} aria-labelledby="coaching-bio">
          <div className={`${styles.wrap} ${styles.bioInner} ${styles.reveal}`}>
            <div>
              <p className={styles.eyebrow}>Ваш тренер</p>
              <h2 id="coaching-bio">Игорь Майструк</h2>
              <p>Я фитнес-тренер и нутрициолог. Как преподаватель, я привык объяснять, зачем нужно упражнение и когда пора менять нагрузку. Так вы понимаете, почему план устроен именно так, и увереннее тренируетесь самостоятельно.</p>
            </div>
            <dl className={styles.credentials}>
              <div><dt>Опыт</dt><dd>Более 15 лет в фитнесе</dd></div>
              <div><dt>Образование</dt><dd>Адаптивная физическая культура</dd></div>
              <div><dt>Преподавание</dt><dd>Основатель школы Fitness Pride</dd></div>
            </dl>
          </div>
        </section>

        <section className={`${styles.wrap} ${styles.faq} ${styles.reveal}`} aria-labelledby="coaching-faq">
          <h2 id="coaching-faq">Перед стартом</h2>
          <div>
            {questions.map(([question, answer]) => (
              <details key={question}><summary>{question}</summary><p>{answer}</p></details>
            ))}
          </div>
        </section>

        <section className={`${styles.wrap} ${styles.contact} ${styles.reveal}`} aria-labelledby="coaching-contact">
          <div>
            <h2 id="coaching-contact">{enrollmentOpen ? 'Давайте познакомимся' : 'Сейчас набор закрыт'}</h2>
            {enrollmentOpen ? (
              <p>Напишите мне в Telegram и расскажите, чего хотите от тренировок. Обсудим вашу цель и условия сопровождения.</p>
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
