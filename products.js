// Güngör Baba Çiçekçilik — Ürün Kataloğu & İşletme Ayarları
// Fiyatları, ürünleri veya WhatsApp numarasını doğrudan buradan (veya sitedeki İşletme Panelinden) güncelleyebilirsiniz.

window.DEFAULT_SHOP_CONFIG = {
  brandName: "Güngör Baba Çiçekçilik",
  tagline: "Antalya • Muratpaşa • El Yapımı Botanik Tasarımlar",
  phoneDisplay: "+90 541 564 98 97",
  whatsappNumber: "905415649897",
  address: "Yüksekalan Mah. 516. Sok. Sofular Apt. No: 35/A, Muratpaşa / Antalya",
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=Y%C3%BCksekalan+Mahallesi+516.+Sokak+Muratpa%C5%9Fa+Antalya+G%C3%BCng%C3%B6r+Baba+%C3%87i%C3%A7ek%C3%A7ilik",
  workingHours: "Her Gün 08:30 – 23:30 • 7/24 Acil WhatsApp Sipariş",
  freeDeliveryThreshold: 2500
};

window.DELIVERY_ZONES = [
  { id: "muratpasa", name: "Muratpaşa Merkez & Yüksekalan", fee: 0, eta: "45–90 dk" },
  { id: "lara", name: "Lara / Güzeloba / Şirinyalı", fee: 100, eta: "60–120 dk" },
  { id: "konyaalti", name: "Konyaaltı / Liman / Hurma", fee: 120, eta: "90–120 dk" },
  { id: "kepez", name: "Kepez Merkez", fee: 120, eta: "90–120 dk" },
  { id: "aksu", name: "Aksu / Kundu", fee: 180, eta: "2–3 saat" },
  { id: "dosemealti", name: "Döşemealtı", fee: 200, eta: "2–3 saat" }
];

window.ADDONS = [
  { id: "chocolate", name: "El Yapımı Belçika Çikolatası (16'lı)", price: 350, icon: "🍫" },
  { id: "vase", name: "Kristal Silindir Cam Vazo", price: 450, icon: "🏺" },
  { id: "candle", name: "Doğal Soya Kokulu Butik Mum", price: 290, icon: "🕯️" },
  { id: "bear", name: "Yumuşak Peluş Ayıcık (25 cm)", price: 380, icon: "🧸" }
];

window.CARD_PRESETS = [
  { label: "Romantik", text: "Hayatıma kattığın her güzel an için teşekkür ederim. İyi ki varsın, seni çok seviyorum." },
  { label: "Doğum Günü", text: "Yeni yaşın sana sağlık, huzur ve tıpkı bu çiçekler kadar taze mutluluklar getirsin. İyi ki doğdun!" },
  { label: "Yıldönümü", text: "Birlikte geçirdiğimiz her gün en güzel bahar gibi. Nice mutlu yıllarımıza sevgilim." },
  { label: "Tebrik / Yeni İş", text: "Yeni başlangıcında tüm başarılar seninle olsun. Yolun hep açık, günlerin hep bereketli olsun." }
];

