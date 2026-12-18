import { Link } from '../router';
import Breadcrumbs from '../components/Breadcrumbs';
import { AnchorLink } from '../components/Links';
import YandexMap from '../components/YandexMap';
import { CarIcon, ClockIcon, MailIcon, MetroIcon, PhoneIcon, PinIcon, TelegramIcon, VkIcon, WalkIcon, YoutubeIcon } from '../components/Icons';
import { SITE } from '../data/site';

const DIRECTION_ICONS = { metro: MetroIcon, foot: WalkIcon, car: CarIcon };
const SOCIAL_ICONS = { vk: VkIcon, telegram: TelegramIcon, youtube: YoutubeIcon };
import { usePageTitle } from '../hooks/usePageTitle';

export default function Contacts() {
  usePageTitle('Контакты', `Телефон, e-mail, адрес и часы работы магазина «${SITE.name}».`);

  return (
    <>
      <Breadcrumbs items={[{ label: 'Контакты' }]} />

      <section className="section">
        <h1>Контакты</h1>
        <p>Заходите в мастерскую, звоните или пишите: отвечаем на вопросы о снаряжении, образцах и выезде на фестивали.</p>

        <div className="contact-panel">
          <ul className="contact-list">
            <li>
              <span className="contact-cards__icon contact-cards__icon--accent"><PinIcon width={28} height={28} /></span>
              <div className="contact-list__text">
                <span className="contact-cards__label">Адрес</span>
                <a className="contact-cards__value" href="#map">{SITE.address}</a>
              </div>
              <div className="contact-list__action"><a className="button button--secondary" href="#map">Показать на карте</a></div>
            </li>
            <li>
              <span className="contact-cards__icon contact-cards__icon--accent"><PhoneIcon width={28} height={28} /></span>
              <div className="contact-list__text">
                <span className="contact-cards__label">Номер телефона</span>
                <a className="contact-cards__value" href={SITE.phoneHref}>{SITE.phone}</a>
              </div>
              <div className="contact-list__action"><a className="button" href={SITE.phoneHref}>Позвонить</a></div>
            </li>
            <li>
              <span className="contact-cards__icon"><ClockIcon width={28} height={28} /></span>
              <div className="contact-list__text">
                <span className="contact-cards__label">Время работы</span>
                <span className="contact-cards__value">{SITE.hours}</span>
              </div>
            </li>
            <li>
              <span className="contact-cards__icon"><MailIcon width={28} height={28} /></span>
              <div className="contact-list__text">
                <span className="contact-cards__label">Почта</span>
                <a className="contact-cards__value" href={`mailto:${SITE.email}`}>{SITE.email}</a>
              </div>
              <div className="contact-list__action"><a className="button button--secondary" href={`mailto:${SITE.email}`}>Написать</a></div>
            </li>
            <li className="contact-list__socials">
              <span className="contact-cards__label">Мы в соцсетях</span>
              <ul className="contact-socials">
                {SITE.socials.map((social) => {
                  const Icon = SOCIAL_ICONS[social.id];
                  return (
                    <li key={social.id}>
                      <a className="contact-socials__link" href={social.href} target="_blank" rel="noopener noreferrer">
                        <Icon width={26} height={26} />
                        <span>{social.label}</span>
                      </a>
                    </li>
                  );
                })}
              </ul>
            </li>
          </ul>
        </div>
      </section>

      <section className="section" id="directions" aria-labelledby="directions-title">
        <h2 id="directions-title">Как добраться</h2>
        <ul className="directions">
          {SITE.directions.map((item) => {
            const Icon = DIRECTION_ICONS[item.id];
            return (
              <li key={item.id}>
                <span className="contact-cards__icon"><Icon width={28} height={28} /></span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="section" id="map" aria-labelledby="map-title">
        <h2 id="map-title">Как нас найти</h2>
        <p>{SITE.address}. Откройте маршрут в Яндекс Картах, чтобы добраться пешком, на машине или на транспорте.</p>
        <YandexMap />
      </section>

      <section className="section" id="feedback">
        <h2>Написать нам</h2>
        <p>
          Быстрее всего ответим в чате — кнопка в правом нижнем углу. Чтобы сделать заказ, откройте каталог или
          нажмите «Заказать» на карточке товара. Для заявки от клуба или музея напишите на почту: пришлём коммерческое предложение. Ответы на частые вопросы собраны на главной странице.
        </p>
        <div className="cta-box__actions">
          <Link className="button" to="/catalog">Перейти в каталог</Link>
          <AnchorLink className="button button--secondary" anchor="faq">Вопросы и ответы</AnchorLink>
        </div>
      </section>
    </>
  );
}
