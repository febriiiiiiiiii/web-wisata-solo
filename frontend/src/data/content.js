const IMG = {
  keraton: "https://images.pexels.com/photos/18108617/pexels-photo-18108617.jpeg?auto=compress&cs=tinysrgb&w=900",
  mangkunegaran: "https://images.pexels.com/photos/38281799/pexels-photo-38281799.jpeg?auto=compress&cs=tinysrgb&w=900",
  vastenburg: "https://images.pexels.com/photos/37360479/pexels-photo-37360479.jpeg?auto=compress&cs=tinysrgb&w=900",
  kauman: "https://images.pexels.com/photos/37628562/pexels-photo-37628562.jpeg?auto=compress&cs=tinysrgb&w=900",
  laweyan: "https://images.pexels.com/photos/10682942/pexels-photo-10682942.jpeg?auto=compress&cs=tinysrgb&w=900",
  danarhadi: "https://images.unsplash.com/photo-1444362408440-274ecb6fc730?crop=entropy&cs=srgb&fm=jpg&q=80&w=900",
  klewer: "https://images.pexels.com/photos/8102606/pexels-photo-8102606.jpeg?auto=compress&cs=tinysrgb&w=900",
  pasargede: "https://images.pexels.com/photos/30732870/pexels-photo-30732870.jpeg?auto=compress&cs=tinysrgb&w=900",
  galabo: "https://images.unsplash.com/photo-1733959541069-1a289a05a59f?crop=entropy&cs=srgb&fm=jpg&q=80&w=900",
  balekambang: "https://images.pexels.com/photos/6192825/pexels-photo-6192825.jpeg?auto=compress&cs=tinysrgb&w=900",
  safari: "https://images.unsplash.com/photo-1543716778-1b10caf74fb8?crop=entropy&cs=srgb&fm=jpg&q=80&w=900",
  masjid: "https://images.pexels.com/photos/17225520/pexels-photo-17225520.jpeg?auto=compress&cs=tinysrgb&w=900",
  cetho: "https://images.unsplash.com/photo-1770838517372-1ff972b2e21d?crop=entropy&cs=srgb&fm=jpg&q=80&w=900",
  grojogan: "https://images.unsplash.com/photo-1642869647567-756d4ae4ac63?crop=entropy&cs=srgb&fm=jpg&q=80&w=900",
  becak: "https://images.unsplash.com/photo-1527965408463-82ae0731825c?crop=entropy&cs=srgb&fm=jpg&q=80&w=900",
};
export const IMAGES = IMG;

export const NAV = [
  { id: "home", id_: "Beranda", en: "Home" },
  { id: "sejarah", id_: "Sejarah", en: "History" },
  { id: "destinasi", id_: "Destinasi", en: "Destinations" },
  { id: "kuliner", id_: "Kuliner", en: "Culinary" },
  { id: "peta", id_: "Peta", en: "Map" },
  { id: "paket", id_: "Paket Wisata", en: "Tour Packages" },
  { id: "faq", id_: "FAQ", en: "FAQ" },
];

export const HERO = {
  kicker: "S P I R I T   O F   J A V A",
  tagline: { id: "Kota Budaya, Rasa, dan Cerita.", en: "A City of Culture, Flavor and Stories." },
  desc: {
    id: "Selamat datang di Solo, kota budaya di jantung Jawa. Susuri keraton dan pasar tua, cicipi nasi liwet dan timlo, belajar membatik, lalu tutup hari di taman kota atau jajanan malam.",
    en: "Welcome to Solo, the cultural heart of Java. Explore royal palaces and old markets, taste nasi liwet and timlo, try batik making, and end the day in a city park or at the night food stalls.",
  },
  cta: { id: "Mulai Eksplorasi", en: "Start Exploring" },
  cta2: { id: "Lihat Paket", en: "View Packages" },
  stats: [
    { v: "14", id: "Destinasi", en: "Destinations" },
    { v: "6", id: "Makanan Khas", en: "Signature Dishes" },
    { v: "6", id: "Paket Wisata", en: "Tour Packages" },
  ],
};

