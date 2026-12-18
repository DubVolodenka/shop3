import { Link } from '../router';
import Breadcrumbs from '../components/Breadcrumbs';
import { AnchorLink } from '../components/Links';
import { CATEGORIES, products } from '../data/products';
import { SITE } from '../data/site';
import { usePageTitle } from '../hooks/usePageTitle';
import { withCount } from '../utils/format';

// Тексты раздела «О нас». Они общие: замените на свои факты (годы, имена, музеи-партнёры), когда они будут.
const AUDIENCE = [
  { title: 'Реконструкторам', text: 'Одеваем в эпоху 1805–1815 годов от пуговицы до полного комплекта: под ваш полк, роль и бюджет.' },
  { title: 'Музеям и экспозициям', text: 'Делаем копии для показа и работы с посетителями, сверяемся с образцами и указываем источники.' },
  { title: 'Коллекционерам', text: 'Предлагаем вещи с документированной основой: понятно, что это за образец и что в нём допущено.' },
];

const CATEGORY_TEXT = {
  uniform: 'Мундиры, пуговицы, галстуки',
  arms: 'Макеты ружей, клинки, лядунки',
  kit: 'Палатки, фляги, котелки',
  services: 'Консультации, школа, выезд',
};

const PROCESS = [
  { title: 'Находим источник', text: 'Берём сохранившийся образец, рисунок или описание и фиксируем, на что опираемся.' },
  { title: 'Снимаем выкройку', text: 'Переносим размеры и крой с образца, подгоняем под современные мерки без потери силуэта.' },
  { title: 'Подбираем материал', text: 'Ищем ткань, кожу или металл по составу, плотности и способу обработки.' },
  { title: 'Делаем вручную', text: 'Шьём, куём и собираем вещь в мастерской, швы и крепления делаем так, как делали раньше.' },
  { title: 'Проверяем и описываем', text: 'Сверяем с образцом, измеряем и взвешиваем, затем пишем честное описание для карточки.' },
];

const MATERIALS = [
  { title: 'Сукно и шерсть', text: 'Плотные натуральные ткани для мундиров, галстуков и шинелей.' },
  { title: 'Лён и хлопок', text: 'Подкладка, рубахи и мешки: ткани, которые дышат и стираются вручную.' },
  { title: 'Латунь и железо', text: 'Пуговицы, пряжки и клинки: литьё и ковка вместо штамповки.' },
  { title: 'Кожа', text: 'Ремни, лядунки и обувь: дублёная кожа и вощёная нить.' },
];

const LEVELS = [
  { title: 'По образцу', text: 'Размеры и детали сняты с сохранившейся вещи. Источник указан в карточке.' },
  { title: 'По описанию', text: 'Опираемся на рисунки и письменные источники. Отдельные детали могут быть восстановлены.' },
  { title: 'С допущением', text: 'Часть решений принята по аналогии. Мы прямо пишем, какая именно, и объясняем почему.' },
];