window.DEFAULT_PRODUCTS = [
  {
    id: "ekvador-kirmizi-gul",
    name: "25'li Kadife Ekvador Gülü",
    subtitle: "Mat siyah mimari kağıt & altın saten kurdele",
    category: "gul",
    categoryLabel: "Gül Buketleri",
    occasions: ["sevgili", "yildonumu", "dogumgunu"],
    price: 2250,
    oldPrice: 2650,
    badge: "En Çok Tercih Edilen",
    image: "assets/images/red-roses.jpg",
    inStock: true,
    sameDay: true,
    rating: 4.9,
    reviews: 84,
    description: "Uzun saplı, iri tomurcuklu birinci sınıf Ekvador kırmızı gülleri; mat siyah özel floristik ambalaj ve sıcak altın kurdele ile elde hazırlanır. Teslimat öncesi tazelik suyuyla mühürlenir.",
    sizes: [
      { id: "std", label: "Standart (25 Dal)", multiplier: 1 },
      { id: "lrg", label: "Büyük (35 Dal)", multiplier: 1.32 },
      { id: "dlx", label: "Deluxe (51 Dal)", multiplier: 1.85 }
    ],
    specs: ["1. Sınıf Ekvador Gülü", "Boy: ~55 cm", "Ücretsiz Hediye Kartı"]
  },
  {
    id: "pastel-sakayik-buket",
    name: "Pastel Şakayık & Bahçe Gülü",
    subtitle: "Pudra şakayıklar, krem güller & gümüş okaliptüs",
    category: "ozel",
    categoryLabel: "Özel Tasarım",
    occasions: ["dogumgunu", "sevgili", "tesekkur"],
    price: 1950,
    oldPrice: null,
    badge: "Butik Seçki",
    image: "assets/images/pastel-bouquet.jpg",
    inStock: true,
    sameDay: true,
    rating: 4.9,
    reviews: 62,
    description: "Pudra tonlarında dolgun şakayıklar, krem bahçe gülleri ve ferah kokulu okaliptüs dallarının zarif uyumu. Şampanya rengi ipek kurdele ve keten dokulu krem kağıtla sunulur.",
    sizes: [
      { id: "std", label: "Klasik Buket", multiplier: 1 },
      { id: "lrg", label: "Dolgun Buket", multiplier: 1.3 },
      { id: "dlx", label: "İmza Deluxe", multiplier: 1.65 }
    ],
    specs: ["Mevsim Şakayığı & Bahçe Gülü", "Okaliptüs Aromalı", "Keten Ambalaj"]
  },
  {
    id: "kazablanka-beyaz-lilyum",
    name: "Kazablanka Lilyum Vazo Aranjmanı",
    subtitle: "Kristal cam vazoda mis kokulu beyaz lilyumlar",
    category: "vazo",
    categoryLabel: "Vazo Aranjmanı",
    occasions: ["yeniis", "gecmisolsun", "tesekkur"],
    price: 1850,
    oldPrice: 2100,
    badge: "Vazo Dahil",
    image: "assets/images/white-lily.jpg",
    inStock: true,
    sameDay: true,
    rating: 4.8,
    reviews: 51,
    description: "Bulunduğu ortama zarafet ve ferah koku katan saf beyaz Kazablanka lilyumları ile beyaz güller, ağır tabanlı kristal cam silindir vazo içinde teslim edilir.",
    sizes: [
      { id: "std", label: "Standart Vazo", multiplier: 1 },
      { id: "lrg", label: "Büyük Vazo", multiplier: 1.35 },
      { id: "dlx", label: "VIP Masa Aranjmanı", multiplier: 1.75 }
    ],
    specs: ["Kristal Cam Vazo Dahil", "Yoğun Doğal Koku", "Kurumsal & Ev Uyumlu"]
  },
  {
    id: "kadife-kutu-guller",
    name: "Orman Yeşili Kadife Kutuda Güller",
    subtitle: "Özel yuvarlak kadife kutuda kırmızı & şampanya güller",
    category: "kutu",
    categoryLabel: "Kutuda Çiçek",
    occasions: ["sevgili", "yildonumu", "dogumgunu"],
    price: 2450,
    oldPrice: 2800,
    badge: "Premium Kutu",
    image: "assets/images/luxury-box.jpg",
    inStock: true,
    sameDay: true,
    rating: 5.0,
    reviews: 73,
    description: "Vazo gerektirmeyen, ıslak sünger üzerinde günlerce tazeliğini koruyan orman yeşili kadife kutu içerisinde yoğun kırmızı ve şampanya gülleri. Masada doğrudan sergilenmeye hazır.",
    sizes: [
      { id: "std", label: "Orta Kutu (21 Gül)", multiplier: 1 },
      { id: "lrg", label: "Büyük Kutu (31 Gül)", multiplier: 1.35 },
      { id: "dlx", label: "Kraliyet Kutu (45 Gül)", multiplier: 1.8 }
    ],
    specs: ["Özel Kadife Silindir Kutu", "Vazo Gerektirmez", "5–7 Gün Tazelik"]
  },
  {
    id: "cift-dalli-orkide",
    name: "Çift Dallı Beyaz Phalaenopsis Orkide",
    subtitle: "El yapımı mat krem seramik saksı & doğal yosun",
    category: "saksi",
    categoryLabel: "Saksı & Orkide",
    occasions: ["yeniis", "tesekkur", "gecmisolsun"],
    price: 1750,
    oldPrice: null,
    badge: "Uzun Ömürlü",
    image: "assets/images/orchid-pot.jpg",
    inStock: true,
    sameDay: true,
    rating: 4.9,
    reviews: 47,
    description: "Bol tomurcuklu, güçlü köklü çift dallı A+ kalite beyaz Phalaenopsis orkide. Mat dokulu krem seramik saksı, dekoratif yosun kaplama ve bakım rehberi kartı ile teslim edilir.",
    sizes: [
      { id: "std", label: "2 Dallı Standart", multiplier: 1 },
      { id: "lrg", label: "3 Dallı Gösterişli", multiplier: 1.38 },
      { id: "dlx", label: "4 Dallı VIP Seramik", multiplier: 1.78 }
    ],
    specs: ["Seramik Saksı Dahil", "Bakım Kartı Hediyeli", "Aylarca Çiçekli"]
  },
  {
    id: "ipek-gelin-buketi",
    name: "İpek Kurdeleli Zarif Gelin Buketi",
    subtitle: "Fildişi bahçe gülleri, beyaz frezya & zeytin dalı",
    category: "gelin",
    categoryLabel: "Gelin & Söz",
    occasions: ["sevgili", "yildonumu"],
    price: 1650,
    oldPrice: null,
    badge: "Yaka Çiçeği Hediyeli",
    image: "assets/images/bridal-bouquet.jpg",
    inStock: true,
    sameDay: true,
    rating: 5.0,
    reviews: 39,
    description: "Antalya'nın Akdeniz ruhunu taşıyan fildişi güller, mis kokulu frezyalar ve zarif zeytin dallarıyla hazırlanan modern gelin buketi. Uyumlu damat yaka çiçeği hediyemizdir.",
    sizes: [
      { id: "std", label: "Klasik Gelin Buketi", multiplier: 1 },
      { id: "lrg", label: "Geniş Bohem Buket", multiplier: 1.28 },
      { id: "dlx", label: "Buket + Gelin Tacı Seti", multiplier: 1.6 }
    ],
    specs: ["Damat Yaka Çiçeği Dahil", "Uzun İpek Kurdele", "Fotoğraf Çekimine Özel"]
  },
  {
    id: "akdeniz-gunesi",
    name: "Akdeniz Güneşi Mevsim Buketi",
    subtitle: "Ayçiçeği, turuncu çardak gülü, papatya & zeytin dalı",
    category: "mevsim",
    categoryLabel: "Mevsim Buketleri",
    occasions: ["dogumgunu", "gecmisolsun", "tesekkur"],
    price: 1350,
    oldPrice: 1550,
    badge: "Antalya Özel",
    image: "assets/images/mediterranean-bouquet.jpg",
    inStock: true,
    sameDay: true,
    rating: 4.8,
    reviews: 56,
    description: "Antalya güneşinin enerjisini yansıtan taze ayçiçekleri, sıcak turuncu çardak gülleri, kır papatyaları ve Akdeniz zeytin dalları. Rustik keten ambalajla samimi ve neşeli bir hediye.",
    sizes: [
      { id: "std", label: "Standart Buket", multiplier: 1 },
      { id: "lrg", label: "Büyük Buket", multiplier: 1.3 },
      { id: "dlx", label: "Dev Mevsim Buketi", multiplier: 1.65 }
    ],
    specs: ["Günlük Taze Kesim", "Yüksek Enerjili Renkler", "Aynı Gün Teslimat"]
  },
  {
    id: "gungor-baba-imza-41",
    name: "Güngör Baba İmza: 41'li Gül & Okaliptüs",
    subtitle: "Usta floristik tasarım • Keten kağıt & orman yeşili ipek kurdele",
    category: "gul",
    categoryLabel: "Gül Buketleri",
    occasions: ["sevgili", "yildonumu"],
    price: 3650,
    oldPrice: 4100,
    badge: "İmza Koleksiyon",
    image: "assets/images/hero-bouquet.jpg",
    inStock: true,
    sameDay: true,
    rating: 5.0,
    reviews: 41,
    description: "Güngör Baba Çiçekçilik ustalarının imzasını taşıyan görkemli tasarım: 41 adet seçkin kırmızı gül, pudra ranunculus dokunuşları ve taze okaliptüs dalları, dokulu krem keten ambalajda.",
    sizes: [
      { id: "std", label: "İmza (41 Dal)", multiplier: 1 },
      { id: "lrg", label: "Büyük İmza (61 Dal)", multiplier: 1.42 },
      { id: "dlx", label: "Kraliyet (101 Dal)", multiplier: 2.25 }
    ],
    specs: ["41 Seçkin Kırmızı Gül", "Özel El Yapımı Sunum", "Antalya İçi Ücretsiz Kurye"]
  }
];

