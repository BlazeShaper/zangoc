# Zangoç

[English](README.md) · **Türkçe**

Arkadaşlarla tarayıcıda oynanan, 1-6 kişilik, karanlık folk-fantazi co-op masa oyunu. Çan on iki kere vurmadan Çan Dili'nin üç parçasını bulup kuledeki Zangoç'u durdurmanız gerekiyor.

**[Tarayıcıda tek başına oyna](https://blazeshaper.github.io/zangoc/)**: kurulum yok, boş yerleri botlar doldurur.

![Savaş](belge/savas.jpg)

## Arkadaşlarla oynamak (Windows)

1. Bu sayfada **Code > Download ZIP** ile indir ve klasöre çıkar.
2. `BASLAT.bat` dosyasına çift tıkla. İlk açılışta davet linki için Cloudflare'in tünel aracı (yaklaşık 50 MB) bir kere iner.
3. **Oyun kur, arkadaşlarını çağır > Linki kopyala.** Linke tıklayan arkadaşın adını yazıp girer; kurulum ve hesap gerekmez.

Siyah pencere açık kaldığı sürece oda yaşar, oyun `kayitlar/` klasörüne kendiliğinden kaydedilir. Link her açılışta değişir.

`Zangoc.exe` imzasız olduğu için Windows uyarı gösterebilir. Exe'yi çalıştırmak istemezsen Node.js 18+ ile: `node yedek-sunucu.mjs`

## Oyun

- Sıra tabanlı: her Yeminli sırayla oynar, sonra düşmanlar. Yapacağın bitince sıra kendiliğinden geçer. İstersen lobide "Hep birlikte" düzeni seçilir.
- Eksik kişileri bot yoldaşlar tamamlar.
- "Hedefe yürü" izlediğin göreve götürür, düşmana tıklamak yaklaşıp vurur.
- 6 sınıf, 26 görev, 39 yol olayı, 34 yer, 16 düşman türü, 4 boss, 4 son.
- Atlas: bulunan her yer, eşya ve yaratık 3B modeliyle incelenir.

| Tuş | İş |
| --- | --- |
| Boşluk | saldır ya da ilerle |
| R / E | hedefe yürü / içeri gir |
| 1-5, F, G | yetenekler, saldırı, iksir ya da kamp |
| M, I | atlas, çanta |
| Enter | turu bitir |

![Atlas](belge/atlas.jpg)

## Klasörler

- `web/` oyun. Görevler, olaylar ve denge `web/js/veri.js`, kurallar `web/js/cekirdek.js`, botlar `web/js/bot.js`.
- `motor/` modelleri yontan C++ motoru (SDF, surface nets, sadeleştirme, köşe boyası). Bütün modeller `m_*.cpp` içinde koddur.
- `ses/` müzik ve efektleri üreten C++ sentezleyici, notalar `ses/nota/`.
- `sunucu/` C++ HTTP + WebSocket sunucusu.
- `arac/` testler: `node arac/denetim.mjs 12` veriyi denetler ve botlarla baştan sona oyun oynatır.

## Derlemek

```sh
cd motor && ./yap.sh && ./demirhane ../web/veri/modeller.bin
cd ses && g++ -std=c++17 -O3 -ffast-math ses.cpp -o ses && ./ses muzik nota/menu.txt menu.wav
g++ -std=c++17 -O2 sunucu/sunucu.cpp -lpthread -o zangoc            # Linux
x86_64-w64-mingw32-g++ -std=c++17 -O2 -static sunucu/sunucu.cpp -lws2_32 -o Zangoc.exe
```

## Üçüncü taraf

three.js (MIT). Grenze Gotisch, Alegreya ve Alegreya Sans yazı tipleri (SIL OFL). Lisans metinleri ilgili klasörlerde.
