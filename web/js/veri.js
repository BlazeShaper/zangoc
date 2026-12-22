// ZANGOC - Oyun verisi: siniflar, esyalar, dusmanlar, yerler, gorevler, olaylar.
// Etki dili (e/k alanlari) cekirdek.js icinde yorumlanir. Yeni gorev eklemek icin yalniz bu dosyayi duzenlemek yeterli.
export const STAT = { guc: 'Güç', cev: 'Çeviklik', akl: 'Akıl', ira: 'İrade' };
export const BIYOM = {
  ot: { ad: 'Solgun Çayır', t: 't_ot', bed: 2 }, kul: { ad: 'Kül Ovası', t: 't_kul', bed: 2 }, orman: { ad: 'Asılı Orman', t: 't_orman', bed: 3 },
  batak: { ad: 'Kemik Bataklığı', t: 't_batak', bed: 3 }, tuz: { ad: 'Tuz Harabeleri', t: 't_tuz', bed: 2 }, dag: { ad: 'Kır Dağ', t: 't_kaya', bed: 3 },
  kar: { ad: 'Ayaz Sırtı', t: 't_kar', bed: 3 }, kizil: { ad: 'Kızıl Eşik', t: 't_kizil', bed: 2 }, su: { ad: 'Kara Su', t: 't_su', bed: 99 }, yol: { ad: 'Eski Yol', t: 't_yol', bed: 1 },
};
// hdf: dusman | dost | kendin | alan(herhangi altigen) ; hsr:[zar adedi, yuz] ; sv: acildigi seviye
export const SINIF = {
  mezarci: { ad: 'Mezarcı', model: 'mezarci', renk: '#b98a4a', slogan: 'Ölüleri tanır, ölümden korkmaz.', can: 30, st: { guc: 3, cev: 0, akl: 1, ira: 2 }, silah: 'kurek', zirh: 'deri', sir: 'Yıllar önce diri gömdüğün biri vardı. Hâlâ tırmalıyor.', y: [
    { id: 'kurek', ad: 'Kürek Darbesi', ac: 'Bitişik düşmana 2d6 hasar, 1 tur sersemletir.', men: 1, hdf: 'dusman', st: 'guc', hsr: [2, 6], dur: 'sersem:1', cd: 2, sv: 1 },
    { id: 'siper', ad: 'Siper Kaz', ac: 'Kendine 2 tur +4 savunma ve 4 can.', men: 0, hdf: 'kendin', dur: 'siper:2', sifa: 4, cd: 3, sv: 1 },
    { id: 'yatistir', ad: 'Ölüleri Yatıştır', ac: '2 altıgen içindeki tüm düşmanlara 2d6, hortlaklara iki kat.', men: 0, hdf: 'kendin', alan: 2, st: 'ira', hsr: [2, 6], hortlak: 2, cd: 4, sv: 2 },
    { id: 'gom', ad: 'Toprağa Göm', ac: '3d8 hasar, 2 tur yere mıhlar.', men: 1, hdf: 'dusman', st: 'guc', hsr: [3, 8], dur: 'mihli:2', cd: 4, sv: 3 },
    { id: 'yemin', ad: 'Mezar Yemini', ac: 'Uzaktaki baygın dostu kaldırır ya da 15 can verir.', men: 6, hdf: 'dost', sifa: 15, kaldir: 1, cd: 6, sv: 5 }] },
  fenerci: { ad: 'Fenerci', model: 'fenerci', renk: '#e0b040', slogan: 'Sönmeyen tek ışık onun elinde.', can: 24, st: { guc: 0, cev: 1, akl: 2, ira: 3 }, silah: 'sirik', zirh: 'deri', gorus: 1, sir: 'Fenerindeki alev, kız kardeşinin son nefesi.', y: [
    { id: 'huzme', ad: 'Işık Huzmesi', ac: '4 menzilden 2d6 kutsal hasar; hortlaklara iki kat.', men: 4, hdf: 'dusman', st: 'ira', hsr: [2, 6], hortlak: 2, cd: 2, sv: 1 },
    { id: 'sicak', ad: 'Sıcak Işık', ac: '3 menzildeki dosta 10 can, zehri ve korkuyu siler.', men: 3, hdf: 'dost', sifa: 10, arin: 1, cd: 2, sv: 1 },
    { id: 'yolgoster', ad: 'Yol Gösteren', ac: '5 altıgenlik alanı aydınlatır, yakındaki dostlara +4 hareket.', men: 0, hdf: 'kendin', gor: 5, destek: 'hrk4', alanDost: 3, cd: 4, sv: 2 },
    { id: 'koreden', ad: 'Kör Eden Işık', ac: '2 altıgen içindeki düşmanları 1 tur sersemletir, 1d8 hasar.', men: 0, hdf: 'kendin', alan: 2, st: 'ira', hsr: [1, 8], dur: 'sersem:1', cd: 5, sv: 3 },
    { id: 'sonmum', ad: 'Son Mum', ac: 'Tüm ekibe 14 can, baygınları kaldırır.', men: 0, hdf: 'kendin', alanDost: 99, sifa: 14, kaldir: 1, cd: 9, sv: 5 }] },
  kargaci: { ad: 'Kargacı', model: 'kargaci', renk: '#6d8fb3', slogan: 'Karga görürse, o da görür.', can: 24, st: { guc: 1, cev: 3, akl: 2, ira: 0 }, silah: 'kisayay', zirh: 'deri', hiz: 2, sir: 'Kargası her sabah aynı ismi söylüyor: seninkini.', y: [
    { id: 'nisan', ad: 'Nişan Al', ac: '5 menzilden 2d8 hasar.', men: 5, hdf: 'dusman', st: 'cev', hsr: [2, 8], cd: 2, sv: 1 },
    { id: 'kargagoz', ad: 'Karga Gözü', ac: '14 menzile kadar seçtiğin yeri 3 altıgen aydınlatır.', men: 14, hdf: 'alan', gor: 3, cd: 2, sv: 1 },
    { id: 'zehirli', ad: 'Zehirli Uç', ac: '4 menzil, 1d8 hasar ve 4 tur zehir.', men: 4, hdf: 'dusman', st: 'cev', hsr: [1, 8], dur: 'zehir:4', cd: 3, sv: 2 },
    { id: 'gaga', ad: 'Gaga Yağmuru', ac: '4 menzilde 1 altıgen yarıçaplı alana 2d8.', men: 4, hdf: 'alan', alan: 1, st: 'cev', hsr: [2, 8], cd: 4, sv: 3 },
    { id: 'suru', ad: 'Kara Sürü', ac: '5 menzilde 2 altıgen yarıçaplı alana 3d8, korkutur.', men: 5, hdf: 'alan', alan: 2, st: 'cev', hsr: [3, 8], dur: 'korku:2', cd: 7, sv: 5 }] },
  cellat: { ad: 'Cellat', model: 'cellat', renk: '#b33a34', slogan: 'Hükmü o vermez. Yalnız yerine getirir.', can: 34, st: { guc: 4, cev: 0, akl: 0, ira: 2 }, silah: 'balta', zirh: 'onluk', sir: 'Son kestiğin baş masumdu ve sana teşekkür etti.', y: [
    { id: 'savur', ad: 'Balta Savur', ac: 'Bitişik tüm düşmanlara 2d6.', men: 0, hdf: 'kendin', alan: 1, st: 'guc', hsr: [2, 6], cd: 2, sv: 1 },
    { id: 'infaz', ad: 'İnfaz', ac: '2d8 hasar; canı %40 altındaysa üç kat.', men: 1, hdf: 'dusman', st: 'guc', hsr: [2, 8], infaz: 3, cd: 3, sv: 1 },
    { id: 'korkut', ad: 'Korkut', ac: '2 altıgen içindeki düşmanlar 2 tur korkar (saldırı −4).', men: 0, hdf: 'kendin', alan: 2, dur: 'korku:2', cd: 4, sv: 2 },
    { id: 'bedel', ad: 'Kan Bedeli', ac: '5 can feda et, bu tur 2 eylem kazan.', men: 0, hdf: 'kendin', bedel: 5, destek: 'eyl2', cd: 4, sv: 3 },
    { id: 'hukum', ad: 'Hüküm', ac: '5d8 yıkıcı hasar.', men: 1, hdf: 'dusman', st: 'guc', hsr: [5, 8], cd: 7, sv: 5 }] },
  agitci: { ad: 'Ağıtçı', model: 'agitci', renk: '#8d62a8', slogan: 'Sesiyle ölüyü ağlatır, diriyi kaldırır.', can: 23, st: { guc: 0, cev: 1, akl: 3, ira: 3 }, silah: 'yaykemence', zirh: 'yas', sir: 'Bir ağıtı hiç bitirmedin. Bitirirsen kimin öleceğini biliyorsun.', y: [
    { id: 'agit', ad: 'Ağıt', ac: '4 menzil, 2d6 hasar ve 2 tur korku.', men: 4, hdf: 'dusman', st: 'ira', hsr: [2, 6], dur: 'korku:2', cd: 2, sv: 1 },
    { id: 'turku', ad: 'Cesaret Türküsü', ac: '3 altıgen içindeki dostlar 2 tur +2 isabet ve +3 hasar.', men: 0, hdf: 'kendin', alanDost: 3, dostDur: 'cosku:2', cd: 4, sv: 1 },
    { id: 'ninni', ad: 'Ninni', ac: '4 menzildeki düşmanı 2 tur uyutur.', men: 4, hdf: 'dusman', st: 'akl', dur: 'sersem:2', cd: 4, sv: 2 },
    { id: 'ruhcagri', ad: 'Ruh Çağrısı', ac: '4 altıgen içindeki dostlara 9 can, arındırır.', men: 0, hdf: 'kendin', alanDost: 4, sifa: 9, arin: 1, cd: 4, sv: 3 },
    { id: 'feryat', ad: 'Yas Feryadı', ac: '3 altıgen içindeki tüm düşmanlara 4d6.', men: 0, hdf: 'kendin', alan: 3, st: 'ira', hsr: [4, 6], cd: 7, sv: 5 }] },
  simyaci: { ad: 'Simyacı', model: 'simyaci', renk: '#7fae4a', slogan: 'Zehirle ilaç arasındaki fark, elinin titremesidir.', can: 25, st: { guc: 0, cev: 2, akl: 4, ira: 0 }, silah: 'nester', zirh: 'deri', sir: 'Köyün suyuna o karışımı sen döktün. İyi niyetliydin.', y: [
    { id: 'asit', ad: 'Asit Şişesi', ac: '3 menzilde 1 altıgen yarıçaplı alana 2d6, zırhı 3 tur eritir.', men: 3, hdf: 'alan', alan: 1, st: 'akl', hsr: [2, 6], dur: 'erime:3', cd: 2, sv: 1 },
    { id: 'merhem', ad: 'Merhem', ac: '2 menzildeki dosta 9 can, arındırır.', men: 2, hdf: 'dost', sifa: 9, arin: 1, cd: 2, sv: 1 },
    { id: 'duman', ad: 'Duman Perdesi', ac: '2 altıgen içindeki dostlara 2 tur +4 savunma.', men: 0, hdf: 'kendin', alanDost: 2, dostDur: 'siper:2', cd: 4, sv: 2 },
    { id: 'patlayici', ad: 'Cehennem Fıçısı', ac: '3 menzilde 1 altıgen alana 3d8 ve 3 tur yanma.', men: 3, hdf: 'alan', alan: 1, st: 'akl', hsr: [3, 8], dur: 'yanma:3', cd: 5, sv: 3 },
    { id: 'oz', ad: 'Öz Çevrimi', ac: '2 kül at, 12 can kazan, tüm yetenekleri yenile.', men: 0, hdf: 'kendin', sifa: 12, kul: -2, yenile: 1, cd: 9, sv: 5 }] },
};
// tur: silah(hsr,st,men,bon) zirh(sav) tilsim(bonus) sarf(e) gorev ; nd: 0 siradan 1 iyi 2 nadir 3 efsane
export const ESYA = {
  kurek: { ad: 'Mezarcı Küreği', m: 'i_kurek', tur: 'silah', hsr: [1, 8], st: 'guc', men: 1, dg: 8, nd: 0, ac: 'Bin mezar kazdı. Birini iki kere.' },
  sirik: { ad: 'Fener Sırığı', m: 'i_fener', tur: 'silah', hsr: [1, 6], st: 'ira', men: 2, dg: 8, nd: 0, ac: 'Alevi rüzgâra değil, korkuya karşı titrer.' },
  kisayay: { ad: 'Karaağaç Yayı', m: 'i_yay', tur: 'silah', hsr: [1, 6], st: 'cev', men: 4, dg: 8, nd: 0, ac: 'Kirişi saçtan örülmüş. Kimin saçı, sorma.' },
  balta: { ad: 'Hüküm Baltası', m: 'i_balta', tur: 'silah', hsr: [1, 10], st: 'guc', men: 1, dg: 8, nd: 0, ac: 'Sapında 41 çentik.' },
  yaykemence: { ad: 'Yas Kemençesi', m: 'i_kemence', tur: 'silah', hsr: [1, 6], st: 'ira', men: 3, dg: 8, nd: 0, ac: 'Üç teli var; dördüncüsünü duyanlar oldu.' },
  nester: { ad: 'Simyacı Neşteri', m: 'i_hancer', tur: 'silah', hsr: [1, 6], st: 'akl', men: 2, dg: 8, nd: 0, ac: 'Fırlatılır, geri döner, temizlenmez.' },
  kilic: { ad: 'Paslı Er Kılıcı', m: 'i_kilic', tur: 'silah', hsr: [1, 8], st: 'guc', men: 1, bon: 1, dg: 18, nd: 0, ton: '#b08a70', ac: 'Sahibi hâlâ arıyor.' },
  gumus: { ad: 'Gümüş Hançer', m: 'i_hancer', tur: 'silah', hsr: [2, 4], st: 'cev', men: 1, bon: 2, hortlak: 4, dg: 40, nd: 1, ac: 'Hortlaklara +4 hasar.' },
  topuz: { ad: 'Dikenli Topuz', m: 'i_topuz', tur: 'silah', hsr: [2, 6], st: 'guc', men: 1, bon: 1, dg: 45, nd: 1, ac: 'Zarafet beklemeyin.' },
  uzunyay: { ad: 'Darağacı Yayı', m: 'i_yay', tur: 'silah', hsr: [2, 6], st: 'cev', men: 5, bon: 1, dg: 55, nd: 1, ton: '#8f7a78', ac: 'Kemeri darağacından yontuldu.' },
  asa: { ad: 'Kök Asa', m: 'i_asa', tur: 'silah', hsr: [2, 6], st: 'akl', men: 3, bon: 1, dg: 55, nd: 1, ac: 'Toprağa saplarsan filizlenir. Saplama.' },
  buhurdan: { ad: 'Şapel Çıngırağı', m: 'i_cingirak', tur: 'silah', hsr: [2, 6], st: 'ira', men: 3, bon: 1, dg: 55, nd: 1, ac: 'Büyük Çan\'dan önce döküldü; ona hiç boyun eğmedi.' },
  kizilkilic: { ad: 'Kor Damarlı Kılıç', m: 'i_kilic', tur: 'silah', hsr: [2, 8], st: 'guc', men: 1, bon: 3, dg: 120, nd: 2, ton: '#ff8a66', ac: 'Kınına konmaz; kını yanar.' },
  tuzasa: { ad: 'Kraliçenin Asası', m: 'i_asa', tur: 'silah', hsr: [2, 8], st: 'akl', men: 4, bon: 3, dg: 130, nd: 2, ton: '#d8ecff', ac: 'Dokunduğu göz yaşarmaz bir daha.' },
  kokyay: { ad: 'Dal Ana\'nın Kaburgası', m: 'i_yay', tur: 'silah', hsr: [2, 8], st: 'cev', men: 5, bon: 3, dg: 130, nd: 2, ton: '#c98b5a', ac: 'Gerildiğinde bir kadın iç geçirir.' },
  yutanfener: { ad: 'Dip Feneri', m: 'i_fener', tur: 'silah', hsr: [2, 8], st: 'ira', men: 4, bon: 3, dg: 130, nd: 2, ton: '#a8ffd8', ac: 'Bataklığın dibinde kırk yıl yandı.' },
  deri: { ad: 'Yolcu Derisi', m: 'i_zirh', tur: 'zirh', sav: 1, dg: 8, nd: 0, ton: '#c9a07c', ac: 'Yağmur geçirmez, ok geçirir.' },
  onluk: { ad: 'Cellat Önlüğü', m: 'i_zirh', tur: 'zirh', sav: 1, dg: 8, nd: 0, ton: '#b07a6a', ac: 'Lekeleri çıkmaz.' },
  yas: { ad: 'Yas Örtüsü', m: 'i_zirh', tur: 'zirh', sav: 1, dg: 8, nd: 0, ton: '#a890c0', ac: 'Rüzgârsız da dalgalanır.' },
  zincir: { ad: 'Zincir Gömlek', m: 'i_zirh', tur: 'zirh', sav: 3, dg: 40, nd: 1, ac: 'Halkaları tek tek dua ile kapatılmış.' },
  plaka: { ad: 'Boş Şövalyenin Zırhı', m: 'i_zirh', tur: 'zirh', sav: 5, dg: 110, nd: 2, ton: '#a9c4e8', ac: 'İçinde biri varmış gibi ılık.' },
  kalkan: { ad: 'Köprü Kalkanı', m: 'i_kalkan', tur: 'tilsim', bon: { sav: 2 }, dg: 35, nd: 1, ac: '+2 savunma.' },
  migfer: { ad: 'Gözcü Miğferi', m: 'i_migfer', tur: 'tilsim', bon: { sav: 1, can: 6 }, dg: 40, nd: 1, ac: '+1 savunma, +6 can.' },
  yuzuk: { ad: 'Dul Yüzüğü', m: 'i_yuzuk', tur: 'tilsim', bon: { ira: 1, akl: 1 }, dg: 45, nd: 1, ac: '+1 İrade, +1 Akıl.' },
  muska: { ad: 'Üçgen Muska', m: 'i_muska', tur: 'tilsim', bon: { ira: 1, can: 4 }, dg: 30, nd: 1, ac: '+1 İrade, +4 can.' },
  kargatirnak: { ad: 'Karga Tırnağı', m: 'i_muska', tur: 'tilsim', bon: { cev: 1, hiz: 2 }, dg: 40, nd: 1, ton: '#99a6c4', ac: '+1 Çeviklik, +2 hareket.' },
  devdisi: { ad: 'Dev Dişi', m: 'i_muska', tur: 'tilsim', bon: { guc: 2 }, dg: 60, nd: 2, ton: '#ffd9a0', ac: '+2 Güç.' },
  lanetmuska: { ad: 'Ağlayan Muska', m: 'i_muska', tur: 'tilsim', bon: { guc: 2, akl: 2, sav: -2 }, dg: 20, nd: 2, ton: '#ff7a7a', ac: '+2 Güç, +2 Akıl, −2 savunma. Geceleri ağlar.' },
  tac: { ad: 'Tuz Tacı', m: 'i_yuzuk', tur: 'tilsim', bon: { akl: 2, ira: 2 }, dg: 140, nd: 3, ton: '#cfe4ff', ac: '+2 Akıl, +2 İrade.' },
  ikizkalp: { ad: 'İkiz Kalp', m: 'i_ruh_sise', tur: 'tilsim', bon: { can: 14, ira: 1 }, dg: 140, nd: 3, ac: '+14 can, +1 İrade. İki kere atar.' },
  gozcualevi: { ad: 'Gözcü Alevi', m: 'i_fener', tur: 'tilsim', bon: { gorus: 1, cev: 1, ira: 1 }, dg: 90, nd: 2, ac: '+1 görüş, +1 Çeviklik, +1 İrade.' },
  iksir: { ad: 'Kan İksiri', m: 'i_iksir', tur: 'sarf', e: 'can14', dg: 10, nd: 0, ac: '14 can verir.' },
  ruhsise: { ad: 'Ruh Şişesi', m: 'i_ruh_sise', tur: 'sarf', e: 'can8 kul-2', dg: 18, nd: 1, ac: '8 can verir, 2 kül siler.' },
  zehirsise: { ad: 'Yeşil Ateş', m: 'i_zehir', tur: 'sarf', at: { men: 3, alan: 1, hsr: [3, 6], dur: 'zehir:3' }, dg: 14, nd: 0, ac: '3 menzilde alana 3d6 ve zehir.' },
  ekmek: { ad: 'Kara Ekmek', m: 'i_ekmek', tur: 'sarf', e: 'can6 hrk4', dg: 5, nd: 0, ac: '6 can ve +4 hareket.' },
  harita: { ad: 'Yırtık Harita', m: 'i_harita', tur: 'sarf', e: 'gor7', dg: 12, nd: 0, ac: '7 altıgenlik alanı açar.' },
  tuzkese: { ad: 'Tuz Kesesi', m: 'i_kese', tur: 'sarf', e: 'dur:siper:3', dg: 8, nd: 0, ton: '#f4f0ea', ac: '3 tur +4 savunma.' },
  dil1: { ad: 'Çan Dilinin Halkası', m: 'i_dil1', tur: 'gorev', nd: 3, ac: 'Dal Ana\'nın bağrından. Avucunda uğulduyor.' },
  dil2: { ad: 'Çan Dilinin Gövdesi', m: 'i_dil2', tur: 'gorev', nd: 3, ac: 'Yutan\'ın midesinden. Hâlâ ıslak.' },
  dil3: { ad: 'Çan Dilinin Topuzu', m: 'i_dil3', tur: 'gorev', nd: 3, ac: 'Tuz Kraliçesi\'nin tahtından. Ağırlığı değişiyor.' },
  candili: { ad: 'Çan Dili', m: 'i_dil3', tur: 'gorev', nd: 3, ton: '#ff9a80', ac: 'Bütün. Çan\'ı susturabilecek ya da son kez çaldırabilecek tek şey.' },
  cicek: { ad: 'Ay Çiçeği', m: 'i_cicek', tur: 'gorev', nd: 1, ac: 'Yalnız mezar taşlarının gölgesinde açar.' },
  cevher: { ad: 'Ağlayan Cevher', m: 'tuz_kristal', tur: 'gorev', nd: 1, ton: '#ff9080', ac: 'Kazma vurunca inleyen demir.' },
  sandikanahtar: { ad: 'Kilise Anahtarı', m: 'i_anahtar', tur: 'gorev', nd: 1, ac: 'Şapelin altındaki kapıya ait.' },
  yasakkitap: { ad: 'Çanın Gerçek Adı', m: 'i_kitap', tur: 'gorev', nd: 2, ac: 'Sayfaları soğuk. Okudukça isimler siliniyor.' },
  paket: { ad: 'Mühürlü Paket', m: 'i_kese', tur: 'gorev', nd: 1, ac: '"Açma" yazıyor. İçinden tıkırtı geliyor.' },
  kemenceeski: { ad: 'Batık Kemençe', m: 'i_kemence', tur: 'gorev', nd: 1, ton: '#9fc0b0', ac: 'Suyun altında bile akordu bozulmamış.' },
  kafatasi: { ad: 'Konuşan Kafatası', m: 'i_kafatasi', tur: 'gorev', nd: 2, ac: 'Fısıltısı hep yarım cümle.' },
  sogukfener: { ad: 'Soğuk Fener', m: 'i_fener', tur: 'gorev', nd: 2, ton: '#9ad6ff', ac: 'Alevi üşütür. Yutan bu ışığı sever.' },
};
// sav: vurulma esigi, atk: isabet, hsr, hiz, men, ozel etiketler
export const DUSMAN = {
  kul_kurdu: { ad: 'Kül Kurdu', can: 13, sav: 11, atk: 3, hsr: [1, 6], hiz: 4, xp: 12, al: 4, oz: 'Sürüyle +2 isabet', suru: 1 },
  iskelet: { ad: 'Kemik Er', can: 15, sav: 12, atk: 3, hsr: [1, 8], hiz: 2, xp: 14, al: 5, hortlak: 1 },
  asilmis: { ad: 'Asılmış', can: 20, sav: 10, atk: 4, hsr: [1, 8], hiz: 2, xp: 16, al: 4, hortlak: 1, dur: 'mihli:1' },
  haydut: { ad: 'Yol Kesen', can: 16, sav: 13, atk: 4, hsr: [1, 8], hiz: 3, xp: 15, al: 12, cal: 1 },
  can_rahibi: { ad: 'Çan Rahibi', can: 18, sav: 12, atk: 4, hsr: [1, 8], hiz: 2, men: 3, xp: 20, al: 9, dur: 'korku:2' },
  mezar_gulu: { ad: 'Mezar Gulyabanisi', can: 22, sav: 12, atk: 5, hsr: [2, 4], hiz: 3, xp: 20, al: 5, hortlak: 1, dur: 'zehir:2' },
  yarasa: { ad: 'Çatı Yarasası', can: 11, sav: 14, atk: 4, hsr: [1, 6], hiz: 5, xp: 12, al: 2, ucar: 1, vampir: 1 },
  orumcek: { ad: 'Mezar Örümceği', can: 17, sav: 12, atk: 4, hsr: [1, 6], hiz: 3, xp: 16, al: 3, dur: 'zehir:3' },
  camur_suruk: { ad: 'Çamur Sürüngeni', can: 26, sav: 9, atk: 4, hsr: [1, 10], hiz: 2, xp: 18, al: 6, dur: 'mihli:1' },
  suluk: { ad: 'Kuyu Sülüğü', can: 18, sav: 11, atk: 4, hsr: [1, 8], hiz: 2, xp: 16, al: 2, vampir: 1 },
  bataklik_cadisi: { ad: 'Saz Cadısı', can: 24, sav: 12, atk: 5, hsr: [2, 6], hiz: 2, men: 4, xp: 30, al: 14, dur: 'zehir:2' },
  hayalet: { ad: 'Kafesli Hayalet', can: 17, sav: 14, atk: 5, hsr: [1, 8], hiz: 3, xp: 20, al: 4, hortlak: 1, ucar: 1, dur: 'korku:2' },
  bos_zirh: { ad: 'Boş Zırh', can: 30, sav: 15, atk: 5, hsr: [1, 10], hiz: 2, xp: 28, al: 12, hortlak: 1 },
  tuz_heykeli: { ad: 'Tuz Heykeli', can: 28, sav: 13, atk: 4, hsr: [2, 6], hiz: 1, xp: 24, al: 8 },
  dev: { ad: 'Tek Boynuz Dev', can: 52, sav: 12, atk: 6, hsr: [2, 8], hiz: 2, xp: 50, al: 25, ol: 1.05 },
  buz_iti: { ad: 'Ayaz İti', can: 27, sav: 13, atk: 5, hsr: [2, 6], hiz: 4, xp: 26, al: 6, dur: 'mihli:1' },
  boss_dalana: { ad: 'Dal Ana', can: 105, sav: 13, atk: 6, hsr: [2, 8], hiz: 1, men: 2, xp: 140, al: 60, boss: 1, cagir: 'asilmis', ol: 1.15, dur: 'mihli:1', un: 'Dallarında kırk urgan, kırkı da dolu.' },
  boss_yutan: { ad: 'Yutan', can: 120, sav: 12, atk: 6, hsr: [2, 10], hiz: 2, xp: 140, al: 60, boss: 1, cagir: 'suluk', ol: 1.1, dur: 'zehir:3', un: 'Bataklık onun ağzıdır; ada sandığın, dişi.' },
  boss_tuzkralice: { ad: 'Tuz Kraliçesi', can: 100, sav: 14, atk: 7, hsr: [2, 8], hiz: 1, men: 4, xp: 140, al: 70, boss: 1, cagir: 'tuz_heykeli', ol: 1.1, dur: 'sersem:1', un: 'Son gözyaşını dökeli üç yüz yıl oldu.' },
  boss_zangoc: { ad: 'Zangoç', can: 190, sav: 14, atk: 8, hsr: [3, 8], hiz: 2, men: 2, xp: 400, al: 0, boss: 2, cagir: 'can_rahibi', ol: 1.2, dur: 'korku:2', un: 'Çanı o çalmıyor. Çan onu çalıyor.' },
};
export const BIYOM_DUSMAN = { ot: ['kul_kurdu', 'haydut', 'iskelet'], kul: ['kul_kurdu', 'iskelet', 'mezar_gulu', 'haydut'], orman: ['asilmis', 'orumcek', 'yarasa', 'kul_kurdu'], batak: ['suluk', 'camur_suruk', 'bataklik_cadisi', 'yarasa'], tuz: ['tuz_heykeli', 'hayalet', 'iskelet', 'bos_zirh'], dag: ['buz_iti', 'yarasa', 'dev', 'haydut'], kar: ['buz_iti', 'dev', 'hayalet'], kizil: ['can_rahibi', 'bos_zirh', 'mezar_gulu', 'hayalet'] };
// Yerler: s,t = sutun,satir (yaklasik); m model; o olcek; cev cevre dekoru
export const YER = {
  muhtar: { ad: 'Muhtar Nine\'nin Evi', m: 'ev2', s: 17, t: 19 }, han: { ad: 'Kör Karga Hanı', m: 'han', s: 15, t: 20, o: 1.15 }, demirci: { ad: 'Örsün Başı', m: 'demirci', s: 19, t: 20 },
  sapel: { ad: 'Sessiz Şapel', m: 'sapel', s: 18, t: 17, o: 1.1 }, mezarlik: { ad: 'Külköy Mezarlığı', m: 'mezar1', s: 20, t: 16, cev: 'mezar' }, degirmen: { ad: 'Kemik Değirmeni', m: 'degirmen', s: 12, t: 18, o: 1.15 },
  kuyu: { ad: 'Fısıldayan Kuyu', m: 'kuyu', s: 16, t: 17 }, pazar: { ad: 'Kör Pazar', m: 'tezgah', s: 17, t: 21 },
  dikilitas: { ad: 'Yazılı Taş', m: 'dikilitas', s: 17, t: 11 }, daragaci: { ad: 'Darağacı Tepesi', m: 'daragaci', s: 13, t: 13 }, kervan: { ad: 'Devrik Kervan', m: 'araba', s: 21, t: 13 }, konak: { ad: 'Yolcu Ateşi', m: 'kamp', s: 16, t: 14, cev: 'kamp' },
  kulube: { ad: 'Ormancı Kulübesi', m: 'ev1', s: 8, t: 15 }, dilek: { ad: 'Dilek Ağacı', m: 'dilek_agaci', s: 6, t: 12, o: 1.1 }, kafes: { ad: 'Kafesli Açıklık', m: 'kafes', s: 3, t: 14 }, karaagac: { ad: 'Kara Ağaç', m: 'kara_agac', s: 4, t: 10, o: 1.4, boss: 'boss_dalana' }, kurtini: { ad: 'Kurt İni', m: 'kaya_buyuk', s: 9, t: 11 },
  iskele: { ad: 'Sarı İbo\'nun İskelesi', m: 'kayik', s: 23, t: 19 }, cadi: { ad: 'Sazdan Ev', m: 'ev1', s: 29, t: 21 }, kafatasi: { ad: 'Devin Kafası', m: 'dev_kafatasi', s: 25, t: 22, o: 1.05 }, batiksapel: { ad: 'Batık Şapel', m: 'sapel', s: 30, t: 18, bat: .3 }, kalp: { ad: 'Bataklığın Kalbi', m: 'saz', s: 27, t: 18, boss: 'boss_yutan' },
  ayna: { ad: 'Kara Ayna', m: 'ayna', s: 24, t: 10, o: 1.1 }, kutuphane: { ad: 'Tuzlu Kitaplık', m: 'sutun', s: 27, t: 12, cev: 'sutun' }, saray: { ad: 'Kraliçenin Avlusu', m: 'sutun', s: 30, t: 8, cev: 'sutun', boss: 'boss_tuzkralice' }, bahce: { ad: 'Heykel Bahçesi', m: 'heykel', s: 26, t: 7, cev: 'heykel' }, sarnic: { ad: 'Kör Sarnıç', m: 'kuyu', s: 31, t: 12 },
  maden: { ad: 'Ağlayan Maden', m: 'maden', s: 11, t: 7, o: 1.1 }, gozcu: { ad: 'Gözcü Kulesi', m: 'kule_yikik', s: 5, t: 5, o: 1.15 }, manastir: { ad: 'Ayaz Manastırı', m: 'sapel', s: 9, t: 3 }, dokumhane: { ad: 'Eski Dökümhane', m: 'demirci', s: 13, t: 4, o: 1.1 },
  sunak: { ad: 'Kan Sunağı', m: 'sunak', s: 22, t: 4 }, dusencan: { ad: 'Düşen Çan', m: 'buyuk_can', s: 16, t: 6, o: 1.1 }, kule: { ad: 'Çan Kulesi', m: 'can_kulesi', s: 19, t: 2, o: 1.25, boss: 'boss_zangoc' },
};
// Gorevler: as = asama metinleri (1'den baslar), yer = asamanin hedef yeri
export const GOREV = {
  ana: { ad: 'Çanın Dili', tur: 'Ana görev', as: ['', 'Çan Dili\'nin üç parçasını bul: Asılı Orman, Kemik Bataklığı, Tuz Harabeleri.', 'Üç parça tamam. Kır Dağ\'daki Eski Dökümhane\'de Çan Dili\'ni birleştir.', 'Çan Kulesi\'ne çık. Zangoç\'u durdur.', 'Çan sustu.'], yer: ['', '', 'dokumhane', 'kule', ''] },
  dalana: { ad: 'Kırk Urgan', tur: 'Ana görev · Orman', as: ['', 'Ormancı Kulübesi\'nde Dal Ana\'yı bilen birini bul.', 'Kara Ağaç\'a git ve Dal Ana\'yla yüzleş.', 'Dal Ana artık ağlamıyor.'], yer: ['', 'kulube', 'karaagac', ''] },
  yutan: { ad: 'Bataklığın Ağzı', tur: 'Ana görev · Bataklık', as: ['', 'Sarı İbo\'yu iskelesinde bul.', 'Devin Kafası\'nın içindeki Soğuk Fener\'i al.', 'Soğuk Fener\'i Bataklığın Kalbi\'nde yak.', 'Yutan boğuldu.'], yer: ['', 'iskele', 'kafatasi', 'kalp', ''] },
  kralice: { ad: 'Son Gözyaşı', tur: 'Ana görev · Harabeler', as: ['', 'Kara Ayna\'nın bilmecelerini çöz.', 'Kraliçenin Avlusu\'na gir.', 'Kraliçe çözüldü.'], yer: ['', 'ayna', 'saray', ''] },
  degirmen: { ad: 'Değirmende Öğütülen', tur: 'Gizem', as: ['', 'Değirmenin geceleri neyi öğüttüğünü öğren.', 'Değirmencinin sırrı mezarlıkta gömülü. Oraya bak.', 'Değirmene dön ve kararını ver.', 'Değirmen durdu.'], yer: ['', 'degirmen', 'mezarlik', 'degirmen', ''] },
  cocuk: { ad: 'Kafesteki Çocuk', tur: 'Kurtarma · süreli', sure: 16, as: ['', 'Kayıp çocuk Asılı Orman\'da. Süre dolmadan Kafesli Açıklık\'a yetiş.', 'Çocuğu Muhtar Nine\'ye sağ götür. Onu taşıyana pusu kurulabilir.', 'Çocuk evinde.'], yer: ['', 'kafes', 'muhtar', ''] },
  kurtlar: { ad: 'Külden Sürü', tur: 'Av', say: 'kul_kurdu', n: 5, as: ['', '5 Kül Kurdu avla.', 'Han\'a dön, ödülü al.', 'Sürü dağıldı.'], yer: ['', '', 'han', ''] },
  kurtana: { ad: 'Külyele', tur: 'Seçkin av', as: ['', 'Kurt İni\'ndeki sürü anasını, Külyele\'yi öldür.', 'Külyele artık uluyamaz.'], yer: ['', 'kurtini', ''] },
  isimler: { ad: 'İsimsiz Mezarlar', tur: 'Arayış', say: 'isim', n: 3, as: ['', 'Kül Ovası\'nda 3 kayıp künye bul.', 'Künyeleri Sessiz Şapel\'e götür.', 'Ölüler adlarıyla uyuyor.'], yer: ['', '', 'sapel', ''] },
  cevher: { ad: 'Ağlayan Demir', tur: 'Getir-götür', as: ['', 'Ağlayan Maden\'den cevher çıkar.', 'Cevheri demirciye götür.', 'Örs yeniden konuşuyor.'], yer: ['', 'maden', 'demirci', ''] },
  cicek: { ad: 'Ay Çiçeği', tur: 'Toplama · seçim', say: 'cicek', n: 3, as: ['', 'Bataklıkta 3 ay çiçeği topla.', 'Çiçekleri cadıya ya da şapele ver. İkisi de istiyor.', 'Çiçekler solmadı.'], yer: ['', '', 'cadi', ''] },
  kervan: { ad: 'Devrik Kervan', tur: 'İz sürme', say: 'iz', n: 3, as: ['', 'Haydutların 3 izini takip et.', 'İzler Yolcu Ateşi\'nde bitiyor. Haydutları bas.', 'Kervanın hesabı görüldü.'], yer: ['', '', 'konak', ''] },
  dava: { ad: 'Asılanın Davası', tur: 'Soruşturma', as: ['', 'Asılan adam suçsuz olduğunu söylüyor. Han\'da tanık ara.', 'Demircideki urganı incele.', 'Darağacı Tepesi\'nde katili söyle.', 'Dava kapandı.'], yer: ['', 'han', 'demirci', 'daragaci', ''] },
  ikiz: { ad: 'Aynadaki', tur: 'Düello', as: ['', 'Aynadan çıkan ikizini bul ve yen.', 'Artık tek kişisin. Muhtemelen.'], yer: ['', '', ''] },
  kitap: { ad: 'Çanın Gerçek Adı', tur: 'Yasak bilgi', as: ['', 'Tuzlu Kitaplık\'tan aldığın kitapla ne yapacağına karar ver: şapelde yak ya da Kan Sunağı\'nda oku.', 'Kitap artık kimsede değil.'], yer: ['', 'sapel', ''] },
  heykeller: { ad: 'Taş Kesilenler', tur: 'Kurtarma', as: ['', 'Heykelleri çözmek için Kör Sarnıç\'tan tatlı su getir.', 'Suyu Heykel Bahçesi\'ne götür.', 'Üç kişi evine dönüyor.'], yer: ['', 'sarnic', 'bahce', ''] },
  gozcu: { ad: 'Son Nöbet', tur: 'Savunma', as: ['', 'Gözcü Kulesi\'nin ateşini koru: 3 dalgaya dayan.', 'Ateş yeniden görünüyor.'], yer: ['', 'gozcu', ''] },
  tarikat: { ad: 'Çana Tapanlar', tur: 'Av', say: 'can_rahibi', n: 4, as: ['', '4 Çan Rahibi öldür.', 'Batık Şapel\'deki listeyi yok et.', 'Tarikat dağıldı.'], yer: ['', '', 'batiksapel', ''] },
  ayaz: { ad: 'Beyaz Ölüm', tur: 'Seçkin av', as: ['', 'Manastırın çevresinde dolaşan Ayazdiş\'i öldür.', 'Keşişler kapıyı açtı.'], yer: ['', 'manastir', ''] },
  kemence: { ad: 'Batık Kemençe', tur: 'Arayış', as: ['', 'Bataklıkta batan kemençeyi bul.', 'Kemençeyi Dilek Ağacı\'nda çal.', 'Ezgi tamamlandı.'], yer: ['', '', 'dilek', ''] },
  paket: { ad: 'Açma', tur: 'Teslimat · süreli', sure: 22, as: ['', 'Mühürlü paketi Eski Dökümhane\'ye yetiştir. Açma.', 'Paket yerinde.'], yer: ['', 'dokumhane', ''] },
  muskali: { ad: 'Ağlayan Muska', tur: 'Lanet', as: ['', 'Muskanın lanetini Kan Sunağı\'nda ya da Şapel\'de çöz.', 'Ağlama kesildi.'], yer: ['', 'sunak', ''] },
  dusencan: { ad: 'Küçük Kardeş', tur: 'Gizem', as: ['', 'Düşen Çan, büyük Çan\'ın kardeşi. Yazılı Taş\'taki ezgiyi öğren.', 'Ezgiyi Düşen Çan\'da çal.', 'Zangoç bu sesi duydu ve titredi.'], yer: ['', 'dikilitas', 'dusencan', ''] },
  kuyu: { ad: 'Kuyudaki Ses', tur: 'Gizem', as: ['', 'Kuyudaki ses üç dilek istiyor. İlkini verdin; geri dön.', 'Son dileğin bedelini öde.', 'Kuyu sustu.'], yer: ['', 'kuyu', 'kuyu', ''] },
  dev: { ad: 'Madendeki Dev', tur: 'Seçim', as: ['', 'Madendeki dev yalnız ekmek istiyor. Ona 2 kara ekmek götür ya da onu öldür.', 'Maden sessiz.'], yer: ['', 'maden', ''] },
  sir: { ad: 'Kendi Yükün', tur: 'Kişisel sır', as: ['', 'Geçmişin seni çağırıyor: Külköy Mezarlığı\'na git.', 'Yükünü bıraktın.'], yer: ['', 'mezarlik', ''] },
};
// Kart: b baslik, g portre modeli, m metin, mv: [[kosul, metin]...] ilk uyan ; s secenekler: y etiket, k kosul, bir: yalniz bir kez, z:[stat,zorluk], e etki, t sonuc, ke/kt basarisizlik
export const KART = {
  muhtar: { b: 'Muhtar Nine', g: 'npc_nine', m: '"Oturun. Ateş az ama yeter. Çan\'ın sesi bu gece daha yakındı, değil mi?"', mv: [['!g:ana', '"On iki kere çalarsa Zangoç iner," diyor nine, elleri titreyerek. "Dedem anlatırdı: Çan\'ın dilini üçe kırıp üç uğursuza yutturmuşlar ki bir daha çalmasın. Dilsiz çalıyor şimdi. Kendi kendine. Onu ancak kendi dili susturur."'], ['g:cocuk=2 eslik:cocuk', 'Çocuk sırtındaki battaniyeyi atıp nineye koşuyor. Nine bir şey diyemiyor. Yalnız başını eğiyor.']], s: [
    { y: 'Çan\'ı susturacağız.', k: '!g:ana', e: 'g:ana=1 g:dalana=1 g:yutan=1 g:kralice=1 xp15 h.esya:iksir', t: 'Nine hepinizin avucuna kırmızı bir şişe bırakıyor. "Orman batıda, bataklık doğuda, tuz kuzeydoğuda. Hangisi önce, siz bilirsiniz. Çan beklemez."' },
    { y: 'Torunun nerede, nine?', k: 'g:ana !g:cocuk', e: 'g:cocuk=1', t: '"Kuşburnu toplamaya gitti ormana. Üç gün oldu." Gözünü ateşten ayırmıyor. "Ormanda kafes varmış diyorlar."' },
    { y: 'Çocuğu teslim et', k: 'g:cocuk=2 eslik:cocuk', e: 'g:cocuk=3 eslik- xp45 esya:muska vurus-1 b:cocukkurtuldu', t: 'Nine boynundaki muskayı çıkarıp sana takıyor. O gece köyde ilk defa biri gülüyor. Çan bir süre susuyor.' },
    { y: 'Zangoç kim?', bir: 1, e: 'xp5', t: '"Eskiden iyi adamdı. Her ölü için bir kere çalardı çanı. Salgın yılında bin kere çaldı, durmadı. Sonra... sonra o çanı bırakamadı, çan da onu."' }] },
  han: { b: 'Kör Karga Hanı', g: 'han', m: 'Duman, ıslak yün ve ucuz şarap. Hancı bardağı silmiyor, yalnızca çeviriyor. Köşede biri zar sallıyor.', s: [
    { y: 'Bir oda tut (8 altın)', k: 'altin:8', e: 'altin-8 dinlen', t: 'Kapıyı sandalyeyle kapatıp uyuyorsun. Rüya yok. Bu, burada iyi bir şey.' },
    { y: 'Kurt ilanını al', k: '!g:kurtlar', e: 'g:kurtlar=1', t: 'İlan bıçakla çakılmış: "BEŞ KUYRUK, KIRK ALTIN." Altında kurumuş bir pençe izi.' },
    { y: 'Beş kuyruğu masaya at', k: 'g:kurtlar=2', e: 'g:kurtlar=3 altin40 xp30 g:kurtana=1', t: 'Hancı sayıyor. "Beş. Ama anaları duruyor. Külyele derler. O kuyruğu getirene para değil, saygı veririm."' },
    { y: 'Asılan adamı sor', k: 'g:dava=1', z: ['akl', 12], e: 'g:dava=2 xp15 b:ipucu1', t: 'Sarhoş bir çoban eğiliyor: "O gece değirmenciyi gördüm. Ellerinde yeni urgan vardı. Köyde yeni urgan satan bir demirci."', ke: 'g:dava=2 altin-5', kt: 'Bardaklar susuyor. İçki ısmarlamadan kimse konuşmuyor. Sonunda biri "Urganı kim satar? Demirci" diye mırıldanıyor.' },
    { y: 'Zar at: 10 altına barbut', k: 'altin:10', e: 'barbut10' },
    { y: 'Köşedeki paketçiyle konuş', k: '!g:paket', e: 'g:paket=1 esya:paket', t: 'Kapüşonunun altında yüzü yok gibi. "Dağdaki dökümhaneye. Yirmi iki gün değil, yirmi iki tur. Açma. Açarsan bilirim."' },
    { y: 'Hancının derdini dinle', k: '!g:kemence sev:2', e: 'g:kemence=1 jeton:kemence:1:batak:kemence', t: '"Karım kemençe çalardı. Kayıkla geçerken bataklık aldı ikisini de. Karımı istemiyorum, o huzurlu. Kemençesini bulun. Dilek Ağacı\'nda bir kere çalınsın yeter."' }] },
  demirci: { b: 'Örsün Başı', g: 'demirci', m: 'Demirci dilsiz ama çekici konuşkan. Duvarda satılık silahlar, tezgâhta yarım kalmış bir çan.', s: [
    { y: 'Mallara bak', e: 'dukkan:demirci' },
    { y: 'Silahını biletip güçlendir (25 altın)', k: 'altin:25', e: 'altin-25 bile', t: 'Kıvılcımlar havada bir an asılı kalıyor. Silahın daha ağır değil, daha istekli.' },
    { y: 'Eli niye boş, sor', k: '!g:cevher', e: 'g:cevher=1', t: 'Kömürle yere çiziyor: bir dağ, bir ağız, ağlayan bir göz. "MADEN" yazıyor altına. Demir istiyor.' },
    { y: 'Cevheri ver', k: 'g:cevher=2 esya:cevher', e: 'al:cevher g:cevher=3 xp40 esya:kizilkilic', t: 'Üç gün üç gece dövüyor, sen gözünü kırpana kadar. Kılıcın damarlarında kor akıyor.' },
    { y: 'Urganı incele', k: 'g:dava=2', z: ['akl', 13], e: 'g:dava=3 xp15 b:ipucu2', t: 'Düğüm solak düğümü. Demirci sağ elini kullanıyor. Parmağıyla değirmeni gösteriyor: değirmenci solak.', ke: 'g:dava=3', kt: 'Urgan urgandır. Demirci omuz silkiyor ama gözlerini kaçırmıyor.' }] },
  sapel: { b: 'Sessiz Şapel', g: 'npc_rahip', m: '"Çanımızı biz indirdik," diyor rahip. "Artık yalnız içimizden çalıyoruz."', s: [
    { y: 'Dua et', bir: 1, z: ['ira', 11], e: 'kul-2 can8 xp10', t: 'Bir an için dışarıdaki Çan\'ı duymuyorsun.', ke: 'kul1', kt: 'Dua ederken başka biri de aynı kelimeleri söylüyor. Senden yarım nefes önce.' },
    { y: 'Arın (15 altın bağış)', k: 'altin:15 kul:1', e: 'altin-15 kul-3', t: 'Rahip alnına ılık kül sürüp siliyor. Bir kısmı gidiyor.' },
    { y: 'Yardım teklif et', k: '!g:isimler', e: 'g:isimler=1 jeton:isim:3:kul:isimler', t: '"Ovada adsız yatanlar var. Künyelerini getirin, adlarıyla gömeyim. Adı olan ölü kalkmaz."' },
    { y: 'Künyeleri ver', k: 'g:isimler=2', e: 'g:isimler=3 xp45 esya:gumus vurus-1', t: 'Rahip üç ismi yüksek sesle okuyor. Dışarıda rüzgâr diniyor. "Bunu alın," diyor, "hortlak gümüşü sevmez."' },
    { y: 'Yasak kitabı yak', k: 'g:kitap=1 esya:yasakkitap', e: 'al:yasakkitap g:kitap=2 xp50 kul-3 esya:buhurdan', t: 'Kitap yanarken bir isim haykırıyor. Kimse duymamış gibi yapıyor. Rahip size eski çıngırağı veriyor.' },
    { y: 'Muskanın lanetini çöz', k: 'g:muskali=1 esya:lanetmuska', z: ['ira', 14], e: 'al:lanetmuska g:muskali=2 xp40 esya:yuzuk', t: 'Muskanın içinden bir süt dişi düşüyor. Ağlama kesiliyor. Diş bir yüzüğe sarılıymış.', ke: 'can-6', kt: 'Muska eline yapışıyor ve daha yüksek sesle ağlıyor. Yeniden denemek gerek.' },
    { y: 'Ay çiçeklerini hastalara ver', k: 'g:cicek=2', e: 'g:cicek=3 xp45 h.can12 kul-1 b:cicekrahip', t: 'Şapelin bodrumundaki öksürükler bir bir kesiliyor. Sabaha kimse ölmemiş.' }] },
  mezarlik: { b: 'Külköy Mezarlığı', g: 'mezar1', m: 'Taşların yarısı isimsiz, yarısı yanlış isimli. Toprak yumuşak. Fazla yumuşak.', s: [
    { y: 'Değirmencinin karısının mezarını aç', k: 'g:degirmen=2', z: ['guc', 11], e: 'g:degirmen=3 xp20 b:bosmezar', t: 'Tabut boş. İçinde yalnız un var. İncecik, beyaz, ılık un.', ke: 'g:degirmen=3 savas:mezar_gulu', kt: 'Tabut boş değilmiş. İçindeki de aç.' },
    { y: 'Yüzleş: "Diri gömdüğün hâlâ tırmalıyor"', k: 'g:sir=1 sinif:mezarci', z: ['ira', 13], e: 'g:sir=2 xp60 st:guc1 kul-2', t: 'Kazıyorsun. İçeride iskelet, elinde senin düğmen. Özür diliyorsun. Tırmalama duruyor. Güç +1.', ke: 'can-6 savas:asilmis', kt: 'Kapağı o açıyor.' },
    { y: 'Yüzleş: "Kardeşinin son nefesi"', k: 'g:sir=1 sinif:fenerci', z: ['ira', 13], e: 'g:sir=2 xp60 st:ira1 kul-2', t: 'Fenerin kapağını açıyorsun. Alev çıkmıyor. "Kalmayı ben istedim," diyor. İrade +1.', ke: 'can-6 dur:korku:3', kt: 'Alev bir an sönüyor. Karanlık adını biliyor.' },
    { y: 'Yüzleş: "Karga kimin adını söylüyor?"', k: 'g:sir=1 sinif:kargaci', z: ['akl', 13], e: 'g:sir=2 xp60 st:cev1 kul-2', t: 'Taşta senin adın var, bugünün tarihi değil. Karga taşı gagalayıp tarihi siliyor. Çeviklik +1.', ke: 'can-6 savas:yarasa,yarasa', kt: 'Karga haykırıyor. Başka kanatlar cevap veriyor.' },
    { y: 'Yüzleş: "Masumun başı"', k: 'g:sir=1 sinif:cellat', z: ['ira', 13], e: 'g:sir=2 xp60 st:guc1 kul-2', t: 'Mezarına baltanı bırakıyorsun. Toprak onu geri veriyor. Affedilmiş değilsin, ama görevlisin. Güç +1.', ke: 'can-6 savas:iskelet,iskelet', kt: 'Başsız bir beden doğruluyor. Sana teşekkür etmiyor.' },
    { y: 'Yüzleş: "Bitmeyen ağıt"', k: 'g:sir=1 sinif:agitci', z: ['ira', 13], e: 'g:sir=2 xp60 st:ira1 kul-2', t: 'Ağıtın son dizesini söylüyorsun. Ölen kimse olmuyor. Ölmesi gereken yıllar önce ölmüş. İrade +1.', ke: 'can-6 dur:korku:3', kt: 'Son hecede sesin kesiliyor. Biri senin yerine tamamlıyor.' },
    { y: 'Yüzleş: "Köyün suyu"', k: 'g:sir=1 sinif:simyaci', z: ['akl', 13], e: 'g:sir=2 xp60 st:akl1 kul-2', t: 'On yedi mezar. Her birine doğru karışımı döküyorsun. Geç ama doğru. Akıl +1.', ke: 'can-6 dur:zehir:3', kt: 'Toprak karışımı içmiyor, geri püskürtüyor.' },
    { y: 'Geçmişini düşün', k: '!g:sir sev:2', e: 'g:sir=1', t: 'Bir taşın üstünde, kendi el yazınla yazılmış bir cümle var. Yazdığını hatırlamıyorsun. Hazır olduğunda yüzleş.' },
    { y: 'Mezar kaz', bir: 1, z: ['guc', 12], e: 'altin14 esya:kilic kul1', t: 'Bir er, kılıcıyla gömülmüş. Artık kılıçsız.', ke: 'savas:iskelet,iskelet', kt: 'Toprak seninle aynı anda kazıyormuş. Aşağıdan.' }] },
  degirmen: { b: 'Kemik Değirmeni', g: 'degirmen', m: 'Rüzgâr yok ama kanatlar dönüyor. Değirmenci kapıda, solak eliyle un eliyor.', mv: [['g:degirmen=4', 'Kanatlar durmuş. İlk defa kuş sesi var.']], s: [
    { y: 'Geceleri neyi öğütüyorsun?', k: '!g:degirmen', e: 'g:degirmen=1 xp5', t: '"Buğday," diyor. Köyde altı yıldır buğday yok.' },
    { y: 'Gizlice içeri bak', k: 'g:degirmen=1', z: ['cev', 12], e: 'g:degirmen=2 xp15', t: 'Taşın yanında çuvallar: her birinin üstünde bir mezar numarası. Bir tanesi "Karım."', ke: 'g:degirmen=2 savas:mezar_gulu,mezar_gulu', kt: 'Çuvallardan ikisi ayağa kalkıyor.' },
    { y: 'Değirmenciyi durdur', k: 'g:degirmen=3', e: 'savas:hayalet,iskelet,iskelet g:degirmen=4 xp35 altin30', t: '"Onu ekmek yapıp yedim ki içimde yaşasın!" Taş kendiliğinden hızlanıyor.' },
    { y: 'Bırak yasını tutsun', k: 'g:degirmen=3', z: ['ira', 13], e: 'g:degirmen=4 xp50 kul-1 esya:ikizkalp', t: 'Onunla birlikte oturuyorsun. Sabaha karşı taşı kendi durduruyor. Sana karısından kalan şişeyi veriyor: iki kere atan bir kalp.', ke: 'g:degirmen=4 kul2 esya:ekmek esya:ekmek', kt: 'Sana ekmek ikram ediyor. Reddedemiyorsun. Sıcak.' }] },
  kuyu: { b: 'Fısıldayan Kuyu', g: 'kuyu', m: 'Kovayı indirmeden su sesi geliyor. Sonra su sesi adını söylüyor.', s: [
    { y: 'Kuyuya "Ne istiyorsun?" de', k: '!g:kuyu', e: 'g:kuyu=1 altin25', t: '"Üç şey. İlki kolay: beni duyduğunu kimseye söyleme." Kova dolu geliyor. Altınla.' },
    { y: 'İkinci istek', k: 'g:kuyu=1', z: ['ira', 12], e: 'g:kuyu=2 xp30 esya:harita', t: '"Bir sırrını ver." Veriyorsun. Hafifliyorsun. Kova bir harita getiriyor.', ke: 'g:kuyu=2 kul1 xp10', kt: '"Yalan," diyor kuyu. "Ama güzel yalan."' },
    { y: 'Son istek: "Yerime geç"', k: 'g:kuyu=2', z: ['akl', 14], e: 'g:kuyu=3 xp60 esya:devdisi', t: 'Kovaya kendi yansımanı koyup indiriyorsun. Kuyu bir süre düşünüyor. "Olur," diyor. Karşılığında bir diş gönderiyor.', ke: 'g:kuyu=3 can-8 savas:suluk,suluk', kt: 'İp seni çekiyor. Dibindekiler dilek değil, karınlarını doyurmak istiyor.' },
    { y: 'Su iç', bir: 1, e: 'can6 hrk4', t: 'Su soğuk ve temiz. Bu daha da rahatsız edici.' }] },
  pazar: { b: 'Kör Pazar', g: 'npc_tuccar', m: '"Bakmak bedava, dokunmak bir altın, sormak iki." Tüccarın sandığı sırtından hiç inmiyor.', s: [
    { y: 'Mallara bak', e: 'dukkan:pazar' },
    { y: 'Söylenti satın al (6 altın)', k: 'altin:6', e: 'altin-6 soylenti', t: 'Haritana bir şey karalıyor. "Bunu benden duymadınız."' },
    { y: 'Pazarlık et', bir: 1, z: ['akl', 13], e: 'altin18 xp8', t: 'Sonunda sana, almadığın bir şey için para veriyor.', ke: 'altin-6', kt: 'Bir şey aldın. Ne olduğunu bilmiyorsun.' }] },
  dikilitas: { b: 'Yazılı Taş', g: 'dikilitas', m: 'Harfler okunmuyor, duyuluyor. Parmağını gezdirdikçe taş mırıldanıyor.', s: [
    { y: 'Taşı oku', bir: 1, z: ['akl', 12], e: 'xp25 gor6', t: '"Kuzeyde duran çan, güneyde düşenin ağabeyidir." Ovanın haritası bir an gözünün önünde açılıyor.', ke: 'can-4 xp8', kt: 'Harfler de seni okuyor. Burnun kanıyor.' },
    { y: 'Düşen Çan\'ın ezgisini öğren', k: 'g:dusencan=1', z: ['akl', 13], e: 'g:dusencan=2 xp25', t: 'Beş nota. Basit, ninni gibi. Unutman imkânsız.', ke: 'g:dusencan=2 dur:korku:3', kt: 'Ezgiyi öğreniyorsun. O da seni.' },
    { y: 'Elini taşa koy ve dinlen', bir: 1, e: 'can10', t: 'Taş ılık. Kalp atışı gibi.' }] },
  daragaci: { b: 'Darağacı Tepesi', g: 'daragaci', m: 'Boş ilmek rüzgâra karşı sallanıyor. Yanındaki dolu.', mv: [['g:dava=4', 'İki ilmek de boş artık.']], s: [
    { y: 'Asılan adam: "Ben yapmadım"', k: '!g:dava', e: 'g:dava=1', t: '"Değirmencinin karısını öldürdü dediler. Ben yalnız geçiyordum. Handakiler biliyor. Sor onlara." Gözleri kapalı, dudakları kıpırdamıyor.' },
    { y: 'Katil: Değirmenci', k: 'g:dava=3', e: 'g:dava=4 xp60 altin20 esya:uzunyay', t: 'Asılan adam gülümsüyor. Urgan kendiliğinden çözülüyor. Darağacının kemerinden sana bir yay kalıyor.' },
    { y: 'Katil: Demirci', k: 'g:dava=3', e: 'g:dava=4 kul2 savas:asilmis,asilmis', t: '"Yanlış," diyor asılan adam. İki ilmek birden dolu artık. İkisi de sana bakıyor.' },
    { y: 'Katil: Asılanın kendisi', k: 'g:dava=3', z: ['akl', 15], e: 'g:dava=4 xp45 b:gercek', t: 'Uzun bir sessizlik. "...Evet," diyor sonunda. "Ama değirmenci istedi." Bu da doğru.', ke: 'g:dava=4 savas:asilmis', kt: 'Bunu sana ispatlamaya karar veriyor.' },
    { y: 'İpi kes', bir: 1, e: 'xp8 esya:kargatirnak', t: 'Beden yere ses çıkarmadan iniyor. Karga geride bir tırnak bırakmış.' }] },
  kervan: { b: 'Devrik Kervan', g: 'araba', m: 'Tekerlek hâlâ dönüyor. Atlar yok, sürücü yok, çuvallar duruyor. Haydutlar çuvala değil, birine gelmiş.', s: [
    { y: 'İzleri incele', k: '!g:kervan', z: ['akl', 10], e: 'g:kervan=1 jeton:iz:3:kul:kervan xp10', t: 'Üç çift bot, bir çift çıplak ayak. İzler ovaya dağılıyor.', ke: 'g:kervan=1 jeton:iz:3:kul:kervan', kt: 'İzler karışık ama takip edilebilir.' },
    { y: 'Çuvalları karıştır', bir: 1, z: ['cev', 11], e: 'altin12 esya:ekmek esya:tuzkese', t: 'Ekmek, tuz ve birinin birikimi.', ke: 'savas:yarasa,yarasa', kt: 'Çuval kıpırdıyor. Çuval hiç de çuval değil.' }] },
  konak: { b: 'Yolcu Ateşi', g: 'kamp', m: 'Kimse yakmamış, ama yanıyor. Etrafında oturmak için taşlar var. Biri hâlâ ılık.', s: [
    { y: 'Haydutları bas', k: 'g:kervan=2', e: 'savas:haydut,haydut,haydut g:kervan=3 xp40 altin25 esya:kalkan', t: 'Kaçırdıkları kız bir kahin çıkıyor. "Geleceğinizi biliyordum," diyor. "Geç kaldınız."' },
    { y: 'Haydutlarla anlaş', k: 'g:kervan=2', z: ['akl', 14], e: 'g:kervan=3 xp35 altin45 kul1', t: 'Payını alıyorsun. Kız sana bakıyor ve hiçbir şey söylemiyor. Bunu hatırlayacaksın.', ke: 'savas:haydut,haydut,haydut g:kervan=3 xp20', kt: '"Konuşan kaybeder," diyor reisleri.' },
    { y: 'Ateş başında dinlen', bir: 1, e: 'h.can10', t: 'Bir süre kimse konuşmuyor. Bu iyi geliyor.' },
    { y: 'Hikâye anlat', bir: 1, z: ['ira', 11], e: 'h.dur:cosku:3 xp15', t: 'Anlattıkça ateş büyüyor. Kalkarken herkes biraz daha cesur.', ke: 'dur:korku:2', kt: 'Hikâyenin sonunu bir başkası söylüyor. Karanlıktan.' }] },
  kulube: { b: 'Ormancı Kulübesi', g: 'npc_nine', m: 'Yaşlı ormancı kadın kapıyı baltayla açıyor. "Ağaçlara dokunmadınız, değil mi?"', s: [
    { y: 'Dal Ana\'yı sor', k: 'g:dalana=1', e: 'g:dalana=2 xp20 acik:karaagac', t: '"Kırk oğlunu astılar o ağaca. Kırkının da ipini kendi elleriyle kesti, köküne gömdü. Ağaç onu aldı, o da ağacı. Göğsündeki kora vurun. Ve ağlarsa... durmayın."' },
    { y: 'Baltanı ödünç iste', k: 'g:dalana=2 !b:orbalta', z: ['ira', 13], e: 'b:orbalta b:dalzayif xp10', t: '"Bu balta onun ilk oğlunundu. Görünce tanır." Dal Ana seninle savaşırken zayıf düşecek.', ke: 'b:orbalta', kt: '"Baltamı kimseye vermem." Kapı kapanıyor.' },
    { y: 'Geceyi geçir', bir: 1, e: 'dinlen', t: 'Çatıda ayak sesleri var. "Alışırsınız," diyor.' },
    { y: 'Odun kır', bir: 1, z: ['guc', 11], e: 'xp12 esya:ekmek esya:ekmek', t: 'Teşekkür niyetine iki somun. Biri hâlâ sıcak.', ke: 'can-3', kt: 'Kütük inliyor. Elin kayıyor.' }] },
  dilek: { b: 'Dilek Ağacı', g: 'dilek_agaci', m: 'Yüzlerce çaput. Bazıları kundak bezi, bazıları kefen. Ağaç hepsini aynı ciddiyetle taşıyor.', s: [
    { y: 'Dilek: Güç', bir: 1, k: '!b:diledi', e: 'b:diledi kul1 st:guc1', t: 'Bir çaput bağlıyorsun. Kolların ağırlaşıyor. Biri uyurken güçlenmiş olman hoşuna gitmiyor.' },
    { y: 'Dilek: Bilgelik', bir: 1, k: '!b:diledi', e: 'b:diledi kul1 st:akl1', t: 'Bilmediğin üç dilde sayı sayabiliyorsun. Neden saydığını bilmiyorsun.' },
    { y: 'Dilek: Başkası için', bir: 1, k: '!b:diledi', e: 'b:diledi h.can20 kul-2 xp20', t: 'Ağaç bir an hiç kıpırdamıyor. Sonra bütün çaputlar aynı yöne dalgalanıyor.' },
    { y: 'Kemençeyi çal', k: 'g:kemence=2 esya:kemenceeski', e: 'al:kemenceeski g:kemence=3 xp50 vurus-1 h.dur:cosku:4', t: 'Ezgi bitince çaputlardan biri çözülüp batıya uçuyor. Uzakta Çan, vuruşunu şaşırıyor.' }] },
  kafes: { b: 'Kafesli Açıklık', g: 'kafes', m: 'Dallardan sarkan kafesler. Çoğu boş. Biri hafifçe dönüyor, içinden ninni geliyor.', s: [
    { y: 'Çocuğu kafesten çıkar', k: 'g:cocuk=1', z: ['cev', 12], e: 'g:cocuk=2 eslik:cocuk xp25', t: '"Ağaçlar şarkı söylersem dokunmuyor," diyor çocuk. Elini bırakmıyor.', ke: 'g:cocuk=2 eslik:cocuk savas:asilmis,orumcek', kt: 'Kilit düşerken çınlıyor. Dalların arasında bir şeyler başını kaldırıyor. Çocuk elinde.' },
    { y: 'Diğer kafesleri aç', bir: 1, z: ['guc', 12], e: 'altin10 esya:migfer', t: 'Kemikler dökülüyor. Birinin miğferi hâlâ sağlam.', ke: 'savas:iskelet,iskelet', kt: 'Kemikler dökülüyor. Sonra toplanıyor.' }] },
  karaagac: { b: 'Kara Ağaç', g: 'kara_agac', m: 'Kökleri toprağa değil, birbirine tutunuyor. Gövdesinde uyuyan bir yüz var.', mv: [['g:dalana=3', 'Ağaç sıradan bir ağaç artık. Kırk filiz vermiş.'], ['g:dalana=1', 'Kökler yolunu kesiyor. Buraya nasıl gireceğini bilen biri olmalı. Ormancı Kulübesi\'ne sor.']], s: [
    { y: 'Yüzü uyandır: Dal Ana ile savaş', k: 'g:dalana=2', e: 'boss:boss_dalana', t: 'Yüz gözlerini açıyor. Kırk urgan aynı anda geriliyor.' },
    { y: 'Köklerin arasına sokul', bir: 1, k: 'g:dalana=1', z: ['cev', 14], e: 'g:dalana=2 xp20', t: 'Kabuğun altında bir kor atıyor. Zayıf yerini gördün.', ke: 'can-6', kt: 'Kökler sıkıyor. Zar zor kurtuluyorsun.' }] },
  kurtini: { b: 'Kurt İni', g: 'kaya_buyuk', m: 'Kemikler boylarına göre dizilmiş. Kurt işi değil bu düzen. Ya da kurtlar değişmiş.', s: [
    { y: 'Külyele\'yi çağır', k: 'g:kurtana=1', e: 'av:kurtana:kul_kurdu:Külyele', t: 'Sırtındaki kor çatlaklar nefes aldıkça parlıyor. Bir ata bedel.' },
    { y: 'İni ara', bir: 1, z: ['cev', 12], e: 'altin16 esya:iksir', t: 'Sürünün biriktirdikleri: düğmeler, yüzükler, bir şişe.', ke: 'savas:kul_kurdu,kul_kurdu', kt: 'İn boş değil.' },
    { y: 'Yavruya dokunma', bir: 1, k: 'g:kurtana=2', e: 'kul-1 xp15', t: 'Tek bir yavru. Sırtında kor yok. Geri çekiliyorsun.' }] },
  iskele: { b: 'Sarı İbo', g: 'npc_tuccar', m: '"Karşıya mı? Karşı yok. Yutan yedi karşıyı."', s: [
    { y: 'Yutan\'ı nasıl çağırırız?', k: 'g:yutan=1', e: 'g:yutan=2 xp20 acik:kafatasi', t: '"Işığa gelir. Ama ateşe değil, soğuk ışığa. Eskiden bir dev taşırdı öyle bir fener. Kafası şurada, içine bakın. Sahibi izin verirse."' },
    { y: 'Kayıkla bataklığın kalbine geç (12 altın)', k: 'altin:12', e: 'altin-12 isin:kalp', t: 'İbo kürek çekerken ağzıyla su sesi çıkarıyor. "Asıl suyun sesi daha kötü," diyor.' },
    { y: 'Balık tut', bir: 1, z: ['cev', 11], e: 'esya:ekmek xp10 altin8', t: 'Tuttuğun balığın karnından para çıkıyor. İbo hiç şaşırmıyor.', ke: 'savas:suluk', kt: 'Tuttuğun şey balık değil.' }] },
  cadi: { b: 'Sazdan Ev', g: 'bataklik_cadisi', m: '"Beni yakmaya mı geldiniz, tedavi olmaya mı? İkisi de sıraya giriyor."', s: [
    { y: 'Tedaviye. Ne lazım?', k: '!g:cicek', e: 'g:cicek=1 jeton:cicek:3:batak:cicek', t: '"Üç ay çiçeği. Rahip de ister, ona da söz verirsin. Göreceğiz sözün kime."' },
    { y: 'Çiçekleri cadıya ver', k: 'g:cicek=2', e: 'g:cicek=3 xp45 esya:asa h.esya:ruhsise', t: '"Demek bana," diyor, ilk defa gülümseyerek. Kazanı size bir asa ve şişeler veriyor.' },
    { y: 'Mallara bak', e: 'dukkan:cadi' },
    { y: 'Falına baktır', bir: 1, e: 'xp10 soylenti', t: '"Bir çan görüyorum. Şaşırdınız mı?" Sonra gerçekten bir şey görüyor ve haritana işaretliyor.' },
    { y: 'Kül\'ü içmesine izin ver', k: 'kul:3', z: ['ira', 12], e: 'kul-4 can-5', t: 'Dudaklarını alnına dayayıp çekiyor. Külün yarısı onda artık. "Lezzetli," diyor.', ke: 'kul-2 can-10', kt: 'Biraz fazlasını alıyor. Bir çocukluk anın eksik.' }] },
  kafatasi: { b: 'Devin Kafası', g: 'dev_kafatasi', m: 'Göz çukurunda iki kor. Çenesi hâlâ sıkılı. İçeride mavi, soğuk bir ışık titriyor.', s: [
    { y: 'Göz çukurundan içeri gir', k: 'g:yutan=2', z: ['cev', 13], e: 'g:yutan=3 esya:sogukfener xp30', t: 'Fener devin beyninin olduğu yerde asılı. Aldığında kafatası iç geçiriyor.', ke: 'g:yutan=3 esya:sogukfener savas:orumcek,orumcek', kt: 'Feneri aldın. Ama burası birilerinin yuvasıymış.' },
    { y: 'Devle konuş', bir: 1, z: ['ira', 13], e: 'xp25 esya:kafatasi b:devkonustu', t: '"Kardeşim... madende... aç," diyor. Küçük bir kafatası uzatıyor diliyle: "O konuşur, dinleyin."', ke: 'dur:korku:3', kt: 'Çenesi bir kere kapanıyor. Dışarıdasın, neyse ki.' }] },
  batiksapel: { b: 'Batık Şapel', g: 'can_rahibi', m: 'Su diz boyu. Sıralarda cübbeliler oturuyor, hepsi aynı ritimde sallanıyor.', s: [
    { y: 'Ayini böl', k: '!g:tarikat', e: 'g:tarikat=1 savas:can_rahibi,can_rahibi', t: 'Sallanma duruyor. Hepsi aynı anda dönüyor.' },
    { y: 'Kurban listesini yok et', k: 'g:tarikat=2', e: 'g:tarikat=3 xp55 esya:zincir vurus-1', t: 'Listede sizin adlarınız da var. Mürekkep henüz kurumamış. Kâğıt suda çözülüyor.' },
    { y: 'Listeyi okuyup sakla', k: 'g:tarikat=2', e: 'g:tarikat=3 xp40 kul2 altin60', t: 'Bazı isimler, bazılarına çok para eder.' },
    { y: 'Suyun altındaki sandık', k: 'esya:sandikanahtar', e: 'al:sandikanahtar esya:plaka xp25', t: 'Anahtar tıpatıp uyuyor. İçinde oturan bir zırh var. Boş. Sanırsın.' }] },
  kalp: { b: 'Bataklığın Kalbi', g: 'saz', m: 'Sazlar çember olmuş. Ortası fazla düzgün, fazla sessiz. Ayağının altındaki "ada" nefes alıyor.', mv: [['g:yutan=4', 'Çamur dibe çöküyor. Yıldızlar suda ilk defa duruyor.']], s: [
    { y: 'Soğuk Fener\'i yak: Yutan ile savaş', k: 'g:yutan=3 esya:sogukfener', e: 'al:sogukfener boss:boss_yutan', t: 'Ada gözlerini açıyor.' },
    { y: 'Ateş yakıp zorla', bir: 1, k: 'g:yutan=1', z: ['guc', 15], e: 'g:yutan=3 boss:boss_yutan', t: 'Sazlık tutuşuyor. Altındaki kükrüyor.', ke: 'can-7', kt: 'Alev suya değer değmez sönüyor. Bir şey ayak bileğine dolanıp bırakıyor. Oynuyor seninle.' }] },
  ayna: { b: 'Kara Ayna', g: 'ayna', m: 'Yansıman senden yarım nefes geç kıpırdıyor. "Üç soru," diyor yansıma. "Kraliçenin kapısı doğru cevaba açılır."', mv: [['!g:kralice=1', 'Ayna yalnız arkandaki yolu gösteriyor.']], s: [
    { y: 'Bilmeceleri dinle', k: 'g:kralice=1', e: 'git:ayna1' },
    { y: 'Aynaya dokun', k: '!g:ikiz', e: 'g:ikiz=1 av:ikiz:bos_zirh:İkizin', t: 'El sıkışıyorsunuz. O bırakmıyor, dışarı çıkıyor.' }] },
  ayna1: { b: 'Birinci Soru', g: 'ayna', m: '"Doldukça hafifler, boşaldıkça taşınmaz. Herkes gömer, kimse kazmaz. Nedir?"', s: [
    { y: 'Mezar', e: 'can-4 git:ayna1', t: 'Ayna çatırdıyor. "Mezarı kazan var," diyor, yan gözle.' }, { y: 'Sır', e: 'xp10 git:ayna2', t: '"Evet."' }, { y: 'Çan', e: 'can-4 git:ayna1', t: '"Her şeyi çan sanıyorsunuz."' }] },
  ayna2: { b: 'İkinci Soru', g: 'ayna', m: '"Kraliçe denizi sevdi, deniz gitti. Geriye ne bıraktı?"', s: [
    { y: 'Tuz', e: 'xp10 git:ayna3', t: '"Evet. Bir de onu."' }, { y: 'Kum', e: 'can-4 git:ayna2', t: '"Kum kalmaz, gider."' }, { y: 'Dalga sesi', e: 'can-4 git:ayna2', t: '"Güzel. Yanlış."' }] },
  ayna3: { b: 'Son Soru', g: 'ayna', m: '"On iki vuruşun en ağırı hangisi?"', s: [
    { y: 'On ikinci', e: 'can-4 git:ayna3', t: '"On ikinciyi kimse duymaz ki."' }, { y: 'İlki', e: 'g:kralice=2 xp20 acik:saray', t: '"Evet. Gerisi alışkanlık." Avlunun kapısı uzakta gıcırdıyor.' }, { y: 'Altıncısı', e: 'can-4 git:ayna3', t: '"Ortası yalnızca ortadır."' }] },
  kutuphane: { b: 'Tuzlu Kitaplık', g: 'i_kitap', m: 'Kitaplar tuzdan bloklar hâlinde. Bir tanesi yumuşak. Bir tanesi nefes alıyor.', s: [
    { y: 'Nefes alan kitabı al', k: '!g:kitap', e: 'g:kitap=1 esya:yasakkitap xp15', t: 'Kapağında bir isim var. Okuduğun an unutuyorsun, yeniden okuyorsun, yeniden unutuyorsun.' },
    { y: 'Raflarda ara', bir: 1, z: ['akl', 12], e: 'xp20 esya:harita altin10', t: 'Bir haritacının son notları. "Harita doğru, dünya yanlış."', ke: 'savas:hayalet', kt: 'Kütüphaneci hâlâ görevde.' },
    { y: 'Kaideyi zorla', bir: 1, z: ['guc', 13], e: 'esya:sandikanahtar xp10', t: 'Altından bir anahtar çıkıyor, üstünde küçük bir şapel kazılı. Yarısına kadar suda.', ke: 'can-4', kt: 'Sütun bir parça iniyor. Omzuna.' }] },
  saray: { b: 'Kraliçenin Avlusu', g: 'boss_tuzkralice', m: 'Taht tuzdan, dalkavuklar tuzdan. Yalnız gözleri canlı.', mv: [['g:kralice=3', 'Avluda diz boyu tatlı su var. Balıklar bile gelmiş.'], ['g:kralice=1', 'Kapı aynadan yapılma ve kapalı. Kara Ayna\'nın bilmecelerini çözmelisin.']], s: [
    { y: 'Tahta yürü: Kraliçe ile savaş', k: 'g:kralice=2', e: 'boss:boss_tuzkralice', t: '"Ağlayabilen biri," diyor kraliçe. "Ne kadar kaba."' },
    { y: 'Ona denizi anlat', bir: 1, k: 'g:kralice=2', z: ['ira', 15], e: 'b:kralzayif xp25', t: 'Yanağında bir çizgi ıslanıyor, hemen kuruyor. Çatlaklar derinleşti. Daha kırılgan artık.', ke: 'can-5', kt: '"Sen denizi görmedin." Haklı.' }] },
  bahce: { b: 'Heykel Bahçesi', g: 'heykel', m: 'Heykellerin hepsi kaçarken donmuş. Birinin elindeki elma hâlâ kırmızı.', s: [
    { y: 'Heykellerden birini dinle', k: '!g:heykeller', e: 'g:heykeller=1', t: 'Kulağını taşa dayıyorsun: "...su... tatlı su... sarnıç..."' },
    { y: 'Suyu dök', k: 'g:heykeller=2', e: 'g:heykeller=3 xp55 altin30 esya:yuzuk b:heykelkurtuldu', t: 'Üçü öksürerek çözülüyor. Biri hemen kaçmaya devam ediyor. Diğer ikisi elini öpüyor.' },
    { y: 'Elmayı al', bir: 1, z: ['cev', 12], e: 'can15 xp8', t: 'Üç yüz yıllık elma. Çıtır.', ke: 'savas:tuz_heykeli', kt: 'Heykel elmasını geri istiyor.' }] },
  sarnic: { b: 'Kör Sarnıç', g: 'kuyu', m: 'Kapakta dört işaret: Kök, Dalga, Alev, Kemik. Altında bir yazı: "Doğduğumuz sırayla dokun."', s: [
    { y: 'Dalga → Kök → Alev → Kemik', k: '!b:sarnicacik', e: 'b:sarnicacik xp25 git:sarnicsu', t: 'Su, bitki, ateş, ölüm. Kapak yana kayıyor.' },
    { y: 'Alev → Dalga → Kök → Kemik', k: '!b:sarnicacik', e: 'can-5', t: 'Alev işareti avucunu dağlıyor. Yanlış başlangıç.' },
    { y: 'Kök → Dalga → Kemik → Alev', k: '!b:sarnicacik', e: 'savas:suluk', t: 'Kapağın kenarından bir şey sızıyor. Yanlış sıra.' },
    { y: 'Su al', k: 'b:sarnicacik g:heykeller=1', e: 'g:heykeller=2 xp10', t: 'Matarana dolan su kendi kendine parlıyor.' },
    { y: 'Yıkan', k: 'b:sarnicacik', bir: 1, e: 'dinlen kul-2', t: 'Tuz ve kül derinden akıp gidiyor.' }] },
  sarnicsu: { b: 'Sarnıcın Dibi', g: 'i_kese', m: 'Tatlı su ve dibinde yıldız gibi paralar. Biri dilek tutmuş, çok kişi.', s: [{ y: 'Paraları topla', e: 'altin35 kul1', t: 'Dilekler ağırdır.' }, { y: 'Bir para da sen at', k: 'altin:1', e: 'altin-1 kul-1 h.can8', t: 'Suya bir halka yayılıyor, sonra bir sessizlik. İyi bir sessizlik.' }, { y: 'Kapağı açık bırak', e: 'xp5', t: 'Rüzgâr su kokusunu bahçeye taşıyor.' }] },
  maden: { b: 'Ağlayan Maden', g: 'maden', m: 'Raylar içeri giriyor, dışarı çıkmıyor. Derinden bir hıçkırık geliyor.', s: [
    { y: 'Cevher çıkar', k: 'g:cevher=1', z: ['guc', 13], e: 'g:cevher=2 esya:cevher xp25', t: 'Kazma her vuruşta bir inleme koparıyor. Özür dileyerek çıkarıyorsun.', ke: 'g:cevher=2 esya:cevher savas:yarasa,yarasa,yarasa', kt: 'Cevheri aldın ama tavan uyandı.' },
    { y: 'Hıçkırığı takip et', k: '!g:dev', e: 'g:dev=1', t: 'Köşede bir dev oturuyor, dizlerini karnına çekmiş. "Kardeşim ekmek getirecekti," diyor. "Yüz yıl oldu."' },
    { y: 'Deve iki kara ekmek ver', k: 'g:dev=1 esya2:ekmek', e: 'al:ekmek al:ekmek g:dev=2 xp60 esya:devdisi kul-1', t: 'Tek lokmada yutuyor, sonra ağlıyor, sonra gülüyor. Sallanan dişini söküp sana veriyor.' },
    { y: 'Devi öldür', k: 'g:dev=1', e: 'savas:dev g:dev=2 xp25 altin40 kul1', t: 'Ayağa kalktığında tavan ona yetmiyor.' }] },
  gozcu: { b: 'Gözcü Kulesi', g: 'kule_yikik', m: 'Ocak soğuk. Nöbetçi masasında yarım kalmış bir mektup: "Ateş sönerse..."', s: [
    { y: 'Ateşi yak ve savun', k: '!g:gozcu', e: 'g:gozcu=1 dalga:gozcu:buz_iti,haydut|yarasa,yarasa,buz_iti|dev', t: 'Alev yükselir yükselmez vadiden cevap geliyor. Cevap dost değil.' },
    { y: 'Tepeden bak', bir: 1, e: 'gor7 xp15', t: 'Buradan her şey küçük. Çan Kulesi hariç.' },
    { y: 'Mektubu bitir', bir: 1, k: 'g:gozcu=2', e: 'xp20 kul-1', t: '"...biri gelip yakar." İmzalıyorsun.' }] },
  manastir: { b: 'Ayaz Manastırı', g: 'npc_rahip', m: 'Kapı aralığından bir göz. "Dışarıda beyaz bir şey var. O gitmeden açmayız."', mv: [['g:ayaz=2', 'Kapılar açık. İçeride çorba var. Kimse konuşmuyor; yemin.']], s: [
    { y: 'Ayazdiş\'i avla', k: '!g:ayaz', e: 'g:ayaz=1 av:ayaz:buz_iti:Ayazdiş', t: 'Kar, bir yerde fazla kabarık duruyor. Sonra gözlerini açıyor.' },
    { y: 'Çorba iç ve dinlen', k: 'g:ayaz=2', e: 'dinlen', t: 'Mercimek. Hayatının en iyi çorbası olabilir.' },
    { y: 'Sessizlik yemini et', k: 'g:ayaz=2 !b:yemin', z: ['ira', 13], e: 'b:yemin st:ira1 kul-2 xp20', t: 'Bir gece hiç konuşmuyorsun. Çan\'ı ilk kez dışarıdan değil, uzaktan duyuyorsun. İrade +1.', ke: 'b:yemin xp10', kt: 'Uykunda konuşmuşsun. Keşişler ne dediğini söylemiyor.' }] },
  dokumhane: { b: 'Eski Dökümhane', g: 'demirci', m: 'Büyük Çan burada dökülmüş. Kalıbı hâlâ yerde: içine bir köy sığar.', s: [
    { y: 'Çan Dili\'ni birleştir', k: 'g:ana=2', e: 'git:doverken' },
    { y: 'Paketi teslim et', k: 'g:paket=1 esya:paket', e: 'al:paket g:paket=2 xp45 altin50 esya:gozcualevi', t: 'Ocaktaki gölge paketi açıyor: içinde bir kalp, küçük, demirden, tıkırdıyor. Göğsüne yerleştiriyor. "Geç kalmadınız."' },
    { y: 'Kül ocağını karıştır', bir: 1, z: ['guc', 12], e: 'esya:topuz xp10', t: 'Külün içinden bir topuz çıkıyor, hiç soğumamış.', ke: 'can-5 dur:yanma:2', kt: 'Kor uyuyormuş.' }] },
  doverken: { b: 'Üç Parça, Bir Dil', g: 'i_dil3', m: 'Üç parça birbirini tanıyor. Ocak kendiliğinden harlanıyor. Döverken kulenin rahipleri gelecek; dayanmanız gerek.', s: [
    { y: 'Birlikte dövün', e: 'al:dil1 al:dil2 al:dil3 esya:candili g:ana=3 xp70 h.can15 acik:kule dalga::can_rahibi,can_rahibi|bos_zirh,can_rahibi', t: 'Son vuruşta Çan Dili tek parça. Uzaktaki kulenin kapısı kendiliğinden açılıyor. Çan bir an susuyor. Korktu.' },
    { y: 'Külünü de kat (1+ kül)', k: 'kul:1', e: 'al:dil1 al:dil2 al:dil3 esya:candili g:ana=3 xp70 kul-3 b:kuldili acik:kule dalga::can_rahibi,can_rahibi|bos_zirh,can_rahibi', t: 'İçindeki külü metale döküyorsun. Çan Dili artık seni de biliyor. Zangoç\'a daha derin işleyecek.' }] },
  sunak: { b: 'Kan Sunağı', g: 'sunak', m: 'Mumlar hiç bitmiyor. Çanağın dibi hep ıslak. Sunak soru sormaz, fiyat söyler.', s: [
    { y: 'Kan ver (10 can)', bir: 1, e: 'can-10 st:guc1 kul1', t: 'Çanak dolmuyor ama sunak doyuyor. Güç +1.' },
    { y: 'Altın ver (40)', k: 'altin:40', bir: 1, e: 'altin-40 esya:tac', t: 'Altın eriyip bir taç şeklini alıyor, sonra tuza dönüyor.' },
    { y: 'Yasak kitabı oku', k: 'g:kitap=1 esya:yasakkitap', z: ['akl', 14], e: 'al:yasakkitap g:kitap=2 kul3 xp70 b:canadi', t: 'İsmi bu sefer unutmuyorsun. Çan\'ın adını biliyorsun. O da senin bildiğini biliyor. Zangoç adıyla çağrıldığında duraksayacak.', ke: 'al:yasakkitap g:kitap=2 kul3 can-10 xp30', kt: 'Kitap seni okuyor, bitiriyor ve kapanıyor.' },
    { y: 'Muskayı kır', k: 'g:muskali=1 esya:lanetmuska', e: 'al:lanetmuska g:muskali=2 xp30 savas:hayalet,hayalet', t: 'Ağlama çığlığa dönüyor. İçindekiler dışarıda.' },
    { y: 'Sunağı devir', bir: 1, z: ['guc', 16], e: 'xp45 kul-3 vurus-1', t: 'Taş çatlıyor, mumlar ilk defa sönüyor.', ke: 'can-8', kt: 'Sunak kıpırdamıyor. Sen kıpırdıyorsun, geriye doğru, havada.' }] },
  dusencan: { b: 'Düşen Çan', g: 'buyuk_can', m: 'Yarısı toprağa gömülü, çatlak, küskün. Dokununca çok uzaktaki kule titriyor.', s: [
    { y: 'Neden düştün?', k: '!g:dusencan', e: 'g:dusencan=1 xp10', t: 'Metalden bir fısıltı: "Ölüler için değil, doğanlar için çalmak istedim. Attılar beni. Ezgimi taş hatırlar."' },
    { y: 'Ezgiyi çal', k: 'g:dusencan=2', z: ['ira', 13], e: 'g:dusencan=3 xp60 b:kardes vurus-1', t: 'Çan, yüz yıl sonra ilk kez kendi sesini duyuyor. Kulede bir şey diz çöküyor. Zangoç\'un canı azaldı.', ke: 'dur:sersem:1 can-4', kt: 'Yanlış nota kemiğinde çınlıyor. Yeniden dene.' }] },
  kule: { b: 'Çan Kulesi', g: 'can_kulesi', m: 'Zincirler yerden göğe değil, gökten yere uzanıyor. Kapı kapalı ve sıcak.', mv: [['g:ana=3', 'Kapı aralık. Merdiven boşluğundan aşağı kül yağıyor. Yukarıda biri seni bekliyor, sabırla, yüzyıllardır.']], s: [
    { y: 'Yukarı çık: Zangoç ile yüzleş', k: 'g:ana=3', e: 'boss:boss_zangoc', t: 'Çan\'ın altında bir gövde doğruluyor. Başı yok. Baş yerine ses var.' },
    { y: 'Kapıyı dinle', bir: 1, z: ['ira', 14], e: 'xp20 vurus-1', t: 'İçeride biri ağlıyor. "Durduramıyorum," diyor. "Yardım edin."', ke: 'kul1 dur:korku:3', kt: 'Kapı da seni dinliyor.' }] },
  final: { b: 'On İkinci Vuruş', g: 'boss_zangoc', m: 'Çan yerde, çatlak. Altında yaşlı, yorgun bir adam. "Dili takın," diyor Zangoç. "Ama biri çalmalı. Hep biri çaldı."', s: [
    { y: 'Çan\'ı sonsuza dek sustur', e: 'son:sessiz', t: '' }, { y: 'İpi sen devral, ölüler için adil çal', e: 'son:yeni', t: '' }, { y: 'Dili düşen kardeşe tak', k: 'g:dusencan=3', e: 'son:kardes', t: '' }, { y: 'Gücü kendine al', k: 'kul:5', e: 'son:kul', t: '' }] },
};
export const SON = {
  sessiz: { b: 'Sessizlik', m: 'Çan parçalanıyor. İlk sabah kimse ne yapacağını bilmiyor. Sonra bir horoz ötüyor. Külün altından yeşil bir şey çıkıyor. Zangoç köyün mezarlığında, kendi adıyla yatıyor.' },
  yeni: { b: 'Yeni Zangoç', m: 'İpi eline alıyorsun. Her ölü için bir kere, yalnız bir kere. Arkadaşların her yıl gelip aşağıdan sesleniyor. Bazen cevap verdiğini sanıyorlar. Veriyorsun.' },
  kardes: { b: 'Doğanlar İçin', m: 'Dil, küçük kardeşe takılıyor. O yıl köyde dört çocuk doğuyor ve çan dört kere çalıyor. Kimse kulağını kapatmıyor. Muhtar Nine her seferinde sayıyor ve gülüyor.' },
  kul: { b: 'Kül Tahtı', m: 'Çan artık senin göğsünde atıyor. Köy seni tanımıyor, sen de köyü. Kuzeyde yeni bir kule yükseliyor. Bir gün birileri gelecek, ellerinde üç parça demirle. Bekliyorsun.' },
};
// Yol olaylari: [id, biyom|'*', baslik, portre, metin, secenekler]
const O = (id, by, b, g, m, ...s) => { KART['o_' + id] = { b, g, m, s, olay: by }; };
O('tilki', '*', 'Üç Ayaklı Tilki', 'kaya1', 'Bir tilki yolun ortasında oturuyor ve seni bekliyormuş gibi bakıyor. Ağzında bir kese.', { y: 'Ekmek ver', k: 'esya:ekmek', e: 'al:ekmek altin22 xp12', t: 'Keseyi bırakıp ekmeği alıyor. Adil ticaret.' }, { y: 'Yavaşça yaklaş', z: ['cev', 13], e: 'altin15 xp10', t: 'Keseyi bırakıyor. Kaçmıyor bile, yürüyor.', ke: 'can-2', kt: 'Isırık küçük, bakış ağır.' }, { y: 'Yol ver', e: 'xp5', t: 'Başıyla selam verip geçiyor.' });
O('ikiyol', '*', 'Yanlış Tabela', 'cit', 'Tabelada iki ok var, ikisi de aynı yönü gösteriyor. Üstünde taze kan.', { y: 'Tabelayı çevir', z: ['akl', 12], e: 'gor5 xp12', t: 'Doğru konuma gelince yer altında bir şey tıklıyor. Yollar açılıyor.', ke: 'hrk-6', kt: 'Yarım saat aynı ağacın etrafında dönüyorsun.' }, { y: 'Kanı takip et', e: 'savas:haydut xp8', t: 'Kan, seni takip eden birine ait değilmiş. Seni bekleyen birine aitmiş.' });
O('agitkadin', '*', 'Kimin Cenazesi?', 'agitci', 'Altı kişi boş bir tabut taşıyor. "Omuz verir misin?" diye soruyor en arkadaki. "Ölü henüz gelmedi."', { y: 'Omuz ver', z: ['guc', 11], e: 'xp18 kul-1', t: 'Yüz adım sonra tabut ağırlaşıyor, sonra hafifliyor. "Borcun ödendi," diyorlar.', ke: 'can-4 kul1', kt: 'Tabut omzunda ağırlaşıyor, adın yazılı kapağı görüyorsun.' }, { y: 'Kim ölecek?', z: ['akl', 13], e: 'xp15 vurus-1', t: 'Hepsi birbirine bakıyor. Kimse bilmiyor. Tabutu bırakıp dağılıyorlar.', ke: 'dur:korku:3', kt: 'Altısı birden sana dönüyor.' }, { y: 'Kenara çekil', e: '', t: 'Geçip gidiyorlar. Ayak izleri beş kişilik.' });
O('sandikci', '*', 'Kilitli Sandık, Kilitli Adam', 'sandik', 'Bir adam kendini sandığa zincirlemiş. "Anahtarı yuttum," diyor. "Kimse çalmasın diye."', { y: 'Zinciri kır', z: ['guc', 13], e: 'esya:?1 xp15', t: 'Adam hayatında ilk defa sandıktan uzak duruyor. "Hafifmiş," diyor.', ke: 'can-3', kt: 'Zincir geri tepiyor.' }, { y: 'Sandığı yanında adamla birlikte bırak', e: 'kul-1 xp8', t: '"Anladın," diyor, gözleri dolarak.' });
O('kizcamur', '*', 'Oyuncak At', 'npc_cocuk', 'Yolda bir çocuk oturuyor. "Atım kaçtı," diyor. Eli boş. Atın izleri gerçek.', { y: 'Atı ara', z: ['cev', 12], e: 'xp20 hrk6', t: 'Tahtadan bir at, çalıya takılmış, soluyor. Çocuk biniyor ve sana bir tur attırıyor.', ke: 'hrk-4 xp5', kt: 'Bulamıyorsun. Çocuk da yok artık.' }, { y: 'Ona ekmek ver', k: 'esya:ekmek', e: 'al:ekmek xp15 kul-1', t: 'İkiye bölüp yarısını ata ayırıyor.' });
O('ikizpazar', '*', 'Gezgin Tüccar', 'npc_tuccar', '"Bugün son gün," diyor tüccar. "Her gün son gün."', { y: 'Mallara bak', e: 'dukkan:gezgin' }, { y: 'Yükünü taşı', z: ['guc', 11], e: 'altin16 xp8', t: 'Sandığın içinden biri "sağ ol" diyor.', ke: 'can-2 altin6', kt: 'Belin tutuluyor ama paranı veriyor.' });
O('kargameclis', '*', 'Karga Meclisi', 'dikilitas', 'Kırk karga çember olmuş, ortalarında bir yüzük var. Seni görünce susuyorlar.', { y: 'Söz iste', z: ['ira', 13], e: 'esya:kargatirnak xp15', t: 'Dinliyorlar. Oyluyorlar. Yüzüğü değil ama bir tırnak veriyorlar.', ke: 'can-4', kt: 'Söz sırası sende değilmiş.' }, { y: 'Yüzüğü kap', z: ['cev', 15], e: 'esya:yuzuk kul1', t: 'Kırk çift göz seni ufka kadar izliyor.', ke: 'can-6', kt: 'Kırk gaga.' }, { y: 'Karga gibi öt', k: 'sinif:kargaci', e: 'gor7 xp25', t: 'Kahkaha atıyorlar. Hepsi. Sonra sana gördükleri her şeyi anlatıyorlar.' });
O('kulfirtina', 'kul', 'Kül Fırtınası', 'kaya2', 'Ufuk yerden kalkıyor. Birkaç nefeslik zamanın var.', { y: 'Siper kaz', z: ['guc', 12], e: 'xp15', t: 'Fırtına üstünden geçiyor. İçinde yüzler vardı ama olsun.', ke: 'can-5 kul1', kt: 'Kül ağzına doluyor. Tadı tanıdık.' }, { y: 'Gözünü kapat, yürü', z: ['ira', 13], e: 'xp15 hrk6', t: 'Fırtınanın ortasında rüzgâr yokmuş. Yürüyüp çıkıyorsun.', ke: 'can-4 kul1', kt: 'Biri elinden tutup yürütüyor. Çıkınca elinde kimse yok.' });
O('savasalani', 'kul', 'Bitmemiş Savaş', 'kemik_yigini', 'İki ordu, ikisi de iskelet, ikisi de hâlâ sırayla vuruyor. Kimse kaybetmemiş, kimse kazanmamış.', { y: 'Savaşı bitir: "Kazandınız!"', z: ['ira', 13], e: 'xp30 vurus-1', t: 'Hepsi aynı anda silah bırakıyor. "Kim?" diye soran olmuyor.', ke: 'savas:iskelet,iskelet', kt: '"Kim?" diye soruyor biri. Yanlış cevap verdin.' }, { y: 'Yağmala', z: ['cev', 12], e: 'altin18 esya:kilic kul1', t: 'Kimse fark etmiyor.', ke: 'savas:iskelet,iskelet,iskelet', kt: 'Fark ettiler.' });
O('kizilgonca', 'kul', 'Külde Açan', 'i_cicek', 'Külün ortasında tek bir kırmızı çiçek. Çevresinde diz çökmüş üç iskelet.', { y: 'Sula', e: 'xp15 kul-1', t: 'Mataranı döküyorsun. İskeletlerden biri başını sallıyor.' }, { y: 'Kopar', e: 'esya:iksir kul1 savas:iskelet', t: 'Sapından kan geliyor. Diz çökenlerden biri kalkıyor.' });
O('cukur', 'kul', 'Dipsiz Olmayan Çukur', 'maden', '"Yardım edin!" diyor çukur. Ses yukarıdan geliyor.', { y: 'İp sarkıt', z: ['guc', 12], e: 'altin20 xp12', t: 'Bir tüccar tırmanıyor, sana para verip hemen atlıyor. "Şapkamı unuttum."', ke: 'savas:mezar_gulu', kt: 'İpe tutunan tüccar değil.' }, { y: 'Yukarı bak', z: ['akl', 12], e: 'xp18 esya:harita', t: 'Gökyüzünde aynı çukur var. İçinden bir harita düşüyor.', ke: 'dur:sersem:1', kt: 'Bir an hangi yönün aşağısı olduğunu unutuyorsun.' });
O('korkuluk', 'ot', 'Korkuluk', 'mezar2', 'Tarlada üç korkuluk var. Tekrar bakınca dört.', { y: 'Hepsini yak', z: ['cev', 12], e: 'xp15 altin10', t: 'Dördüncüsü koşuyor. Yanarak.', ke: 'savas:haydut,haydut', kt: 'İkisi insandı.' }, { y: 'Selam ver', e: 'xp6', t: 'Dördü de şapkasını çıkarıyor.' });
O('dere', 'ot', 'Çamaşırcı Kadınlar', 'npc_nine', 'Dere kenarında üç kadın kanlı gömlek yıkıyor. Biri senin gömleğine çok benziyor.', { y: 'Yıkamaya yardım et', z: ['ira', 12], e: 'can10 kul-1 xp10', t: 'Kan çıkıyor. "Bu sefer," diyorlar.', ke: 'can-4', kt: 'Leke büyüyor. Gömlek seninmiş.' }, { y: 'Gömleği satın al (10 altın)', k: 'altin:10', e: 'altin-10 h.dur:siper:4', t: 'Ölümün bir süreliğine senin dolabında.' });
O('elma', 'ot', 'Son Bahçe', 'npc_nine', 'Dikenlerin ardında yemyeşil bir bahçe. Bekçisi bir çocuk, elinde kocaman bir makas.', { y: 'Meyve iste', z: ['akl', 11], e: 'esya:ekmek esya:iksir xp10', t: '"Kibarsın. Kibarlara iki tane."', ke: 'can-3', kt: 'Makas hızlıymış.' }, { y: 'Dikenleri budamaya yardım et', z: ['cev', 11], e: 'xp18 can8', t: 'Sessizce çalışıyorsunuz. Çocuk yüz yaşındaymış.', ke: 'can-4 xp8', kt: 'Dikenler de seni buduyor.' });
O('asker', 'ot', 'Asker Kaçağı', 'haydut', 'Çalıların arasında titreyen genç bir asker. Peşinde kimse yok. O kendinden kaçıyor.', { y: 'Ona pelerinini ver', e: 'xp15 kul-1', t: '"Adım Yusuf," diyor. Birinin bunu bilmesi gerekiyormuş.' }, { y: 'Kılıcını iste', z: ['ira', 12], e: 'esya:kilic xp10', t: 'Rahatlayarak uzatıyor.', ke: 'savas:haydut', kt: 'Kılıcı vermekten başka bir şey anlıyor.' });
O('ipler', 'orman', 'Asılı Çanlar', 'i_cingirak', 'Dallardan yüzlerce küçük çan sarkıyor. Bir tanesine değsen hepsi çalacak.', { y: 'Değmeden geç', z: ['cev', 13], e: 'xp20 esya:tuzkese', t: 'Son çanın altında birinin bıraktığı bir kese var. O geçememiş.', ke: 'savas:asilmis,yarasa', kt: 'Bir tanesi. Sonra hepsi.' }, { y: 'Hepsini bilerek çal', z: ['ira', 14], e: 'xp25 vurus-1', t: 'Gürültü o kadar neşeli ki büyük Çan vuruşunu kaçırıyor.', ke: 'savas:asilmis,asilmis', kt: 'Orman müziği sevmedi.' });
O('agackonus', 'orman', 'Konuşan Kütük', 'kutuk', '"Üstüme oturma," diyor kütük. Zaten oturmuş birinin izi var.', { y: 'Özür dile', e: 'xp8 can5', t: '"Sorun değil. Kimse sormuyor hiç." Mantarlarından ikram ediyor.' }, { y: 'Yol sor', z: ['akl', 12], e: 'gor6 xp12', t: 'Kökleri uzunmuş, çok şey biliyormuş.', ke: 'hrk-4', kt: 'Uzun uzun anlatıyor. Çok uzun.' }, { y: 'Yine de otur', z: ['guc', 14], e: 'can12 kul1', t: 'Kütük susuyor. Rahatmış.', ke: 'can-5', kt: 'Kütüğün dişleri varmış.' });
O('orumcekag', 'orman', 'İpek Beşik', 'orumcek', 'Ağın içinde bir beşik. İçindeki kıpırdıyor ve gülüyor.', { y: 'Beşiği aç', z: ['cev', 13], e: 'esya:muska xp15', t: 'Bir muska ve bir çıngırak. Gülen, çıngırakmış.', ke: 'savas:orumcek,orumcek', kt: 'Gülen, örümcekmiş.' }, { y: 'Ağı yak', e: 'savas:orumcek xp12 altin8', t: 'Anne eve erken geliyor.' });
O('mantarcember', 'orman', 'Mantar Çemberi', 'mantar', 'Mavi mantarlar çember çizmiş. İçinde zaman farklı akıyor: bir yaprak yukarı düşüyor.', { y: 'Çembere gir', z: ['ira', 13], e: 'dinlen vurus-1 xp10', t: 'Bir gece uyuyorsun. Dışarıda bir nefes geçmiş.', ke: 'vurus1 can8', kt: 'Bir nefes duruyorsun. Dışarıda Çan bir kez daha çalmış.' }, { y: 'Mantar topla', z: ['akl', 11], e: 'esya:iksir esya:zehirsise', t: 'Biri şifa, biri değil. Hangisi hangisi, biliyorsun.', ke: 'dur:zehir:3', kt: 'Bilmiyormuşsun.' });
O('avci', 'orman', 'Tuzaktaki Adam', 'haydut', '"Ayağım!" diyor kapandaki adam. Kapan paslı. Bacağı değil.', { y: 'Kapanı aç', z: ['guc', 12], e: 'xp15 esya:?0', t: 'Gerçekten yaralıymış. Çantasındakini veriyor.', ke: 'savas:haydut,haydut', kt: 'Kapan sana kurulmuş.' }, { y: 'Tuzağı fark et', z: ['akl', 13], e: 'altin20 xp20', t: '"Bacağın öbür tarafta," diyorsun. Uzun bir sessizlik. Sana sus payı veriyor.', ke: 'altin-8', kt: 'Sen konuşurken arkadaşı kesenle ilgilenmiş.' });
O('bogulan', 'batak', 'Sudaki El', 'suluk', 'Sudan bir el çıkıyor ve sana el sallıyor. Sonra parmağını şıklatıyor.', { y: 'Eli tut', z: ['guc', 13], e: 'esya:?1 xp15', t: 'El, avucuna bir şey bırakıp iniyor. Kibar bir el.', ke: 'savas:suluk can-3', kt: 'El kibardı. Sahibi değil.' }, { y: 'El salla', e: 'xp8', t: 'Baş parmağını kaldırıyor, batıyor.' });
O('batikkervan', 'batak', 'Batan At Arabası', 'araba', 'Yarısı çamurda bir araba. Arabacı hâlâ kırbaç sallıyor, atı çoktan kemik.', { y: 'Arabayı çek', z: ['guc', 14], e: 'altin30 xp20', t: 'Araba çıkıyor. Arabacı "nihayet" deyip dağılıyor.', ke: 'can-4 hrk-4', kt: 'Çamur seni daha çok sevdi.' }, { y: 'Arabacıya öldüğünü söyle', z: ['ira', 12], e: 'xp20 esya:ruhsise', t: '"Biliyorum," diyor. "Ama yük var." Yükünü sana veriyor.', ke: 'savas:iskelet', kt: 'Bunu daha önce kimse yüzüne söylememiş.' });
O('atesbocegi', 'batak', 'Yanlış Yıldızlar', 'i_ruh_sise', 'Suyun üstünde yıldızlar var, gökte yok. Biri göz kırpıyor.', { y: 'Bir yıldız yakala', z: ['cev', 13], e: 'esya:ruhsise xp15', t: 'Şişeye koyuyorsun. Isıtmıyor ama yalnızlığı azaltıyor.', ke: 'dur:mihli:1 can-3', kt: 'Bir adım fazla attın.' }, { y: 'Yıldızları takip et', z: ['akl', 13], e: 'gor6 xp15', t: 'Seni kuru bir sırta çıkarıyorlar.', ke: 'savas:bataklik_cadisi', kt: 'Seni sahiplerine götürüyorlar.' });
O('kurbaga', 'batak', 'Kurbağa Mahkemesi', 'boss_yutan', 'On iki kurbağa, bir taş kürsü. "Sanık geç kaldı," diyor en büyüğü sana bakıp.', { y: 'Suçu kabul et', e: 'altin-5 kul-2 xp10', t: 'Beş altın ceza. Adil. İçin rahatlıyor, ne yaptığını bilmesen de.' }, { y: 'Kendini savun', z: ['akl', 14], e: 'xp30 altin15', t: 'Beraat. Tazminat olarak on beş altın. Biri kürsüye atlayıp alkışlıyor.', ke: 'dur:zehir:2', kt: 'Dil çıkarıyorlar. Hepsi. Uzun.' });
O('tuzcocuk', 'tuz', 'Tuzdan Oda', 'heykel', 'Çatısı olmayan bir ev. Masada dört tuz figür yemek yiyor. Beşinci sandalye boş, taze bir tabak var.', { y: 'Otur, ye', z: ['ira', 13], e: 'can14 xp12', t: 'Çorba sıcak. Kimse kıpırdamıyor. Kalkarken biri elini tutuyor, bırakıyor.', ke: 'can-5 dur:mihli:1', kt: 'Kalkamıyorsun. Neredeyse hiç.' }, { y: 'Gümüşleri topla', e: 'altin20 savas:tuz_heykeli', t: 'Baba figürü sandalyesini itiyor.' });
O('yanki', 'tuz', 'Yankı', 'sutun', 'Sesin yankılanıyor ama yankı başka bir cümle söylüyor: "Arkana bakma."', { y: 'Arkana bak', z: ['cev', 13], e: 'xp20 altin12', t: 'Arkandaki de şaşırıyor. Cüzdanını düşürüp kaçıyor.', ke: 'savas:hayalet', kt: 'Bakma demişti.' }, { y: 'Bakma', e: 'xp10 dur:siper:2', t: 'Nefesini ensende hissediyorsun. Sonra hissetmiyorsun.' });
O('kumsaati', 'tuz', 'Tuz Saati', 'i_ruh_sise', 'İnsan boyunda bir kum saati. Son taneler düşüyor. Üstünde "ÇAN" yazıyor.', { y: 'Saati çevir', z: ['guc', 15], e: 'vurus-1 xp25', t: 'Bir vuruşluk zaman kazandın. Belki de çaldın.', ke: 'can-5', kt: 'Kıpırdamıyor. İçindeki tuz sana bakıyor.' }, { y: 'Camı kır', e: 'altin10 esya:tuzkese esya:tuzkese vurus1', t: 'Tuz avuç avuç dökülüyor. Uzakta bir vuruş daha.' });
O('ressam', 'tuz', 'Tuz Ressamı', 'hayalet', 'Bir hayalet, duvara denizi çiziyor. Mavi boyası bitmiş. "Maviyi hatırlıyor musun?"', { y: 'Tarif et', z: ['ira', 12], e: 'xp22 kul-1', t: 'Anlatıyorsun. Duvar ıslanıyor. Martı sesi.', ke: 'xp8', kt: 'Anlatamıyorsun. İkiniz de susuyorsunuz.' }, { y: 'Kanını ver', e: 'can-6 esya:yuzuk', t: '"Mor da olur," diyor. Eski yüzüğünü bırakıyor.' });
O('cigsesi', 'dag', 'Çığ', 'kaya_buyuk', 'Dağ boğazını temizliyor.', { y: 'Koş!', z: ['cev', 13], e: 'hrk6 xp15', t: 'Arkandaki dünya beyaza dönüyor. Sen önündesin.', ke: 'can-7', kt: 'Dünya beyaz, sonra siyah, sonra çok soğuk.' }, { y: 'Kayaya tutun', z: ['guc', 13], e: 'xp15', t: 'Kaya kalıyor. Sen de.', ke: 'can-6 hrk-4', kt: 'Kaya da geliyormuş.' }, { y: 'Dağdan özür dile', z: ['ira', 14], e: 'xp25 esya:?0', t: 'Dağ bir süre düşünüyor. Sana geçmiş bir yolcudan kalanları yuvarlıyor.', ke: 'can-6', kt: 'Geç kalmış bir özür.' });
O('donmus', 'dag', 'Donmuş Kervan', 'araba', 'Bir kervan, tek kare hâlinde donmuş. Kervanbaşının eli açık, bir anahtar sunuyor.', { y: 'Anahtarı al', z: ['cev', 11], e: 'esya:sandikanahtar xp15', t: 'Üstünde küçük bir şapel kazılı. Parmakları bir an ısınıyor.', ke: 'can-4', kt: 'Eli kapanıyor.' }, { y: 'Ateş yak', e: 'can6 savas:hayalet xp15', t: 'Buz çözülüyor. İçindekiler her zaman teşekkür etmez.' });
O('keci', 'dag', 'Bilge Keçi', 'kaya2', 'İmkânsız bir çıkıntıda bir keçi duruyor. "Nasıl çıktın?" diye soruyor sana.', { y: 'Tırman', z: ['cev', 14], e: 'gor7 xp20', t: 'Yukarıdan her yer görünüyor. Keçi "manzara için" diyor.', ke: 'can-5', kt: 'İnişin daha hızlı.' }, { y: 'Felsefe yap', z: ['akl', 13], e: 'xp25', t: 'Keçi ikna oluyor. Atlıyor. İyi, keçiler atlar.', ke: 'xp5', kt: 'Keçi esniyor.' });
O('kizilyarik', 'kizil', 'Kızıl Yarık', 'diken', 'Yerde bir yarık, içinden sıcak nefes geliyor. Dipten kendi sesin "Atla" diyor.', { y: 'Bir şey at (10 altın)', k: 'altin:10', e: 'altin-10 kul-2 xp15', t: 'Ses "Olur" diyor ve susuyor.' }, { y: 'Yarığı atla', z: ['guc', 13], e: 'xp20 hrk4', t: 'Havada geçirdiğin an uzun sürüyor.', ke: 'can-7', kt: 'Neredeyse.' }, { y: 'Dinle', z: ['ira', 14], e: 'xp15 esya:lanetmuska g:muskali=1', t: 'Yarık sana bir muska uzatıyor. Ağlıyor. Lanetli ama güçlü.', ke: 'kul2', kt: 'Kendi sesin ikna edici.' });
O('mureit', 'kizil', 'Çırak Zangoç', 'can_rahibi', 'Küçük bir rahip çanını düşürmüş, ağlıyor. "Çalmazsam beni de içine atacaklar."', { y: 'Kaçmasına yardım et', z: ['ira', 13], e: 'xp30 vurus-1', t: 'Cübbesini yakıyor, altında köylü çocuğu. Güneye koşuyor. O çan bir daha çalmıyor.', ke: 'savas:can_rahibi,can_rahibi', kt: 'Ustaları yakınmış.' }, { y: 'Çanını kır', e: 'savas:can_rahibi xp15', t: 'Kırık çanın sesi hâlâ gidiyor.' });
O('adlar', 'kizil', 'İsim Duvarı', 'dikilitas', 'Duvarda binlerce isim, çanın her vuruşunda bir tane daha beliriyor. Sıradaki harf senin adının ilk harfi.', { y: 'Harfi sil', z: ['cev', 13], e: 'xp25 dur:siper:4', t: 'Duvar şaşırıyor. Sonra başka bir isme geçiyor. Kimin olduğuna bakmıyorsun.', ke: 'can-6 xp8', kt: 'İkinci harf de beliriyor.' }, { y: 'Kendin yaz, yanlış yaz', z: ['akl', 14], e: 'xp30 kul-2', t: 'Ölüm bir süre yanlış birini arayacak.', ke: 'kul1', kt: 'Doğru yazmışsın. Alışkanlık.' });
O('gecelambası', '*', 'Gece Bekçisi', 'fenerci', 'Elinde sönük fenerle bir bekçi: "Saat kaç?" Hiçbir cevabı beğenmiyor.', { y: '"Çok geç."', e: 'xp10 can5', t: '"Doğru," diyor, ilk defa gülümseyerek. Yoluna senden önce bakıyor.' }, { y: 'Fenerini yak', k: 'sinif:fenerci', e: 'xp25 gor6 kul-1', t: 'İki alev selamlaşıyor. Bekçi saatini senin fenerine göre kuruyor.' }, { y: 'Saatini çal', z: ['cev', 14], e: 'altin25 vurus1', t: 'Saat altın. Çan da onu arıyormuş.', ke: 'can-4', kt: 'Bekçi hızlı. Yüz yıldır bekliyor.' });
O('dilsizozan', '*', 'Dilsiz Ozan', 'agitci', 'Ozan ağzını açıyor, ses yok. Kopuzunu sana uzatıyor.', { y: 'Çal', z: ['cev', 12], e: 'h.dur:cosku:3 xp12', t: 'Ozan ağlıyor. Demek böyle bir şeymiş.', ke: 'xp5', kt: 'Ozan nazikçe kopuzu geri alıyor.' }, { y: 'Onun yerine söyle', k: 'sinif:agitci', e: 'h.dur:cosku:5 xp30 kul-1', t: 'Dudaklarını okuyup söylüyorsun. Hayatının en iyi performansı, ikinizin de.' }, { y: 'Para ver (5 altın)', k: 'altin:5', e: 'altin-5 xp10 soylenti', t: 'Paranın arkasına bir şey çizip geri veriyor.' });
O('cellatkuyrugu', '*', 'Gönüllü Suçlu', 'haydut', '"Beni cezalandır," diyor yol ortasında diz çökmüş bir adam. "Kimse yapmıyor."', { y: 'Suçun ne?', z: ['akl', 12], e: 'xp18 altin15', t: 'Bir ekmek çalmış, kırk yıl önce. Fazlasıyla ödemiş. Sana altınını verip kalkıyor.', ke: 'xp6', kt: 'Söylemiyor. Bu daha kötü.' }, { y: 'Hükmü ver: "Affedildin"', k: 'sinif:cellat', e: 'xp30 kul-2', t: 'Baltayı omzuna hafifçe koyuyorsun. İkiniz de ağlıyorsunuz. Kimse bunu bilmeyecek.' }, { y: 'Yürü geç', e: 'kul1', t: 'Arkandan "Lütfen," diyor.' });
O('sise', '*', 'Sahipsiz Laboratuvar', 'simyaci', 'Çalıların arasında kurulu bir imbik, hâlâ damlıyor. Yanında not: "TADINA BAKMA."', { y: 'Tadına bak', e: 'zar:can10/dur:zehir:3/st:akl1/kul2/hrk8', t: 'Yine de baktın.' }, { y: 'Karışımı tamamla', k: 'sinif:simyaci', e: 'esya:iksir esya:zehirsise esya:ruhsise xp20', t: 'Notun arkasında: "Aferin. Sen bizdensin."' }, { y: 'Şişeleri topla', z: ['cev', 12], e: 'esya:zehirsise esya:iksir', t: 'İkisi sağlam.', ke: 'can-4', kt: 'İkisi değildi.' });
O('acikmezar', '*', 'Sana Göre Bir Mezar', 'mezar1', 'Yol kenarında taze kazılmış bir mezar. Ölçüsü tam sana göre. Kürek saplı duruyor.', { y: 'Uzan, dene', z: ['ira', 13], e: 'dinlen xp12', t: 'Şaşırtıcı derecede rahat. Yıldızları sayıp kalkıyorsun.', ke: 'savas:mezar_gulu', kt: 'Komşun var.' }, { y: 'Doldur', k: 'sinif:mezarci', e: 'xp28 kul-2 esya:iksir', t: 'İşini biliyorsun. Dipte birinin sakladığı şişe varmış.' }, { y: 'Küreği al', e: 'altin8', t: 'Satarsın.' });
export const OLAYLAR = Object.keys(KART).filter(k => k.startsWith('o_'));
// Can her vurdugunda dunya olayi
export const VURUS = [
  { b: 'Mezarlar açıldı', m: 'Vuruşla birlikte toprak kabardı.', e: 'dogur:iskelet:3' }, { b: 'Kurt gecesi', m: 'Uluma dört yandan geliyor.', e: 'dogur:kul_kurdu:4' }, { b: 'Sessiz pazar', m: 'Tüccarlar ucuza satıp kaçıyor. Dükkânlarda indirim.', e: 'b:indirim' },
  { b: 'Küllü yağmur', m: 'Herkes biraz daha gri.', e: 'h.can-3' }, { b: 'Uykusuz ölüler', m: 'Hayaletler yolları tutuyor.', e: 'dogur:hayalet:3' }, { b: 'Kısa bir güneş', m: 'Bir an bulutlar aralandı.', e: 'h.can8' },
  { b: 'Çana tapanlar', m: 'Rahipler yürüyüşe geçti.', e: 'dogur:can_rahibi:3' }, { b: 'Göçen yarasalar', m: 'Gökyüzü kıpırdıyor.', e: 'dogur:yarasa:4' }, { b: 'Devin öfkesi', m: 'Dağ titredi.', e: 'dogur:dev:1' }, { b: 'Zırhların yürüyüşü', m: 'Boş zırhlar kuleden iniyor.', e: 'dogur:bos_zirh:2' }];