window.CUSTOM_BUILDER_OPTIONS = {
  flowers: [
    { id: "red-rose", name: "Ekvador Kırmızı Gül", unitPrice: 95, desc: "Kadife dokulu, uzun saplı", color: "#8E1D2F" },
    { id: "white-rose", name: "Fildişi Bahçe Gülü", unitPrice: 90, desc: "Zarif, yoğun yapraklı", color: "#EFEAE0" },
    { id: "peony", name: "Pudra Şakayık", unitPrice: 140, desc: "Dolgun ve romantik", color: "#E6B8B8" },
    { id: "lily", name: "Beyaz Kazablanka Lilyum", unitPrice: 125, desc: "Ferah ve güçlü koku", color: "#F6F6F2" },
    { id: "seasonal", name: "Ayçiçeği & Mevsim Karışımı", unitPrice: 75, desc: "Enerjik Akdeniz tonları", color: "#D99B26" }
  ],
  wraps: [
    { id: "cream-linen", name: "Krem Keten Kağıt", price: 0, note: "Dahil" },
    { id: "matte-black", name: "Mat Siyah Mimari Kağıt", price: 120, note: "+120 ₺" },
    { id: "kraft-rustic", name: "Doğal Rustik Kraft", price: 0, note: "Dahil" },
    { id: "velvet-box", name: "Orman Yeşili Kadife Kutu", price: 450, note: "+450 ₺" }
  ],
  greenery: [
    { id: "eucalyptus", name: "Gümüş Okaliptüs", price: 150 },
    { id: "olive", name: "Akdeniz Zeytin Dalı", price: 100 },
    { id: "gypso", name: "Cipso (Gelin Çiçeği)", price: 120 },
    { id: "minimal", name: "Sade (Yeşilliksiz)", price: 0 }
  ]
};