export const HISTORY = [
  { year: "1745", title: { id: "Keraton Berdiri", en: "Palace Founded" }, body: { id: "Susuhunan Pakubuwono II memindahkan pusat kerajaan ke Surakarta, kemudian berdirilah Keraton Kasunanan sebagai jantung budaya Jawa.", en: "Susuhunan Pakubuwono II moved the royal seat to Surakarta, and the Kasunanan Palace rose as the beating heart of Javanese culture." }, img: IMG.keraton },
  { year: "1757", title: { id: "Lahirnya Mangkunegaran", en: "Rise of Mangkunegaran" }, body: { id: "Pura Mangkunegaran berdiri sebagai istana kedua Solo, kelak dikenal dengan seni, tari, dan taman-tamannya.", en: "Pura Mangkunegaran was founded as Solo's second palace, later renowned for its arts, dances and gardens." }, img: IMG.mangkunegaran },
  { year: "1900-an", title: { id: "Pusat Batik dan Dagang", en: "Batik and Trade Hub" }, body: { id: "Laweyan dan Kauman tumbuh sebagai sentra batik. Pada 1912 organisasi Sarekat Dagang Islam lahir di Laweyan.", en: "Laweyan and Kauman grew into batik centres. In 1912 the Sarekat Dagang Islam trade union was born in Laweyan." }, img: IMG.laweyan },
  { year: "2009", title: { id: "Diakui UNESCO", en: "UNESCO Recognition" }, body: { id: "Batik Indonesia ditetapkan UNESCO sebagai Warisan Budaya Takbenda, dan Solo menjadi salah satu pusat batik terpenting.", en: "UNESCO inscribed Indonesian Batik as Intangible Cultural Heritage, and Solo stands among its most important centres." }, img: IMG.danarhadi },
];

export const CATEGORIES = [
  { id: "all", label: { id: "Semua", en: "All" } },
  { id: "sejarah", label: { id: "Sejarah", en: "History" } },
  { id: "batik", label: { id: "Batik", en: "Batik" } },
  { id: "kuliner", label: { id: "Kuliner", en: "Culinary" } },
  { id: "alam", label: { id: "Alam & Keluarga", en: "Nature & Family" } },
  { id: "daytrip", label: { id: "Day Trip", en: "Day Trip" } },
];

