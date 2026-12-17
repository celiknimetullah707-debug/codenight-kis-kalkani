# Kış Kalkanı — Modül 1

Bitlis ili ve çevresindeki yerleşimler ile yol ağının kış şartlarındaki durumunu takip etmeye yarayan web uygulaması ve REST API. Yerleşim ve yol verileri kalıcı bir SQLite veritabanına aktarılır; filtreleme, sıralama, renkli graf görünümü ve yol durumu geçmişi takibi tek bir panel üzerinden yapılır.

## Özellikler

* **1.1** `yerlesimler.json` ve `yollar.json` verilerinin kalıcı SQLite (`kis_kalkani.sqlite`) veritabanına aktarılması (JSON yoksa varsayılan veriler kullanılır).
* **1.2** Yerleşim listesi: ilçeye göre filtreleme, ad / rakım / nüfusa göre sıralama.
* **1.3** Yol listesi: durum (`acik`, `riskli`, `kapali`), tip (`asfalt`, `stabilize`, `toprak`) ve hava bölgesine göre filtreleme.
* **1.4** Etkileşimli SVG graf görünümü: yollar durumuna göre renkli (yeşil: açık, turuncu: riskli, kırmızı: kapalı).
* **1.5** Yol durumu güncelleme ve değişiklik geçmişi (`kim`, `ne_zaman`, `eski_durum → yeni_durum`, `gerekce`).
* **1.6** Yerleşim detayı: bağlı yollar ve komşu yerleşimler.
* **1.7** REST API uç noktaları ve anlamlı HTTP hata kodları (olmayan yol → `404`, geçersiz durum → `400`).

## Kurulum

Bilgisayarınızda **Node.js** kurulu olmalıdır. Proje klasöründe terminali (PowerShell) açıp gerekli paketleri kurun:

```bash
npm install
```

## Çalıştırma

Sunucuyu başlatmak için:

```bash
node server.js
```

veya:

```bash
npm start
```

Sunucu başladıktan sonra tarayıcınızdan şu adrese gidin:

```text
http://localhost:3000
```

## API Uç Noktaları

* `GET /api/yerlesimler?ilce=&sirala=&yon=` — Yerleşimleri listeler, filtreler ve sıralar.
* `GET /api/yerlesimler/:id` — Yerleşim detayı, bağlı yollar ve komşular.
* `GET /api/yollar?durum=&tip=&hava_bolgesi=` — Yolları listeler ve filtreler.
* `PATCH /api/yollar/:id/durum` — Yol durumunu günceller ve geçmişe kaydeder (`{ "durum": "riskli", "kim": "Mehmet", "gerekce": "Tipi" }`).
* `GET /api/yollar/:id/gecmis` — Seçili yolun durum değişiklik geçmişini getirir.