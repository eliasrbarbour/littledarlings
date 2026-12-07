/* Sample catalogue for the design preview. Names, prices and stock are examples only. */
var LD = window.LD = window.LD || {};
LD.RATE = 89500; // LBP per USD, updated by the shop
LD.FREE_OVER = 60;
LD.WHATSAPP = '96171543368';
LD.AREAS = [
  { id: 'beirut', en: 'Beirut', ar: 'بيروت', fee: 3, days: { en: '1 to 2 days', ar: 'يوم إلى يومين' } },
  { id: 'mount', en: 'Mount Lebanon', ar: 'جبل لبنان', fee: 4, days: { en: '1 to 3 days', ar: 'يوم إلى 3 أيام' } },
  { id: 'north', en: 'North', ar: 'الشمال', fee: 5, days: { en: '2 to 4 days', ar: 'يومان إلى 4 أيام' } },
  { id: 'south', en: 'South', ar: 'الجنوب', fee: 5, days: { en: '2 to 4 days', ar: 'يومان إلى 4 أيام' } },
  { id: 'bekaa', en: 'Bekaa', ar: 'البقاع', fee: 5, days: { en: '2 to 4 days', ar: 'يومان إلى 4 أيام' } }
];
LD.CATS = [
  { id: 'girls', en: 'Girls', ar: 'بنات', kid: 'magenta', tint: '#FCE3F1', color: '#E11695' },
  { id: 'boys', en: 'Boys', ar: 'صبيان', kid: 'blue', tint: '#E2EEFA', color: '#3A83CB' },
  { id: 'baby', en: 'Baby', ar: 'مواليد', kid: 'purple', tint: '#EFE5F5', color: '#9B56B1' },
  { id: 'outerwear', en: 'Coats & jackets', ar: 'جاكيتات ومعاطف', kid: 'green', tint: '#E9F6DF', color: '#5BAA2A' },
  { id: 'shoes', en: 'Shoes', ar: 'أحذية', kid: 'orange', tint: '#FEEADB', color: '#F68125' },
  { id: 'orderin', en: 'Order in', ar: 'بالطلب', kid: 'red', tint: '#FDE2E4', color: '#EE2333' }
];
const P = (f) => 'assets/img/products/' + f + '.webp';
const S = (o) => o; // stock map: size -> qty
LD.PRODUCTS = [
  { id: 'reindeer', cat: 'girls', ages: '2-6', price: 26, was: 0, isNew: true, christmas: true,
    name: { en: 'Rudy reindeer fluffy jumper', ar: 'كنزة الرنّة الناعمة' },
    desc: { en: 'A super-soft fluffy jumper with a little reindeer face. Made for cosy December mornings and family photos.', ar: 'كنزة ناعمة جداً عليها وجه رنّة صغير. مثالية لصباحات كانون الأول الدافئة وصور العائلة.' },
    colours: [ { id: 'berry', en: 'Berry', ar: 'توتي', hex: '#C81E5B', imgs: [P('reindeer-sweater')], stock: S({ '2Y': 3, '3Y': 5, '4Y': 2, '5Y': 0, '6Y': 4 }) } ] },
  { id: 'garden', cat: 'girls', ages: '1-5', price: 32, was: 0, isNew: true,
    name: { en: 'Garden party dress', ar: 'فستان حفلة الحديقة' },
    desc: { en: 'A twirly cotton dress with a full skirt and a floral print in three colourways. Lined, with a button back.', ar: 'فستان قطني واسع للدوران بنقشة ورود بثلاثة ألوان. مبطّن مع أزرار من الخلف.' },
    colours: [
      { id: 'poppy', en: 'Poppy red', ar: 'أحمر', hex: '#D9483B', imgs: [P('garden-dress-red')], stock: S({ '1Y': 2, '2Y': 4, '3Y': 1, '4Y': 3, '5Y': 2 }) },
      { id: 'cornflower', en: 'Cornflower', ar: 'أزرق', hex: '#4C6FC4', imgs: [P('garden-dress-blue')], stock: S({ '1Y': 0, '2Y': 2, '3Y': 3, '4Y': 0, '5Y': 1 }) },
      { id: 'meadow', en: 'Meadow green', ar: 'أخضر', hex: '#2F6B45', imgs: [P('garden-dress-green')], stock: S({ '1Y': 3, '2Y': 3, '3Y': 2, '4Y': 2, '5Y': 0 }) } ] },
  { id: 'starry', cat: 'girls', ages: '1-4', price: 29, was: 0, isNew: true,
    name: { en: 'Starry night dress', ar: 'فستان ليلة النجوم' },
    desc: { en: 'Navy jersey dress scattered with cream stars, with frilled shoulders. Soft enough for all-day play.', ar: 'فستان كحلي بنجوم كريمية وكشكش على الكتفين. ناعم ومريح لكل اليوم.' },
    colours: [ { id: 'navy', en: 'Navy', ar: 'كحلي', hex: '#26386B', imgs: [P('starry-dress-1'), P('starry-dress-2')], stock: S({ '1Y': 2, '2Y': 4, '3Y': 3, '4Y': 1 }) } ] },
  { id: 'eyelet', cat: 'girls', ages: '6m-3', price: 36, was: 0, isNew: false,
    name: { en: 'Eyelet & tulle occasion dress', ar: 'فستان مناسبات بالتول' },
    desc: { en: 'For christenings, weddings and every special day. Broderie bodice and a soft tulle skirt.', ar: 'للمعموديات والأعراس وكل يوم مميّز. صدر مطرّز وتنورة تول ناعمة.' },
    colours: [
      { id: 'ivory', en: 'Ivory', ar: 'عاجي', hex: '#F1EBDD', imgs: [P('eyelet-dress-ivory')], stock: S({ '6M': 1, '12M': 2, '18M': 2, '2Y': 1, '3Y': 0 }) },
      { id: 'champagne', en: 'Champagne', ar: 'شمبانيا', hex: '#E6D3BE', imgs: [P('eyelet-dress-champagne')], stock: S({ '6M': 0, '12M': 1, '18M': 3, '2Y': 2, '3Y': 1 }) } ] },
  { id: 'breton', cat: 'girls', ages: '2-6', price: 24, was: 30, isNew: false,
    name: { en: 'Breton stripe dress', ar: 'فستان مقلّم' },
    desc: { en: 'The classic navy and cream stripe in a soft long-sleeve jersey dress.', ar: 'الخطوط الكحلية والكريمية الكلاسيكية بفستان جيرسيه بأكمام طويلة.' },
    colours: [ { id: 'stripe', en: 'Navy stripe', ar: 'مقلّم كحلي', hex: '#2A2E45', imgs: [P('breton-dress')], stock: S({ '2Y': 2, '3Y': 2, '4Y': 3, '5Y': 1, '6Y': 2 }) } ] },
  { id: 'velvet', cat: 'girls', ages: '1-4', price: null, orderIn: true, leadTime: { en: '2 to 3 weeks', ar: '2 إلى 3 أسابيع' },
    name: { en: 'Velvet bloom party dress', ar: 'فستان مخملي بالورود' },
    desc: { en: 'A flocked velvet party dress with a tulle underskirt, imported on request.', ar: 'فستان حفلات مخملي مع تنورة تول داخلية، نطلبه لكِ من الخارج.' },
    colours: [ { id: 'blush', en: 'Blush', ar: 'زهري فاتح', hex: '#E8C4C4', imgs: [P('velvet-dress')], stock: S({ '1Y': 9, '2Y': 9, '3Y': 9, '4Y': 9 }) } ] },
  { id: 'chambray', cat: 'girls', ages: '6m-2', price: 22, was: 0, isNew: false,
    name: { en: 'Chambray pinafore dress', ar: 'فستان جينز ناعم' },
    desc: { en: 'Soft washed chambray with a gathered neckline and a tiny embroidered heart.', ar: 'قماش جينز ناعم مع ياقة مكشكشة وقلب صغير مطرّز.' },
    colours: [ { id: 'denim', en: 'Denim', ar: 'جينز', hex: '#5A7393', imgs: [P('chambray-dress')], stock: S({ '6M': 2, '12M': 3, '18M': 1, '2Y': 2 }) } ] },
  { id: 'dotromper', cat: 'baby', ages: '3m-18m', price: 18, was: 0, isNew: true,
    name: { en: 'Polka dot romper', ar: 'رومبر منقّط' },
    desc: { en: 'A bright little romper with frill sleeves and easy snaps for nappy changes.', ar: 'رومبر ملوّن بأكمام مكشكشة وكبسات سهلة لتغيير الحفاض.' },
    colours: [ { id: 'fuchsia', en: 'Fuchsia', ar: 'فوشيا', hex: '#D81E6C', imgs: [P('dot-romper')], stock: S({ '3M': 2, '6M': 3, '12M': 2, '18M': 1 }) } ] },
  { id: 'bodysuit', cat: 'baby', ages: '0-24m', price: 12, was: 0, isNew: false,
    name: { en: 'Everyday long-sleeve bodysuit', ar: 'بادي يومي بأكمام طويلة' },
    desc: { en: 'Soft cotton bodysuit in three prints. Envelope neck and snaps at the bottom.', ar: 'بادي قطني ناعم بثلاث نقشات. ياقة سهلة اللبس وكبسات من الأسفل.' },
    colours: [
      { id: 'cream', en: 'Cream', ar: 'كريمي', hex: '#EFE6D6', imgs: [P('bodysuit-cream')], stock: S({ '0M': 4, '3M': 5, '6M': 3, '12M': 2, '24M': 2 }) },
      { id: 'dots', en: 'Pink dots', ar: 'نقاط زهرية', hex: '#E0457B', imgs: [P('bodysuit-dots')], stock: S({ '0M': 2, '3M': 0, '6M': 3, '12M': 1, '24M': 0 }) },
      { id: 'stars', en: 'Little stars', ar: 'نجوم صغيرة', hex: '#D9D5CC', imgs: [P('bodysuit-stars')], stock: S({ '0M': 3, '3M': 2, '6M': 2, '12M': 0, '24M': 1 }) } ] },
  { id: 'wrap', cat: 'baby', ages: '0-12m', price: 14, was: 0, isNew: false,
    name: { en: 'Citrus wrap bodysuit', ar: 'بادي ملفوف بنقشة الحمضيات' },
    desc: { en: 'Short-sleeve wrap bodysuit, kind to newborn skin, with a happy citrus print.', ar: 'بادي بأكمام قصيرة يلف بسهولة، لطيف على بشرة المولود، بنقشة حمضيات.' },
    colours: [ { id: 'orange', en: 'Orange', ar: 'برتقالي', hex: '#E5562B', imgs: [P('wrap-bodysuit')], stock: S({ '0M': 3, '3M': 2, '6M': 2, '12M': 1 }) } ] },
  { id: 'sleepsuit', cat: 'baby', ages: '0-18m', price: 19, was: 0, isNew: false,
    name: { en: 'Cosy fleece sleepsuit', ar: 'بيجاما فليس دافئة' },
    desc: { en: 'Warm fleece sleepsuit with a full zip, for winter nights.', ar: 'بيجاما فليس دافئة بسحّاب كامل، لليالي الشتاء.' },
    colours: [
      { id: 'aqua', en: 'Aqua', ar: 'فيروزي', hex: '#3FC7D1', imgs: [P('sleepsuit-aqua')], stock: S({ '3M': 2, '6M': 2, '12M': 3, '18M': 1 }) },
      { id: 'stripe', en: 'Navy stripe', ar: 'مقلّم كحلي', hex: '#222842', imgs: [P('sleepsuit-stripe')], stock: S({ '3M': 1, '6M': 0, '12M': 2, '18M': 2 }) } ] },
  { id: 'coat', cat: 'outerwear', ages: '2-6', price: null, orderIn: true, leadTime: { en: '2 to 3 weeks', ar: '2 إلى 3 أسابيع' },
    name: { en: 'Little wool-feel coat', ar: 'معطف صوفي صغير' },
    desc: { en: 'A tailored winter coat in two cosy finishes, imported on request.', ar: 'معطف شتوي أنيق بخيارين دافئين، نطلبه لكِ من الخارج.' },
    colours: [
      { id: 'camel', en: 'Camel', ar: 'جملي', hex: '#A27A5C', imgs: [P('coat-camel')], stock: S({ '2Y': 9, '3Y': 9, '4Y': 9, '6Y': 9 }) },
      { id: 'teddy', en: 'Grey teddy', ar: 'رمادي فرو', hex: '#7D7A73', imgs: [P('coat-teddy')], stock: S({ '2Y': 9, '3Y': 9, '4Y': 9, '6Y': 9 }) } ] },
  { id: 'puffer', cat: 'outerwear', ages: '2-8', price: 34, was: 42, isNew: false,
    name: { en: 'Navy puffer jacket', ar: 'جاكيت منفوخ كحلي' },
    desc: { en: 'Lightweight warm puffer with a red-lined hood. Packs into a school bag.', ar: 'جاكيت منفوخ خفيف ودافئ مع قبعة مبطّنة بالأحمر. يدخل بسهولة في حقيبة المدرسة.' },
    colours: [ { id: 'navy', en: 'Navy', ar: 'كحلي', hex: '#1F2A44', imgs: [P('puffer-navy')], stock: S({ '2Y': 1, '4Y': 3, '6Y': 2, '8Y': 2 }) } ] },
  { id: 'vest', cat: 'outerwear', ages: '3-8', price: 25, was: 0, isNew: true,
    name: { en: 'Quilted puffer gilet', ar: 'سترة منفوخة بلا أكمام' },
    desc: { en: 'A hooded quilted gilet for layering over jumpers.', ar: 'سترة منفوخة بقبعة، تُلبس فوق الكنزات.' },
    colours: [ { id: 'berry', en: 'Berry', ar: 'توتي', hex: '#9C1F6E', imgs: [P('puffer-vest')], stock: S({ '3Y': 2, '4Y': 2, '6Y': 3, '8Y': 1 }) } ] },
  { id: 'rain', cat: 'outerwear', ages: '1-4', price: 27, was: 0, isNew: false,
    name: { en: 'Rain-ready hooded jacket', ar: 'جاكيت مطر بقبعة' },
    desc: { en: 'Showerproof jacket in a soft peach with tiny navy dots.', ar: 'جاكيت مقاوم للمطر بلون خوخي ونقاط كحلية صغيرة.' },
    colours: [ { id: 'peach', en: 'Peach', ar: 'خوخي', hex: '#F2B4A0', imgs: [P('rain-jacket')], stock: S({ '1Y': 2, '2Y': 3, '3Y': 2, '4Y': 1 }) } ] },
  { id: 'peplum', cat: 'outerwear', ages: '1-5', price: 30, was: 0, isNew: true, christmas: true,
    name: { en: 'Festive peplum jacket', ar: 'جاكيت الأعياد' },
    desc: { en: 'A smart red jacket with a frilled peplum, perfect over a party dress.', ar: 'جاكيت أحمر أنيق بكشكش، مثالي فوق فستان الحفلة.' },
    colours: [ { id: 'red', en: 'Red', ar: 'أحمر', hex: '#D3172C', imgs: [P('peplum-jacket')], stock: S({ '1Y': 1, '2Y': 2, '3Y': 2, '4Y': 1, '5Y': 1 }) } ] },
  { id: 'bonjour', cat: 'boys', ages: '2-6', price: 21, was: 0, isNew: true,
    name: { en: 'Bonjour stripe sweatshirt', ar: 'سويتشيرت بونجور' },
    desc: { en: 'Soft sweatshirt with sky-blue sleeves and a sunny stripe.', ar: 'سويتشيرت ناعم بأكمام زرقاء وخط مشمس.' },
    colours: [ { id: 'sky', en: 'Sky', ar: 'سماوي', hex: '#A8C6E8', imgs: [P('bonjour-sweatshirt')], stock: S({ '2Y': 2, '3Y': 3, '4Y': 2, '6Y': 1 }) } ] },
  { id: 'fleece', cat: 'boys', ages: '1-6', price: 23, was: 0, isNew: false,
    name: { en: 'Cloud fleece zip-up', ar: 'جاكيت فليس بسحّاب' },
    desc: { en: 'A cloud-soft fleece zip-up for cool mornings.', ar: 'جاكيت فليس ناعم كالغيمة للصباحات الباردة.' },
    colours: [ { id: 'cloud', en: 'Cloud grey', ar: 'رمادي فاتح', hex: '#D8D8D6', imgs: [P('fleece-zip')], stock: S({ '1Y': 2, '2Y': 2, '4Y': 3, '6Y': 2 }) } ] },
  { id: 'ruffle', cat: 'girls', ages: '2-6', price: 17, was: 0, isNew: false,
    name: { en: 'Ruffle shoulder top', ar: 'بلوزة بكشكش على الكتف' },
    desc: { en: 'An easy everyday top with sweet ruffled shoulders.', ar: 'بلوزة يومية سهلة مع كشكش لطيف على الكتفين.' },
    colours: [ { id: 'rose', en: 'Dusty rose', ar: 'وردي غامق', hex: '#B34C72', imgs: [P('ruffle-top')], stock: S({ '2Y': 2, '3Y': 2, '4Y': 0, '6Y': 3 }) } ] },
  { id: 'flats', cat: 'shoes', ages: '1-5', price: 28, was: 0, isNew: true, christmas: true,
    name: { en: 'Bow ballet flats', ar: 'حذاء باليرينا بفيونكة' },
    desc: { en: 'Party-ready ballet flats with a bow and a soft strap.', ar: 'حذاء باليرينا للحفلات بفيونكة ورباط ناعم.' },
    colours: [
      { id: 'silver', en: 'Silver', ar: 'فضي', hex: '#C9CDD6', imgs: [P('flats-silver')], stock: S({ '22': 1, '23': 2, '24': 2, '25': 0, '26': 1 }) },
      { id: 'white', en: 'White', ar: 'أبيض', hex: '#F3F1EC', imgs: [P('flats-white')], stock: S({ '22': 2, '23': 0, '24': 1, '25': 2, '26': 2 }) } ] },
  { id: 'sandals', cat: 'shoes', ages: '1-3', price: 24, was: 0, isNew: false,
    name: { en: 'Flower pom sandals', ar: 'صندل بوردة' },
    desc: { en: 'Leather-look sandals with a big tulle flower.', ar: 'صندل بمظهر جلدي مع وردة تول كبيرة.' },
    colours: [ { id: 'pink', en: 'Pink', ar: 'زهري', hex: '#E7A1A5', imgs: [P('flower-sandals')], stock: S({ '20': 1, '21': 2, '22': 2, '23': 1 }) } ] },
  { id: 'slippers', cat: 'shoes', ages: '1-4', price: 15, was: 0, isNew: false,
    name: { en: 'Cosy home slippers', ar: 'شبشب البيت الدافئ' },
    desc: { en: 'Soft-soled slippers with an easy strap and embroidered flowers.', ar: 'شبشب بنعل طري ورباط سهل وورود مطرّزة.' },
    colours: [ { id: 'navy', en: 'Navy', ar: 'كحلي', hex: '#1E2440', imgs: [P('slippers-navy')], stock: S({ '20': 2, '21': 2, '22': 3, '23': 1, '24': 0 }) } ] }
];
LD.byId = (id) => LD.PRODUCTS.find((p) => p.id === id);