const d = (o) => o;
export const DESTINATIONS = [
  d({ id: "keraton", cat: "sejarah", name: "Keraton Surakarta Hadiningrat", badge: { id: "Terpopuler", en: "Most Popular" }, img: IMG.keraton, lat: -7.5784, lng: 110.8276,
    short: { id: "Istana Kasunanan dengan museum pusaka dan arsitektur Jawa klasik.", en: "The Kasunanan palace with an heirloom museum and classic Javanese architecture." },
    full: { id: "Didirikan 1745, keraton ini masih menjadi pusat adat Jawa. Pengunjung dapat melihat museum koleksi kereta kencana, pusaka, dan busana, serta bangunan Sasana Sewaka dan Sitihinggil. Pemandu keraton biasanya menjelaskan filosofi tiap bangunan.", en: "Founded in 1745, the palace remains the centre of Javanese custom. Visitors can see royal carriages, heirlooms and costumes, plus the Sasana Sewaka and Sitihinggil halls. Palace guides usually explain the philosophy behind each building." },
    loc: "Baluwarti, Pasar Kliwon, Surakarta", hours: { id: "± 09.00–14.00; hari tertentu bisa tutup karena upacara adat", en: "± 09.00–14.00; may close on ceremonial days" }, ticket: "Rp 20.000–30.000", from: 20000,
    tips: { id: "Pakai pakaian sopan, siapkan waktu 1,5–2 jam, jangan mengambil foto di area yang dilarang.", en: "Dress modestly, allow 1.5–2 hours, and don't take photos in restricted areas." } }),
  d({ id: "mangkunegaran", cat: "sejarah", name: "Pura Mangkunegaran", img: IMG.mangkunegaran, lat: -7.5666, lng: 110.8228,
    short: { id: "Istana kedua Solo dengan pendapa megah dan museum kerajaan.", en: "Solo's second palace with a grand pendapa and royal museum." },
    full: { id: "Berdiri 1757, Mangkunegaran terkenal dengan pendapa agung berlangit-langit warna-warni, koleksi topeng, perhiasan, dan busana. Letaknya dekat Pasar Triwindu dan Ngarsopuro.", en: "Established in 1757, Mangkunegaran is famed for its great pendapa with a colourful painted ceiling and collections of masks, jewellery and costumes. It sits near Pasar Triwindu and Ngarsopuro." },
    loc: "Jl. Ronggowarsito, Keprabon, Banjarsari, Surakarta", hours: { id: "± 09.00–15.00", en: "± 09.00–15.00" }, ticket: "Rp 20.000–30.000", from: 20000,
    tips: { id: "Kunjungi di pagi hari; beberapa area hanya bisa dimasuki bersama pemandu.", en: "Visit in the morning; some areas are guide-only." } }),
  d({ id: "vastenburg", cat: "sejarah", name: "Benteng Vastenburg", img: IMG.vastenburg, lat: -7.5728, lng: 110.8306,
    short: { id: "Benteng Belanda abad ke-18 di pusat kota.", en: "An 18th-century Dutch fort in the city centre." },
    full: { id: "Benteng peninggalan kolonial Belanda di dekat Gladak yang kini kerap menjadi lokasi acara dan festival kota. Statusnya sering berubah (renovasi/acara), jadi cek dahulu sebelum berkunjung.", en: "A Dutch colonial fort near Gladak that often hosts city events and festivals. Its status changes frequently (renovation/events), so check before visiting." },
    loc: "Jl. Mayor Sunaryo, Kedung Lumbu, Surakarta", hours: { id: "Mengikuti jadwal acara (verifikasi)", en: "Depends on events (verify)" }, ticket: "Gratis / sesuai acara", from: 0,
    tips: { id: "Cek kalender acara kota sebelum datang.", en: "Check the city events calendar before you go." } }),
  d({ id: "kauman", cat: "batik", name: "Kampung Batik Kauman", img: IMG.kauman, lat: -7.5750, lng: 110.8280,
    short: { id: "Lorong pembatik tua dengan batik tulis bercorak sogan klasik.", en: "Old artisan lanes with classic sogan hand-drawn batik." },
    full: { id: "Berdekatan dengan keraton dan Masjid Agung, Kauman dahulu dihuni abdi dalem dan ulama. Pengunjung bisa melihat proses membatik, membeli kain langsung dari pengrajin, dan mengikuti workshop.", en: "Next to the palace and Grand Mosque, Kauman was once home to court servants and clerics. Watch batik being made, buy cloth directly from artisans and join a workshop." },
    loc: "Kauman, Pasar Kliwon, Surakarta", hours: { id: "± 09.00–16.00, tergantung galeri", en: "± 09.00–16.00, varies by gallery" }, ticket: "Gratis; workshop berbayar", from: 0,
    tips: { id: "Tanyakan izin sebelum memotret pembatik.", en: "Ask permission before photographing artisans." } }),
  d({ id: "laweyan", cat: "batik", name: "Kampung Batik Laweyan", img: IMG.laweyan, lat: -7.5688, lng: 110.7967,
    short: { id: "Sentra batik tertua di Solo dengan rumah saudagar bergaya indis.", en: "Solo's oldest batik quarter with Indies-style merchant houses." },
    full: { id: "Laweyan terkenal dengan tembok tinggi rumah juragan batik, lorong sempit, dan galeri batik. Banyak yang menawarkan kelas membatik dan wisata belanja.", en: "Laweyan is known for the tall walls of batik merchants' homes, narrow alleys and galleries. Many offer batik classes and shopping tours." },
    loc: "Laweyan, Surakarta (sisi barat kota)", hours: { id: "± 08.00–16.00", en: "± 08.00–16.00" }, ticket: "Gratis; workshop & galeri berbayar", from: 0,
    tips: { id: "Jelajahi dengan berjalan kaki atau sepeda di sore hari.", en: "Explore on foot or by bike in the late afternoon." } }),
  d({ id: "danarhadi", cat: "batik", name: "Museum Batik Danar Hadi", img: IMG.danarhadi, lat: -7.5681, lng: 110.8183,
    short: { id: "Museum dengan koleksi kain batik dari berbagai daerah dan masa.", en: "A museum of batik cloth from many regions and eras." },
    full: { id: "Dikelola Danar Hadi, museum ini memajang batik kuno, batik pesisir, hingga batik Belanda. Kunjungan biasanya dipandu.", en: "Run by Danar Hadi, the museum displays antique, coastal and Dutch batik. Visits are usually guided." },
    loc: "Jl. Slamet Riyadi, Surakarta", hours: { id: "± 09.00–16.00", en: "± 09.00–16.00" }, ticket: "Rp 35.000–50.000", from: 35000,
    tips: { id: "Datang tepat jam tur dimulai agar mendapat penjelasan lengkap.", en: "Arrive at tour start times for the full explanation." } }),
  d({ id: "klewer", cat: "batik", name: "Pasar Klewer", img: IMG.klewer, lat: -7.5755, lng: 110.8272,
    short: { id: "Pusat grosir batik dan tekstil terbesar di Solo.", en: "Solo's biggest wholesale batik and textile market." },
    full: { id: "Terletak di sebelah Keraton, pasar ini pernah terbakar pada 2014 lalu dibangun kembali. Cocok untuk membeli kain, daster, dan oleh-oleh dengan harga terjangkau.", en: "Beside the palace, the market burned in 2014 and was rebuilt. Great for cloth, house dresses and affordable souvenirs." },
    loc: "Jl. Dr. Radjiman, Pasar Kliwon, Surakarta", hours: { id: "± 07.00–17.00", en: "± 07.00–17.00" }, ticket: "Gratis", from: 0,
    tips: { id: "Tawar dengan sopan; bawa uang tunai.", en: "Bargain politely; bring cash." } }),
  d({ id: "pasargede", cat: "kuliner", name: "Pasar Gede Hardjonagoro", img: IMG.pasargede, lat: -7.5700, lng: 110.8340,
    short: { id: "Pasar tua bergaya kolonial, surga jajanan tradisional.", en: "A colonial-era market and paradise of traditional snacks." },
    full: { id: "Dirancang arsitek Thomas Karsten dan selesai sekitar 1930-an. Dekat Klenteng Tien Kok Sie dan Jembatan Pasar Gede. Cobalah dawet telasih, lenjongan, cabuk rambak, dan es dawet.", en: "Designed by architect Thomas Karsten and completed in the 1930s, near Tien Kok Sie temple and the Pasar Gede bridge. Try dawet telasih, lenjongan and cabuk rambak." },
    loc: "Jl. Urip Sumoharjo, Jebres, Surakarta", hours: { id: "± 06.00–17.00", en: "± 06.00–17.00" }, ticket: "Gratis", from: 0,
    tips: { id: "Datang pagi agar jajanan masih lengkap.", en: "Come early while snacks are plentiful." } }),
  d({ id: "galabo", cat: "kuliner", name: "Galabo (Gladak Langen Bogan)", img: IMG.galabo, lat: -7.5714, lng: 110.8283,
    short: { id: "Pusat jajanan malam di Jl. Slamet Riyadi.", en: "Night food court on Jl. Slamet Riyadi." },
    full: { id: "Puluhan lapak menjual nasi liwet, selat, sate buntel, tengkleng, dan aneka minuman, ditemani suasana kota tua di malam hari.", en: "Dozens of stalls serve nasi liwet, selat, sate buntel, tengkleng and drinks amid the old-town night atmosphere." },
    loc: "Sekitar Gladak, Jl. Slamet Riyadi, Surakarta", hours: { id: "± 17.00–23.00", en: "± 17.00–23.00" }, ticket: "Gratis (bayar makanan)", from: 0,
    tips: { id: "Datang setelah magrib saat lapak sudah buka semua.", en: "Arrive after sunset when all stalls are open." } }),
  d({ id: "balekambang", cat: "alam", name: "Taman Balekambang", img: IMG.balekambang, lat: -7.5580, lng: 110.8025,
    short: { id: "Taman rindang peninggalan Mangkunegaran dengan kolam dan patung.", en: "A shady Mangkunegaran-era park with ponds and statues." },
    full: { id: "Dibangun Mangkunegara VII sekitar 1921. Cocok untuk piknik, jalan santai, dan fotografi, kadang ada pertunjukan seni.", en: "Built by Mangkunegara VII around 1921. Ideal for picnics, strolls and photography, with occasional performances." },
    loc: "Jl. Ir. Juanda, Banjarsari, Surakarta", hours: { id: "Pagi hingga sore", en: "Morning to afternoon" }, ticket: "Rp 5.000–10.000", from: 5000,
    tips: { id: "Bawa tikar kecil untuk piknik.", en: "Bring a small mat for a picnic." } }),
  d({ id: "safari", cat: "alam", name: "Solo Safari", img: IMG.safari, lat: -7.5503, lng: 110.8545,
    short: { id: "Kebun binatang modern untuk wisata keluarga di Jurug.", en: "A modern family zoo in Jurug." },
    full: { id: "Menempati area bekas Taman Satwa Taru Jurug, Solo Safari menawarkan koleksi satwa dan wahana edukasi.", en: "On the former Taman Satwa Taru Jurug grounds, Solo Safari offers animal collections and educational rides." },
    loc: "Jebres, Surakarta (tepi Bengawan Solo)", hours: { id: "± 09.00–17.00", en: "± 09.00–17.00" }, ticket: "Rp 80.000–120.000", from: 80000,
    tips: { id: "Cek tarif akhir pekan sebelum datang.", en: "Check weekend rates before visiting." } }),
  d({ id: "masjidagung", cat: "sejarah", name: "Masjid Agung Surakarta", img: IMG.masjid, lat: -7.5772, lng: 110.8271,
    short: { id: "Masjid bersejarah kompleks keraton.", en: "A historic mosque in the palace complex." },
    full: { id: "Dibangun sekitar 1763 oleh Pakubuwono III, masjid ini memiliki arsitektur Jawa dengan atap tajug bertingkat.", en: "Built around 1763 by Pakubuwono III, the mosque features Javanese architecture with a tiered tajug roof." },
    loc: "Alun-Alun Utara, Pasar Kliwon, Surakarta", hours: { id: "Di luar waktu ibadah", en: "Outside prayer times" }, ticket: "Gratis", from: 0,
    tips: { id: "Wisatawan non-Muslim sebaiknya menjaga ketenangan dan menghormati waktu ibadah.", en: "Non-Muslim visitors should keep quiet and respect prayer times." } }),
  d({ id: "cetho", cat: "daytrip", name: "Candi Cetho (Karanganyar)", badge: { id: "Day Trip", en: "Day Trip" }, img: IMG.cetho, lat: -7.5953, lng: 111.1578,
    short: { id: "Candi bercorak Hindu di lereng Gunung Lawu dengan udara sejuk.", en: "A Hindu temple on Mount Lawu's cool slopes." },
    full: { id: "Dibangun sekitar abad ke-15 pada masa akhir Majapahit, memiliki teras berundak dan pemandangan kabut pegunungan. Dekat dengan Candi Sukuh.", en: "Built around the 15th century in late Majapahit times, with stepped terraces and misty mountain views. Close to Candi Sukuh." },
    loc: "Karanganyar · ± 1,5–2 jam dari Solo", hours: { id: "Pagi hingga sore", en: "Morning to afternoon" }, ticket: "Rp 10.000–15.000", from: 10000,
    tips: { id: "Bawa jaket tipis; udara dingin dan berkabut.", en: "Bring a light jacket; it's cool and misty." } }),
  d({ id: "grojogan", cat: "daytrip", name: "Grojogan Sewu (Tawangmangu)", badge: { id: "Day Trip", en: "Day Trip" }, img: IMG.grojogan, lat: -7.6615, lng: 111.1275,
    short: { id: "Air terjun tinggi dengan udara pegunungan.", en: "A tall waterfall with mountain air." },
    full: { id: "Air terjun setinggi puluhan meter dengan tangga menurun, sering dikunjungi keluarga. Hati-hati pada musim hujan karena jalur licin.", en: "A waterfall dozens of metres high reached by descending stairs, popular with families. Take care in rainy season as paths get slippery." },
    loc: "Tawangmangu · ± 1,5–2 jam dari Solo", hours: { id: "Pagi hingga sore", en: "Morning to afternoon" }, ticket: "Rp 20.000–25.000", from: 20000,
    tips: { id: "Pakai alas kaki anti-selip.", en: "Wear non-slip footwear." } }),
];

