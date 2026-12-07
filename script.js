const TEXT = {
  az: {
    kicker: 'Onlayn toy dəvətnamələri',
    title: 'Qonaqlarınızın açmaq istəyəcəyi dəvətnamə',
    lead: 'Telefonda açılan, musiqili, hər qonağa şəxsi dəvətnamə-sayt. Hər biri cütlüyün öz üslubunda ayrıca hazırlanır.',
    seeWork: 'İşlərə baxın',
    write: 'WhatsApp-da yazın',
    workTitle: 'Hazırladığımız dəvətnamələr',
    workSub: 'Hamısı canlıdır: açın, qonağınız necə görəcəksə, siz də elə görün.',
    open: 'Dəvətnaməni aç',
    inTitle: 'Hər dəvətnamədə',
    howTitle: 'Necə işləyir',
    contactTitle: 'Öz dəvətnamənizi istəyirsiniz?',
    contactSub: 'Tarixi, məkanı və sevdiyiniz üslubu yazın, qalanını biz edək.',
    waText: 'Salam! Toy dəvətnaməsi sifariş etmək istəyirəm.',
    tags: { video: 'Video açılış', music: 'Musiqi', curtain: 'Pərdə açılışı', doves: 'Göyərçinlər', rsvp: 'İştirak təsdiqi', photos: 'Foto və video' },
    features: [
      ['Şəxsi link', 'Hər qonaq öz adı ilə qarşılanır.'],
      ['Geri sayım', 'Toya qədər gün, saat, dəqiqə.'],
      ['Təqvim', 'Toy günü təqvimdə qeyd olunur.'],
      ['Xəritə', 'Məkan və bir toxunuşla yol.'],
      ['Proqram', 'Gecənin axışı saat-saat.'],
      ['Musiqi', 'Sizin mahnınız fonda səslənir.'],
      ['İştirak təsdiqi', 'Qonaqlar gəlib-gəlməyəcəyini bildirir.'],
      ['Bir neçə dil', 'Azərbaycan, rus, türk dilində.'],
    ],
    steps: [
      ['Yazırsınız', 'Tarix, məkan, proqram və bəyəndiyiniz rənglər, şəkillər.'],
      ['Hazırlayırıq', 'Dizayn sizin üçün hazırlanır, hər detalı birlikdə düzəldirik.'],
      ['Göndərirsiniz', 'Hər qonağa öz adı ilə link: WhatsApp, Telegram, Instagram.'],
    ],
  },
  ru: {
    kicker: 'Онлайн свадебные приглашения',
    title: 'Приглашение, которое хочется открыть',
    lead: 'Приглашение-сайт с музыкой, которое открывается в телефоне, с личной ссылкой для каждого гостя. Каждое создаётся отдельно, в стиле пары.',
    seeWork: 'Смотреть работы',
    write: 'Написать в WhatsApp',
    workTitle: 'Наши приглашения',
    workSub: 'Все они настоящие: откройте и посмотрите так, как увидит гость.',
    open: 'Открыть приглашение',
    inTitle: 'В каждом приглашении',
    howTitle: 'Как это работает',
    contactTitle: 'Хотите своё приглашение?',
    contactSub: 'Напишите дату, место и стиль, который вам нравится, остальное сделаем мы.',
    waText: 'Здравствуйте! Хочу заказать свадебное приглашение.',
    tags: { video: 'Видео-открытие', music: 'Музыка', curtain: 'Занавес', doves: 'Голуби', rsvp: 'Подтверждение', photos: 'Фото и видео' },
    features: [
      ['Личная ссылка', 'Каждого гостя встречает его имя.'],
      ['Обратный отсчёт', 'Дни, часы и минуты до свадьбы.'],
      ['Календарь', 'День свадьбы отмечен в календаре.'],
      ['Карта', 'Место и маршрут в одно касание.'],
      ['Программа', 'Весь вечер по часам.'],
      ['Музыка', 'Ваша песня звучит фоном.'],
      ['Подтверждение', 'Гости отвечают, придут ли они.'],
      ['Несколько языков', 'Азербайджанский, русский, турецкий.'],
    ],
    steps: [
      ['Вы пишете', 'Дата, место, программа и цвета или фото, которые вам нравятся.'],
      ['Мы создаём', 'Дизайн создаётся для вас, каждую деталь доводим вместе.'],
      ['Вы отправляете', 'Каждому гостю ссылка с его именем: WhatsApp, Telegram, Instagram.'],
    ],
  },
};

const $ = (s) => document.querySelector(s);

function render(lang) {
  const T = TEXT[lang];
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-t]').forEach((el) => { el.textContent = T[el.dataset.t]; });
  document.querySelectorAll('[data-lang]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.lang === lang));

  // ponytail: innerHTML is fine here, every string is ours (CONFIG + TEXT), nothing from the URL or users
  $('#grid').innerHTML = CONFIG.invites.map((v) => `
    <li class="card">
      <a href="${v.url}" target="_blank" rel="noopener">
        <img src="/assets/${v.img}.webp" alt="${v.names}" width="960" height="504" loading="lazy">
        <div class="card-body">
          <h3>${v.names}</h3>
          <p>${v[lang]}</p>
          <ul class="tags"><li>${v.langs}</li>${v.tags.map((t) => `<li>${T.tags[t]}</li>`).join('')}</ul>
          <span class="more">${T.open} <span aria-hidden="true">→</span></span>
        </div>
      </a>
    </li>`).join('');
  $('#features').innerHTML = T.features.map(([h, p]) => `<li><h3>${h}</h3><p>${p}</p></li>`).join('');
  $('#steps').innerHTML = T.steps.map(([h, p]) => `<li><h3>${h}</h3><p>${p}</p></li>`).join('');

  const wa = CONFIG.whatsapp.replace(/\D/g, '');
  document.querySelectorAll('[data-wa]').forEach((a) => {
    a.hidden = !wa;
    a.href = `https://wa.me/${wa}?text=${encodeURIComponent(T.waText)}`;
  });
  $('[data-wa-block]').hidden = !wa;
}

const saved = new URLSearchParams(location.search).get('lang') || localStorage.getItem('lang')
  || (navigator.language.startsWith('ru') ? 'ru' : 'az');
render(TEXT[saved] ? saved : 'az');
document.querySelectorAll('[data-lang]').forEach((b) => b.addEventListener('click', () => {
  localStorage.setItem('lang', b.dataset.lang);
  render(b.dataset.lang);
}));
$('#year').textContent = new Date().getFullYear();