// Product type: the second level under each menu category (used by the shop's type chips).
LD.TYPES = [
  { id: 'dresses', en: 'Dresses', ar: 'فساتين' },
  { id: 'tops', en: 'Tops & sweaters', ar: 'بلوزات وكنزات' },
  { id: 'bodysuits', en: 'Rompers & bodysuits', ar: 'أفرولات وبوديات' },
  { id: 'sleepwear', en: 'Sleepwear', ar: 'ملابس نوم' },
  { id: 'coats', en: 'Coats', ar: 'معاطف' },
  { id: 'puffers', en: 'Puffers & vests', ar: 'جاكيتات منفوخة' },
  { id: 'rainwear', en: 'Raincoats', ar: 'معاطف مطر' },
  { id: 'flats', en: 'Ballet flats', ar: 'باليرينا' },
  { id: 'sandals', en: 'Sandals', ar: 'صنادل' },
  { id: 'slippers', en: 'Slippers', ar: 'شباشب' }
];
(function () {
  var type = { reindeer: 'tops', garden: 'dresses', starry: 'dresses', eyelet: 'dresses', breton: 'dresses', velvet: 'dresses', chambray: 'dresses',
    dotromper: 'bodysuits', bodysuit: 'bodysuits', wrap: 'bodysuits', sleepsuit: 'sleepwear', coat: 'coats', peplum: 'coats', puffer: 'puffers', vest: 'puffers',
    rain: 'rainwear', bonjour: 'tops', fleece: 'tops', ruffle: 'tops', flats: 'flats', sandals: 'sandals', slippers: 'slippers' };
  // Unisex pieces also show under Boys (or Girls) as well as their own category.
  var also = { puffer: ['boys', 'girls'], vest: ['boys'], rain: ['boys', 'girls'], sleepsuit: ['boys'], slippers: ['boys', 'girls'], coat: ['girls'], peplum: ['girls'] };
  LD.PRODUCTS.forEach(function (p) { p.type = type[p.id]; p.also = also[p.id] || []; });
})();
LD.inCat = function (p, cat) { return cat === 'all' || (cat === 'orderin' ? !!p.orderIn : p.cat === cat || p.also.indexOf(cat) > -1); };