export const CULINARY = [
  { name: "Nasi Liwet", img: "https://images.unsplash.com/photo-1655740005931-3e45da5792b2?crop=entropy&cs=srgb&fm=jpg&q=80&w=800", desc: { id: "Nasi gurih bersantan dengan suwiran ayam, telur pindang, dan sayur labu siam.", en: "Savory coconut rice with shredded chicken, marbled egg and chayote stew." }, where: "Nasi Liwet Wongso Lemu, Galabo", price: "Rp 20.000–40.000" },
  { name: "Timlo Solo", img: "https://images.unsplash.com/photo-1681378128359-a5c2492a3535?crop=entropy&cs=srgb&fm=jpg&q=80&w=800", desc: { id: "Sup bening berisi sosis solo, telur pindang, dan suwiran ayam.", en: "Clear soup with Solo sausage rolls, marbled egg and shredded chicken." }, where: "Timlo Sastro, Pasar Gede", price: "Rp 20.000–35.000" },
  { name: "Selat Solo", img: "https://images.pexels.com/photos/37106992/pexels-photo-37106992.jpeg?auto=compress&cs=tinysrgb&w=800", desc: { id: "Salad ala Eropa versi Jawa dengan daging empuk, telur, sayuran, dan kuah manis.", en: "A Javanese take on European salad with tender beef, egg, vegetables and sweet broth." }, where: "Selat Mbak Lies", price: "Rp 20.000–40.000" },
  { name: "Tengkleng", img: "https://images.pexels.com/photos/36943014/pexels-photo-36943014.jpeg?auto=compress&cs=tinysrgb&w=800", desc: { id: "Gulai kambing berkuah encer dengan tulang.", en: "Light goat curry served on the bone." }, where: "Tengkleng Bu Edi, Tengkleng Klewer", price: "Rp 30.000–60.000" },
  { name: "Serabi Notosuman", img: "https://images.pexels.com/photos/6802090/pexels-photo-6802090.jpeg?auto=compress&cs=tinysrgb&w=800", desc: { id: "Serabi kelapa lembut, kue tradisional khas Notosuman.", en: "Soft coconut pancakes, a Notosuman classic." }, where: "Serabi Notosuman Ny. Lanny", price: "Rp 3.000–5.000 / pcs" },
  { name: "Dawet Telasih", img: "https://images.pexels.com/photos/37134545/pexels-photo-37134545.jpeg?auto=compress&cs=tinysrgb&w=800", desc: { id: "Minuman dawet dengan biji selasih, santan, dan gula merah.", en: "Dawet drink with basil seeds, coconut milk and palm sugar." }, where: "Pasar Gede", price: "Rp 8.000–15.000" },
];

