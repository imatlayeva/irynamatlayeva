import Reveal from "@/components/ui/Reveal";
import styles from "./HowItWorks.module.css";

export default function HowItWorks() {
  return (
    <section className={styles.section} id="therapy">
      <div className={styles.inner}>
        {/* Left column — sticky label + heading + pull quote */}
        <div className={styles.labelCol}>
          <Reveal>
            <p className={styles.sectionLabel}>Як працює терапія</p>
            <h2 className={styles.heading}>
              Помітити —<br />і знайти <em>опору</em>
            </h2>
          </Reveal>

          <Reveal delay={0.15}>
            <blockquote className={styles.pullQuote}>
              Внутрішня опора — це не відсутність страху чи сумнівів, а
              здатність залишатися із собою, навіть коли вони є.
            </blockquote>
          </Reveal>

          <Reveal delay={0.25}>
            <div className={styles.sideNote}>
              <span className={styles.sideNoteLabel}>Підхід</span>
              <p>Гештальт</p>
            </div>
            <div className={styles.sideNote}>
              <span className={styles.sideNoteLabel}>Основа</span>
              <p>Усвідомлення в контакті</p>
            </div>
            <div className={styles.sideNote}>
              <span className={styles.sideNoteLabel}>Що може розвиватися</span>
              <p>
                Внутрішня опора, свобода вибору і можливість жити відповідно до
                себе
              </p>
            </div>
          </Reveal>
        </div>

        {/* Right column — full text */}
        <div className={`${styles.textCol} ${styles.body}`}>
          <Reveal>
            <p>
              У гештальт-терапії ми не прагнемо механічно «закрити» всі
              незавершені ситуації чи позбутися складних переживань. Ми
              досліджуємо досвід людини в його цілісності: думки, почуття,
              тілесні відчуття, потреби та те, що відбувається у взаємодії зі
              світом.
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <div className={styles.gestalt}>
              <p>
                Увага приділяється не лише тому, що відбувається, а й тому, як
                саме ти це переживаєш. Що відчуваєш, чого хочеш, як реагуєш,
                наближаєшся до інших чи віддаляєшся від них. Важливі і
                теперішній момент, і досвід, який продовжує проявлятися у твоєму
                житті.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.05}>
            <div className={styles.skillsBlock}>
              <p>
                Поступово з'являється можливість не лише проживати те, що з
                тобою відбувається, а й помічати себе в цьому досвіді: розуміти
                свої почуття, потреби та реакції, бачити більше можливостей для
                вибору.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.05}>
            <div className={styles.warning}>
              <p className={styles.closing}>
                Терапія — це спільне дослідження, у якому поступово з'являється
                простір для нового досвіду. Можна вчитися краще розуміти власні
                потреби й бажання, відрізняти їх від очікувань інших, говорити
                про важливе, пробувати інакше будувати стосунки та залишатися із
                собою навіть у невизначеності.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.05}>
            <div className={styles.skillsBlock}>
              <p>
                Так усвідомлення поступово переходить у зміни в повсякденному
                житті: з'являється більше свободи у виборі, більше контакту із
                собою та іншими й можливість спиратися на себе, не відмовляючись
                від підтримки.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