// Brands (sample names, to be replaced with the brands the shop really carries).
LD.BRANDS = [
  { id: 'sunday-bloom', name: 'Sunday Bloom', font: 'wonk', bg: '#FCE3F1', ink: '#A3155F', tag: { en: 'Party and occasion dresses', ar: 'فساتين للمناسبات' } },
  { id: 'petit-nuage', name: 'Petit Nuage', font: 'italic', bg: '#E4ECF8', ink: '#26386B', tag: { en: 'French-style everyday pieces', ar: 'قطع يومية بطابع فرنسي' } },
  { id: 'moss-pebble', name: 'moss & pebble', font: 'sans', bg: '#E6F0DC', ink: '#2F6B45', tag: { en: 'Soft cotton for babies', ar: 'قطن ناعم للرضّع' } },
  { id: 'puddle', name: 'PUDDLE & CO.', font: 'caps', bg: '#FEE6D3', ink: '#B3471B', tag: { en: 'Coats for every weather', ar: 'جاكيتات لكل طقس' } },
  { id: 'tiny-toes', name: 'Tiny Toes', font: 'round', bg: '#EFE5F5', ink: '#6B3685', tag: { en: 'Shoes from first steps up', ar: 'أحذية من أول خطوة' } },
  { id: 'cedar-kids', name: 'Cedar Kids', font: 'serif', bg: '#FBF0D2', ink: '#7A5A12', tag: { en: 'Made in Lebanon', ar: 'صُنع في لبنان' } },
  { id: 'little-olive', name: 'Little Olive', font: 'serif', bg: '#EEF0E2', ink: '#4F5B2A', tag: { en: 'Linen and knits', ar: 'كتّان وتريكو' } },
  { id: 'bonbon', name: 'bonbon', font: 'round', bg: '#FDE7E4', ink: '#B23A48', tag: { en: 'Bright playwear', ar: 'ملابس لعب ملوّنة' } },
  { id: 'nord-baby', name: 'NORD BABY', font: 'caps', bg: '#E3EEF0', ink: '#24525C', tag: { en: 'Nordic baby basics', ar: 'أساسيات للرضّع' } }
];
(function () {
  var b = { garden: 'sunday-bloom', eyelet: 'sunday-bloom', velvet: 'sunday-bloom', starry: 'petit-nuage', breton: 'petit-nuage', peplum: 'little-olive', bonjour: 'bonbon',
    chambray: 'cedar-kids', reindeer: 'cedar-kids', fleece: 'little-olive', ruffle: 'bonbon', dotromper: 'moss-pebble', bodysuit: 'nord-baby', wrap: 'moss-pebble', sleepsuit: 'nord-baby',
    coat: 'puddle', puffer: 'puddle', vest: 'puddle', rain: 'puddle', flats: 'tiny-toes', sandals: 'tiny-toes', slippers: 'tiny-toes' };
  LD.PRODUCTS.forEach(function (p) { p.brand = b[p.id]; });
})();
LD.brand = function (id) { return LD.BRANDS.find(function (x) { return x.id === id; }); };
LD.wordmark = function (b, size) { return '<span class="wm wm-' + b.font + '" style="color:' + b.ink + (size ? ';font-size:' + size : '') + '">' + b.name + '</span>'; };