export const DOS = {
  do: [
    { id: "Hormati warga dan pengrajin; minta izin sebelum memotret.", en: "Respect residents and artisans; ask before taking photos." },
    { id: "Berpakaian sopan di keraton, masjid, dan candi.", en: "Dress modestly at palaces, mosques and temples." },
    { id: "Beli produk asli langsung dari pengrajin atau toko resmi.", en: "Buy genuine products from artisans or official shops." },
    { id: "Bawa pulang sampahmu.", en: "Take your rubbish home." },
    { id: "Ikuti arahan pemandu di area keraton.", en: "Follow your guide inside the palace." },
  ],
  dont: [
    { id: "Jangan menyentuh pusaka, kain, atau benda koleksi tanpa izin.", en: "Don't touch heirlooms, cloth or exhibits without permission." },
    { id: "Jangan masuk area pribadi keraton atau rumah warga tanpa izin.", en: "Don't enter private palace areas or homes uninvited." },
    { id: "Jangan membuang limbah malam batik ke selokan.", en: "Don't dump batik wax waste into drains." },
    { id: "Jangan menawar kasar karya pengrajin.", en: "Don't haggle rudely over artisans' work." },
    { id: "Jangan memanjat struktur candi atau berisik di area ibadah.", en: "Don't climb temple structures or be loud in places of worship." },
  ],
};