export const DUKKAN = {
  demirci: ['kilic', 'topuz', 'uzunyay', 'zincir', 'kalkan', 'migfer'], pazar: ['iksir', 'ekmek', 'ekmek', 'zehirsise', 'harita', 'tuzkese', 'muska'], cadi: ['iksir', 'ruhsise', 'zehirsise', 'asa', 'yuzuk', 'lanetmuska'], gezgin: ['iksir', 'ruhsise', 'harita', 'ekmek', 'buhurdan', 'kargatirnak', 'gumus'],
};
export const GANIMET = [['iksir', 'ekmek', 'harita', 'tuzkese', 'zehirsise', 'kilic', 'ruhsise'], ['gumus', 'topuz', 'uzunyay', 'asa', 'buhurdan', 'zincir', 'kalkan', 'migfer', 'yuzuk', 'muska', 'kargatirnak'], ['plaka', 'devdisi', 'gozcualevi', 'kizilkilic']];
export const DURUM = { sersem: 'Sersem', mihli: 'Mıhlı', zehir: 'Zehir', yanma: 'Yanma', korku: 'Korku', siper: 'Siper', cosku: 'Coşku', erime: 'Erime' };
export const XP = [0, 70, 190, 370, 620, 950, 1370, 1900, 2560];
export const TOPLA = { isim: { ad: 'Kayıp künye', m: 'mezar2' }, cicek: { ad: 'Ay çiçeği', m: 'i_cicek' }, iz: { ad: 'Haydut izi', m: 'kemik_yigini' }, kemence: { ad: 'Batık kemençe', m: 'i_kemence', esya: 'kemenceeski' } };
