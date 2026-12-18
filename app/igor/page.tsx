import type { Metadata } from 'next';
import Image from 'next/image';
import { SiTelegram } from 'react-icons/si';
import styles from './igor.module.css';

const pageUrl = 'https://fitnessprideschool.ru/igor/';
const portrait = '/teachers/igor-maistruk.jpg';
const title = 'Игорь Майструк — персональное онлайн-сопровождение';
const description =
  'Персональное онлайн-ведение с Игорем Майструком. Тренировки в зале, авторские видео, рекомендации по питанию и четыре личных разбора за 30 дней.';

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
    text: 'За 30 минут обсудим вашу цель, опыт, график, оборудование и привычки в питании. Подберём режим на два или три занятия в зале в неделю.',
  },
  {
    label: 'Тренировки и питание',
    title: 'Вы получаете мой план и видео',
    text: 'В FitFreak Pro я назначу упражнения, подходы и нагрузку, добавлю свои видео. Задам ориентиры по калориям и БЖУ и предложу продукты и простые варианты блюд.',
  },
  {
    label: 'По ходу работы',
    title: 'Я веду вас и корректирую план',
    text: 'Раз в неделю я смотрю ваш отчёт и при необходимости меняю упражнения, нагрузку или цели по питанию. К каждому из четырёх разборов можно приложить одно короткое видео рабочего подхода.',
  },
  {
    label: 'После первого месяца',
    title: 'Определяем следующий шаг',
    text: 'На итоговом созвоне до 15 минут сверим прогресс и выберем следующий приоритет. Если захотите продолжить, обновлю программу на следующие 30 дней.',
  },
];

const questions = [
  ['Кто будет отвечать мне в Telegram?', 'Я сам. Между еженедельными разборами вы можете писать мне о тренировках и питании. Ориентир по обычным вопросам — до конца следующего рабочего дня.'],
  ['Как открывается следующая тренировка?', 'После занятия сообщите мне в Telegram, что закончили и когда планируете следующее. Я отмечу выполнение и открою следующий день. На старте договоримся, как это будет работать при переносах и в выходные.'],
  ['Нужно ли присылать каждый приём пищи?', 'Договоримся, в каком объёме вести дневник в FitFreak Pro. Я смотрю на питание в рамках еженедельных разборов и при необходимости уточняю рекомендации. Ежедневное меню и проверка каждого приёма пищи в формат не входят.'],
  ['Подойдёт ли мне этот формат?', 'Да, если вы уже можете тренироваться самостоятельно в зале или возвращаетесь после перерыва. Вы занимаетесь по плану и моим видео. Мы созваниваемся на старте и подводим итоги в конце цикла.'],
  ['Можно ли продолжить после первых 30 дней?', 'Да. В конце цикла обсудим ваш прогресс и следующий шаг. Если решим продолжить, я адаптирую план на следующий период.'],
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
          <nav className={styles.nav} aria-label="Разделы страницы">
            <a href="#coaching-process">Как проходит</a>
            <a href="#coaching-app">Приложение</a>
            <a href="#coaching-offer">Стоимость</a>
          </nav>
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
              <p className={styles.intro}>Вы тренируетесь по моей программе и видео. Я лично отвечаю в Telegram, разбираю вашу неделю и меняю план тренировок и питания по мере прогресса.</p>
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
              <p>В первые 30 дней выстраиваем режим, который вписывается в вашу жизнь. Дальше опираемся на результаты, чтобы выбрать следующую цель.</p>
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

        <section className={styles.appSection} aria-labelledby="coaching-app">
          <div className={`${styles.wrap} ${styles.appInner}`}>
            <div className={styles.reveal}>
              <p className={styles.eyebrow}>FitFreak Pro</p>
              <h2 id="coaching-app">Ваш план всегда под рукой</h2>
              <p>В русскоязычном приложении вы открываете текущую тренировку, смотрите мои видео и сверяетесь с актуальными рекомендациями. Когда я меняю план, вы видите новую версию в приложении.</p>
              <ul className={styles.appList}>
                <li><strong>Тренировки</strong><span>Упражнения, подходы, повторения и видео с техникой.</span></li>
                <li><strong>Питание</strong><span>Цели по КБЖУ, дневник и ваши рецепты. При необходимости помогу адаптировать привычное блюдо.</span></li>
              </ul>
            </div>
            <figure className={`${styles.appFigure} ${styles.reveal}`}>
              <div className={styles.appScreens}>
                <Image src="/igor/fitfreak-training.jpg" alt="Главный экран FitFreak Pro с текущей тренировкой" width={540} height={1205} />
                <Image src="/igor/fitfreak-nutrition.jpg" alt="Дневник питания FitFreak Pro с целями по калориям и БЖУ" width={540} height={1205} />
              </div>
              <figcaption>Экраны FitFreak Pro с демонстрационными данными</figcaption>
            </figure>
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

        <section className={`${styles.wrap} ${styles.offer} ${styles.reveal}`} aria-labelledby="coaching-offer">
          <div className={styles.offerCopy}>
            <h2 id="coaching-offer">Персональное ведение</h2>
            <p>Один формат с личной обратной связью. В конце каждого цикла вместе решаем, как двигаться дальше.</p>
            <ul>
              <li>Стартовый и итоговый созвоны с Игорем</li>
              <li>Авторская программа, видео и рекомендации по питанию</li>
              <li>Четыре личных разбора и связь в Telegram</li>
            </ul>
          </div>
          <div className={styles.offerTerms}>
            <p className={styles.cost}><strong>10 000 ₽</strong><span>за 30 дней работы с Игорем</span></p>
            <p>Подписка FitFreak Pro оплачивается отдельно. Актуальную стоимость доступа уточним до оплаты сопровождения.</p>
            <ConditionsLink className={styles.button} />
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