export const PACKAGES = [
  { id: "heritage", name: "Solo Heritage 1 Hari", nameEn: "Solo Heritage Day", dur: { id: "1 hari", en: "1 day" }, price: 350000, badge: { id: "Terpopuler", en: "Most Popular" }, img: IMG.keraton,
    route: "Keraton → Masjid Agung → Pasar Klewer → timlo → Mangkunegaran",
    itin: [["08.30", "Jemput di hotel/stasiun", "Hotel/station pick-up"], ["09.00", "Keraton Surakarta", "Surakarta Palace"], ["11.00", "Masjid Agung dan Alun-Alun Utara", "Grand Mosque & North Square"], ["12.00", "Makan siang timlo", "Timlo lunch"], ["13.30", "Pasar Klewer", "Pasar Klewer"], ["15.00", "Pura Mangkunegaran", "Pura Mangkunegaran"], ["17.00", "Selesai", "End"]] },
  { id: "kuliner", name: "Kuliner Solo", nameEn: "Solo Culinary", dur: { id: "1 hari (siang–malam)", en: "1 day (noon–night)" }, price: 300000, img: IMG.galabo,
    route: "Pasar Gede → serabi Notosuman → nasi liwet → Galabo",
    itin: [["09.00", "Pasar Gede (dawet telasih dan jajanan)", "Pasar Gede (dawet telasih & snacks)"], ["11.00", "Serabi Notosuman", "Serabi Notosuman"], ["12.30", "Makan siang nasi liwet", "Nasi liwet lunch"], ["15.00", "Tengkleng atau selat", "Tengkleng or selat"], ["18.30", "Galabo (sate buntel, wedang)", "Galabo (sate buntel, wedang)"], ["21.00", "Selesai", "End"]] },
  { id: "batik", name: "Batik Laweyan–Kauman", nameEn: "Batik Laweyan–Kauman", dur: { id: "1 hari", en: "1 day" }, price: 450000, img: IMG.laweyan,
    route: "Laweyan → workshop batik → Kauman → Museum Danar Hadi",
    itin: [["09.00", "Kampung Batik Laweyan", "Laweyan Batik Village"], ["10.30", "Workshop membatik (canting atau cap)", "Batik workshop (canting or stamp)"], ["12.30", "Makan siang", "Lunch"], ["14.00", "Museum Danar Hadi", "Danar Hadi Museum"], ["15.30", "Kampung Batik Kauman", "Kauman Batik Village"], ["17.00", "Selesai", "End"]] },
  { id: "family", name: "Solo Family Fun", nameEn: "Solo Family Fun", dur: { id: "1 hari", en: "1 day" }, price: 400000, img: IMG.safari,
    route: "Taman Balekambang → Solo Safari → makan siang → Galabo",
    itin: [["09.00", "Taman Balekambang", "Balekambang Park"], ["11.00", "Solo Safari", "Solo Safari"], ["13.00", "Makan siang", "Lunch"], ["18.00", "Galabo", "Galabo"]] },
  { id: "tawangmangu", name: "Solo + Tawangmangu", nameEn: "Solo + Tawangmangu", dur: { id: "2 hari 1 malam", en: "2 days 1 night" }, price: 1250000, badge: { id: "Terlaris", en: "Best Seller" }, img: IMG.grojogan,
    route: "Hari 1 kota Solo; Hari 2 Candi Cetho & Grojogan Sewu",
    itin: [["Hari 1", "Keraton, Kauman, Pasar Klewer, Galabo, menginap di Solo", "Palace, Kauman, Pasar Klewer, Galabo, overnight in Solo"], ["Hari 2", "Candi Cetho, Grojogan Sewu, kembali ke Solo sore", "Candi Cetho, Grojogan Sewu, back to Solo by evening"]] },
  { id: "complete", name: "Solo Complete 3H2M", nameEn: "Solo Complete 3D2N", dur: { id: "3 hari 2 malam", en: "3 days 2 nights" }, price: 2250000, badge: { id: "Promo", en: "Promo" }, img: IMG.cetho,
    route: "Heritage, batik, kuliner, taman, dan day trip + hotel",
    itin: [["Hari 1", "Heritage (Keraton, Mangkunegaran, Masjid Agung)", "Heritage (Palace, Mangkunegaran, Grand Mosque)"], ["Hari 2", "Batik (Laweyan, Kauman, Danar Hadi) dan kuliner (Pasar Gede, Galabo)", "Batik (Laweyan, Kauman, Danar Hadi) and food (Pasar Gede, Galabo)"], ["Hari 3", "Day trip Candi Cetho dan Grojogan Sewu", "Day trip to Candi Cetho and Grojogan Sewu"], ["+", "Termasuk hotel bintang 3 dan sarapan", "Includes 3-star hotel and breakfast"]] },
];