// Little line icons for the sub-category tiles (24x24, stroke).
LD.TYPE_ICON = {
  all: '<path d="M12 3l1.8 4.6L18.5 9l-4.7 1.4L12 15l-1.8-4.6L5.5 9l4.7-1.4z"/><path d="M18.5 15.5l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8zM5 16l.6 1.4L7 18l-1.4.6L5 20l-.6-1.4L3 18l1.4-.6z"/>',
  dresses: '<path d="M9.5 3h5l-.8 4.5L19 20H5l5.3-12.5z"/><path d="M9.6 7.5h4.8"/>',
  tops: '<path d="M9 4 4 6.5l1.8 4L8 9.6V20h8V9.6l2.2.9 1.8-4L15 4c-.6 1.4-1.7 2-3 2s-2.4-.6-3-2z"/>',
  bodysuits: '<path d="M9 3.5h6l4 3.5-2.6 2.6L15 8.5V14l-1.6 5.5h-2.8L9 14V8.5L7.6 9.6 5 7z"/><path d="M10.4 16.5h3.2"/>',
  sleepwear: '<path d="M19.5 14.5A8 8 0 0 1 9.5 4.5a8 8 0 1 0 10 10z"/><path d="M17 4v3M15.5 5.5h3"/>',
  coats: '<path d="M8 4 4.5 6.5 4 20h4.5M16 4l3.5 2.5.5 13.5h-4.5M8 4l4 4 4-4M12 8v12M8.5 20h7"/><circle cx="13.6" cy="12" r=".6"/><circle cx="13.6" cy="15.5" r=".6"/>',
  puffers: '<path d="M7 4h10l2 3v13H5V7z"/><path d="M5 10.5h14M5 14.5h14M12 4v16"/>',
  rainwear: '<path d="M3 12a9 9 0 0 1 18 0z"/><path d="M12 12v6.5a2 2 0 0 0 4 0M12 3v0"/>',
  flats: '<path d="M3 16.5c0-2.5 1.8-4.5 4.5-4.5 2.5 0 3.5 1.8 7 1.8 3.2 0 6.5.7 6.5 2.7v1H3z"/><path d="M9.5 13.5c1-.8 2-1 3-.8"/>',
  sandals: '<path d="M3 17.5h18v-1c0-1.6-2.4-2.3-5-2.5L9 12.5c-3.2 0-6 1.5-6 4z"/><path d="M8 12.6 10.5 8M13 13.3l1.5-4"/>',
  slippers: '<path d="M4 17c0-4 2-7 5-7h3c4 0 8 2.5 8 5.5v1.5H4z"/><path d="M12 10c0 2.5 1.6 4 4 4.5"/>'
};

// More pieces in the Christmas shop
['velvet', 'eyelet', 'starry', 'garden'].forEach(function (id) { LD.byId(id).christmas = true; });
// Search by name (English or Arabic), brand, type or category
LD.search = function (q) {
  q = (q || '').trim().toLowerCase(); if (!q) return LD.PRODUCTS.slice();
  return LD.PRODUCTS.filter(function (p) {
    var b = LD.brand(p.brand), t = LD.TYPES.find(function (x) { return x.id === p.type; }), c = LD.cat(p.cat);
    return [p.name.en, p.name.ar, b && b.name, t && t.en, t && t.ar, c && c.en, c && c.ar].concat(p.colours.map(function (k) { return k.en + ' ' + k.ar; })).join(' ').toLowerCase().indexOf(q) > -1;
  });
};