export default function About() {
  usePageTitle('О нас', `${SITE.name} — мастерская и магазин снаряжения для реконструкторов, музеев и коллекционеров.`);

  return (
    <>
      <Breadcrumbs items={[{ label: 'О нас' }]} />

      <section className="hero">
        <h1>О нас</h1>
        <p className="page-lead">
          «{SITE.name}» — мастерская и магазин для тех, кто воссоздаёт эпоху 1805–1815 годов. Мы делаем вещи, которые
          не стыдно показать рядом с музейным экспонатом, и объясняем, откуда взят каждый размер и материал.
        </p>
      </section>

      <section className="section" id="who">
        <h2>Кто мы</h2>
        <p>
          Мы работаем с реконструкторами, музейными сотрудниками и коллекционерами. Выкройки и размеры снимаем с
          сохранившихся образцов, ткани подбираем по составу и плотности, а детали куём и шьём вручную.
        </p>
        <p>
          Если источник надёжен, мы указываем его в карточке. Если в реконструкции есть допущение, пишем об этом прямо:
          так проще выбрать вещь под ваш уровень и задачу, будь то фестиваль или экспозиция.
        </p>
      </section>

      <section className="section" id="audience" aria-labelledby="audience-title">
        <h2 id="audience-title">Для кого мы работаем</h2>
        <div className="advantages">
          {AUDIENCE.map((item) => (
            <div className="advantages__item" key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section" id="numbers" aria-labelledby="numbers-title">
        <h2 id="numbers-title">«{SITE.name}» в цифрах</h2>
        <ul className="stats">
          <li className="stats__item">
            <span className="stats__value">{products.length}</span>
            <span className="stats__label">позиций в каталоге</span>
          </li>
          <li className="stats__item">
            <span className="stats__value">2 дня</span>
            <span className="stats__label">на отправку вещей из наличия</span>
          </li>
          <li className="stats__item">
            <span className="stats__value">1–2 дня</span>
            <span className="stats__label">доставка по Москве</span>
          </li>
          <li className="stats__item">
            <span className="stats__value">6–8 недель</span>
            <span className="stats__label">на пошив мундира по мерке</span>
          </li>
        </ul>
      </section>

      <section className="section" id="what" aria-labelledby="what-title">
        <h2 id="what-title">Чем мы занимаемся</h2>
        <ul className="categories">
          {CATEGORIES.map((category) => {
            const count = products.filter((product) => product.category === category.id).length;
            return (
              <li key={category.id}>
                <Link className="category-tile" to="/catalog" state={{ category: category.id }}>
                  <span className="category-tile__title">{category.label}</span>
                  <span className="category-tile__text">{CATEGORY_TEXT[category.id]}</span>
                  <span className="category-tile__count">{withCount(count, ['позиция', 'позиции', 'позиций'])}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="section" id="process" aria-labelledby="process-title">
        <h2 id="process-title">Как рождается вещь</h2>
        <ol className="steps">
          {PROCESS.map((step) => (
            <li className="steps__item" key={step.title}>
              <h3 className="steps__title">{step.title}</h3>
              <p className="steps__text">{step.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="section" id="materials" aria-labelledby="materials-title">
        <h2 id="materials-title">Материалы и техники</h2>
        <div className="advantages">
          {MATERIALS.map((item) => (
            <div className="advantages__item" key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section" id="levels" aria-labelledby="levels-title">
        <h2 id="levels-title">Как мы отмечаем аутентичность</h2>
        <p>В карточках товаров мы разделяем вещи по тому, насколько надёжен их источник.</p>
        <div className="advantages">
          {LEVELS.map((item) => (
            <div className="advantages__item" key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section" id="principles">
        <h2>Наши принципы</h2>

        <div className="advantages">
          <div className="advantages__item">
            <h3>Аутентичность</h3>
            <p>К вещи прилагаем образец и источник, а при сомнениях честно отмечаем допущение.</p>
          </div>
          <div className="advantages__item">
            <h3>Честные описания</h3>
            <p>Пишем материал, размеры и вес, а отзывы покупателей показываем как есть.</p>
          </div>
          <div className="advantages__item">
            <h3>Помощь с выбором</h3>
            <p>Подскажем, что нужно под ваш полк, эпоху и бюджет, в чате или по телефону.</p>
          </div>
        </div>
      </section>

      <section className="section" id="how" aria-labelledby="how-title">
        <h2 id="how-title">Как мы работаем</h2>
        <ol className="steps">
          <li className="steps__item">
            <h3 className="steps__title">Вы выбираете</h3>
            <p className="steps__text">Добавьте товары в корзину или нажмите «Заказать» на карточке.</p>
          </li>
          <li className="steps__item">
            <h3 className="steps__title">Мы подтверждаем</h3>
            <p className="steps__text">Администратор позвонит, уточнит детали заказа и способ получения.</p>
          </li>
          <li className="steps__item">
            <h3 className="steps__title">Отправляем заказ</h3>
            <p className="steps__text">Вещи из наличия отправляем в течение двух дней, пошив и выезды назначаем на удобную дату.</p>
          </li>
          <li className="steps__item">
            <h3 className="steps__title">Остаёмся на связи</h3>
            <p className="steps__text">Подскажем, как ухаживать за вещью, и поможем, если что-то пойдёт не так.</p>
          </li>
        </ol>
      </section>

      <section className="section" id="visit" aria-labelledby="visit-title">
        <h2 id="visit-title">Приходите в мастерскую</h2>
        <p>
          {SITE.address}. Работаем {SITE.hours}: можно примерить вещи, посмотреть образцы и обсудить заказ вживую.
        </p>
        <div className="cta-box__actions">
          <Link className="button" to="/contacts">Контакты</Link>
          <AnchorLink className="button button--secondary" to="/contacts" anchor="directions">Как добраться</AnchorLink>
        </div>
      </section>

      <aside className="aside-info">
        <h2>Остались вопросы?</h2>
        <p>Ответы на самые частые вопросы собраны на главной странице. Если не нашли свой — напишите нам.</p>
        <div className="cta-box__actions">
          <AnchorLink className="button" anchor="faq">Вопросы и ответы</AnchorLink>
          <Link className="button button--secondary" to="/contacts">Контакты</Link>
        </div>
      </aside>
    </>
  );
}