export const TESTIMONIALS = [
  { name: "Budi S.", from: "Jakarta", id: "Kulinernya juara, nasi liwet dan timlo-nya bikin nambah.", en: "The food is top-notch; I went back for more liwet and timlo." },
  { name: "Sari W.", from: "Bandung", id: "Pemandu keraton ramah dan paham sejarah.", en: "Friendly palace guide who knows the history." },
  { name: "Michael R.", from: "Sydney", id: "Great mix of culture and street food.", en: "Great mix of culture and street food." },
  { name: "Anisa P.", from: "Surabaya", id: "Harga jelas, pembayaran mudah.", en: "Clear prices, easy payment." },
  { name: "Dewi K.", from: "Yogyakarta", id: "Laweyan cantik sekali, belajar batiknya seru.", en: "Laweyan is beautiful and the batik class was fun." },
  { name: "Yuki M.", from: "Tokyo", id: "Galabo at night was unforgettable.", en: "Galabo at night was unforgettable." },
  { name: "Rangga A.", from: "Semarang", id: "Cocok untuk liburan keluarga, anak-anak senang di Solo Safari.", en: "Perfect for families; kids loved Solo Safari." },
  { name: "Lina H.", from: "Singapore", id: "Worth every rupiah, will return!", en: "Worth every rupiah, will return!" },
];

export const FAQS = [
  { q: { id: "Kapan waktu terbaik berkunjung ke Solo?", en: "When is the best time to visit Solo?" }, a: { id: "Musim kemarau (sekitar Mei–Oktober) paling nyaman untuk jalan kaki dan day trip. Hindari hari libur panjang bila tidak ingin ramai.", en: "The dry season (around May–October) is best for walking and day trips. Avoid long holidays if you dislike crowds." } },
  { q: { id: "Berapa hari ideal untuk Solo?", en: "How many days are ideal for Solo?" }, a: { id: "2–3 hari cukup untuk keraton, batik, kuliner, dan satu day trip.", en: "2–3 days is enough for palaces, batik, food and one day trip." } },
  { q: { id: "Bagaimana transportasi di Solo?", en: "How do I get around Solo?" }, a: { id: "Gunakan taksi online, becak, atau Batik Solo Trans (BST). Kereta wisata Jaladara juga ada di jalur tertentu (cek jadwal).", en: "Use ride-hailing taxis, becak or Batik Solo Trans (BST). The Jaladara heritage train runs on certain routes (check schedules)." } },
  { q: { id: "Apakah paket sudah termasuk tiket masuk?", en: "Do packages include entrance tickets?" }, a: { id: "Ya, tiket masuk sesuai itinerary sudah termasuk dalam harga paket. Makanan di luar paket bayar sendiri.", en: "Yes, entrance tickets on the itinerary are included. Meals outside the package are at your own cost." } },
  { q: { id: "Apakah bisa belajar membatik tanpa pengalaman?", en: "Can I learn batik with no experience?" }, a: { id: "Bisa. Pemandu mengajari dari memegang canting hingga pewarnaan.", en: "Yes. Guides teach you from holding the canting to dyeing." } },
  { q: { id: "Apakah anak-anak boleh ikut?", en: "Can children join?" }, a: { id: "Boleh. Paket keluarga cocok untuk anak-anak, workshop batik disarankan usia 8 tahun ke atas dengan pendampingan.", en: "Yes. The family package suits kids; batik workshops are recommended for ages 8+ with supervision." } },
  { q: { id: "Pakaian apa yang sebaiknya dipakai?", en: "What should I wear?" }, a: { id: "Pakaian sopan menutup bahu dan lutut untuk keraton, masjid, dan candi. Bawa jaket tipis untuk Candi Cetho.", en: "Modest clothing covering shoulders and knees for palaces, mosques and temples. Bring a light jacket for Candi Cetho." } },
  { q: { id: "Apakah kuliner Solo halal?", en: "Is Solo's food halal?" }, a: { id: "Mayoritas ya, namun tengkleng dan beberapa kedai berbahan khusus. Periksa label di tiap tempat.", en: "Mostly yes, but tengkleng and some stalls use special ingredients. Check labels at each place." } },
  { q: { id: "Bagaimana cara membayar?", en: "How do I pay?" }, a: { id: "Tersedia BCA Virtual Account, e-wallet, dan QRIS (simulasi di prototipe).", en: "BCA Virtual Account, e-wallet and QRIS are available (simulated in this prototype)." } },
  { q: { id: "Apakah ada acara budaya tertentu?", en: "Are there cultural events?" }, a: { id: "Solo Batik Carnival, Sekaten, dan Grebeg biasanya digelar tiap tahun; cek jadwal terbaru.", en: "Solo Batik Carnival, Sekaten and Grebeg are usually held yearly; check the latest dates." } },
];

export const PRACTICAL = [
  { t: { id: "Transport masuk Solo", en: "Getting to Solo" }, v: { id: "Bandara Adi Soemarmo; Stasiun Solo Balapan, Purwosari, dan Solo Jebres; terminal Tirtonadi.", en: "Adi Soemarmo Airport; Solo Balapan, Purwosari and Solo Jebres stations; Tirtonadi bus terminal." } },
  { t: { id: "Transport dalam kota", en: "Getting around" }, v: { id: "Taksi online, becak, sepeda sewa, Batik Solo Trans.", en: "Ride-hailing, becak, bike rental, Batik Solo Trans." } },
  { t: { id: "Anggaran harian", en: "Daily budget" }, v: { id: "Hemat Rp 250.000–400.000; menengah Rp 500.000–900.000 (tanpa hotel).", en: "Budget Rp 250,000–400,000; mid-range Rp 500,000–900,000 (excl. hotel)." } },
  { t: { id: "Oleh-oleh", en: "Souvenirs" }, v: { id: "Batik, serabi Notosuman, intip, keripik paru, abon, dan jamu.", en: "Batik, serabi Notosuman, intip, beef-lung crackers, abon and jamu." } },
  { t: { id: "Event tahunan", en: "Annual events" }, v: { id: "Solo Batik Carnival, Sekaten, Grebeg (cek jadwal).", en: "Solo Batik Carnival, Sekaten, Grebeg (check dates)." } },
  { t: { id: "Darurat", en: "Emergency" }, v: { id: "Nomor darurat 112; kantor polisi dan rumah sakit tersedia di pusat kota.", en: "Emergency number 112; police and hospitals in the city centre." } },
];

export const CHAT_FALLBACK = [
  { k: ["harga", "biaya", "price", "cost"], a: "Paket mulai Rp 300.000/orang (1 hari) hingga Rp 2.250.000 (3H2M)." },
  { k: ["bayar", "qris", "va", "pay"], a: "Kami menerima BCA Virtual Account, e-wallet, dan QRIS (simulasi)." },
  { k: ["jam", "buka", "kapan", "open"], a: "Keraton dan museum umumnya buka pagi hingga sore. Galabo ramai pukul 17.00–23.00. Musim kemarau (Mei–Okt) paling nyaman." },
  { k: ["kuliner", "makan", "food"], a: "Coba nasi liwet, timlo, selat, tengkleng, serabi Notosuman, dan dawet telasih. Lihat section Kuliner." },
  { k: ["batik", "workshop"], a: "Workshop batik tulis dan cap tersedia di Laweyan dan Kauman, cocok untuk pemula dan anak 8+." },
  { k: ["pesan", "paket", "book"], a: "Pilih paket di bagian Paket Wisata lalu tekan Lihat Detail." },
  { k: ["transport", "naik"], a: "Gunakan taksi online, becak, atau BST. Paket sudah termasuk transportasi lokal." },
];
export const CHAT_DEFAULT = "Maaf, saya belum paham. Coba tanya harga, jam kunjungan, kuliner, workshop, atau cara bayar.";

export const rupiah = (n) => "Rp " + n.toLocaleString("id-ID");
