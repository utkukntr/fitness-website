# EKFit — Proje Rehberi, Şartname Analizi ve Geliştirme Kuralları (`agents.md`)

Bu doküman; **EKFit** web sitesi projesinin hem **Web Tasarım ve Programlama Dersi Final Projesi** şartnamesine tam uyumunu hem de gelecekte **gerçek bir işletmenin (EKFit Butik Spor Stüdyosu) kurumsal web sitesi** olarak kullanılmasını sağlamak için tek kaynak (source of truth) rehberidir.

> **Önemli İlke — Maksimum Sadelik ve Anlaşılabilirlik:**
> Proje **bireysel (1 kişi)** olarak geliştirilmektedir ve teslim için **2 hafta** süre vardır. `Node.js` ve `SQLite` sıfırdan öğrenilerek uygulanacağı için yazılacak her kod **olabildiğince basit, az dosyalı, okunaklı, Türkçe yorumlu ve 5 dakikalık final videosunda rahatça açıklanabilir** olmalıdır. Gereksiz soyutlamalar, ağır kütüphaneler ve karmaşık mimariler kullanılmayacaktır.

---

## 1. Proje Kimliği ve Netleştirilmiş Kapsam

- **İşletme:** **EKFit** — Altayçeşme (Maltepe, İstanbul) konumunda yer alan, genel salon kullanımına kapalı, %100 randevulu ve birebir (Personal Training) çalışan butik spor stüdyosu.
- **Branşlar:** Fitness, Boks, Pilates.
- **Teslim Türü:** **Bireysel Proje (1 kişi)** — Şartname gereği **en az 5 sayfa** zorunludur (planlanan: **6 sayfa**).
- **Kapsam Kararları (Basic & Odaklı Sürüm):**
  - **Randevu / İletişim:** Site üzerinden randevu formu veya veritabanı kaydı **yapılmayacaktır**. Randevular mevcut **WhatsApp API linki** üzerinden alınmaya devam edecektir.
  - **Üst Navbar (Header):** Mevcut yapıya ek olarak WhatsApp ikonunun yanına **Instagram logosu ve linki** (`https://www.instagram.com/ekfit.official/?hl=tr`) eklenecektir. Instagram logosu, kullanıcının WhatsApp ikonunda uyguladığı **aynı inline SVG + CSS hover yöntemiyle** (`assets/images/icons/instagram-brands-solid-full.svg` içindeki path + `fill="currentColor"`) eklenecektir.
  - **Galeri (`galeri.html`):** Statik olarak **grid düzeninde** birkaç stüdyo/branş fotoğrafı sergilenecek; alt kısmına Instagram bağlantısıyla (`https://www.instagram.com/ekfit.official/?hl=tr`) **"Daha fazlası burada"** yönlendirmesi eklenecektir (veritabanı gerekmez).
  - **Blog (`blog.html`) — Node.js + SQLite Odak Noktası:** `Node.js` ve `SQLite` **yalnızca Blog sistemi** için kullanılacaktır. Yazılar SQLite'tan çekilip **Bootstrap 5.3 Cards** bileşeni ile **grid** halinde dizilecektir. Blog görselleri şimdilik projedeki hazır fotoğraflardan (`<select>`) seçilecektir.
  - **Admin Paneli (`admin.html`):** Basit şifre korumasıyla **yeni blog yazısı ekleme** ve mevcut **blog yazılarını silme** işlevlerine sahip olacaktır. Yeni blog eklendikçe `blog.html` sayfasına otomatik olarak yeni bir Bootstrap Card eklenecek, silindikçe kalkacaktır.
  - **Bootstrap Sürümü:** Mevcut **Bootstrap 6.0.0-alpha.2** sürümü korunacaktır (anasayfadaki çoklu öğeli carousel `--bs-carousel-items: 3` yapısının bozulmaması için); Blog sayfasındaki Bootstrap Cards grid yapısı da aynı şekilde bu sürümle uyumlu olarak kullanılacaktır.
  - **Mobil Uyumluluk (Responsive):** Kesinlikle yapılacaktır; ancak **en son aşamada (final fazında)** uygulanacaktır.

---

## 2. Final Projesi Şartnamesi Analizi (`.docx` Gereksinimleri)

Teslim edilen ders şartnamesine göre **eksik veya hatalı dosya gönderimi doğrudan başarısızlık sebebi** sayılmaktadır:

### 2.1. Teknoloji Kısıtları (Kesin Kural)
- **İzin Verilen Teknolojiler:** `HTML`, `CSS`, `JavaScript`, `Node.js`, `SQLite` ve `Bootstrap`.
- **Yasaklı Teknolojiler:** Bu diller dışında hiçbir dil kabul edilmeyecektir (PHP, Python, C#, Java, TypeScript/TSX vb. kullanılmamalıdır).

### 2.2. Sayfa (Form) Sayısı Şartı
- **Bireysel Proje (Seçilen):** En az **5 sayfa (form)**.
  - Planlanan 6 sayfa: `index.html`, `hakkimizda.html`, `branslar.html`, `galeri.html`, `blog.html`, `admin.html`.

### 2.3. Zorunlu Teslim Dokümanları ve Kuralları
1. **Canlı Yayın (Ücretsiz Platform):**
   - Web sitesi ücretsiz bir platforma yüklenmeli (Node.js + SQLite destekleyen, örn. Render.com).
   - Projenin çalışıp çalışmadığı doğrudan bu canlı link üzerinden kontrol edilecektir.
2. **Word Dokümanı (En fazla 6 sayfa — arkalı önlü):**
   - Öğrenci **Ad, Soyad, Numara ve Bölüm** bilgileri yer almalıdır.
   - İsim ve soyisimden hemen sonra canlı web sitesinin linki **kalın puntoyla (bold)** görülebilir şekilde eklenmelidir.
   - Web sayfası tanıtımına geçmeden önce **video erişim linki** eklenmelidir.
   - Tasarlanan sayfaların görselleri ve ilgili sayfalara ait kodlar düzenli biçimde paylaşılmalıdır.
   - **Teslim:** Hem **elden** (bildirilecek günde) hem de **ALMS** üzerinden teslim edilecektir. ALMS'ye **video yüklenmeyecek, sadece erişim linki** eklenecektir.
3. **5 Dakikalık Video Sunum:**
   - Öğrencinin **yüzü açıkça görünmeli** ve **sesi net duyulmalıdır** (aksi halde proje kabul edilmez).
   - **Giriş:** Ad, numara, dersin adı, öğretim elemanı ve proje konusu.
   - **Anlatım Sırası:**
     1. Önce projenin **çalışır hali** (canlı/tarayıcı üzerinde).
     2. Ardından **proje arka plan düzeni** (klasör yapısı, sayfa isimlendirmeleri, proje düzeni).
     3. **Hata kontrolleri**.
     4. Kodların **5 dakikaya sığacak şekilde** açıklaması.
   - **Paylaşım İzni:** Video bağlantısı `buketisler@topkapi.edu.tr` adresine paylaşılmalı ve erişim yetkisi verilmelidir.

### 2.4. Değerlendirme Kriterleri (Toplam 100 Puan)

| Kriter | Puan | EKFit İçin Hedef Karşılığı |
| --- | :---: | --- |
| Video kendini tanıtma giriş yapmış mı? | **5** | İsim, numara, ders, öğretim elemanı, proje konusu + yüz/ses netliği |
| Çalışıyor mu? | **35** | Ücretsiz canlı linkte tüm 6 sayfanın + Blog API & SQLite kaydının sorunsuz çalışması |
| Proje Düzeni | **15** | Sade, anlaşılır klasör hiyerarşisi (`server.js`, `db.js`, `public/`, `assets/`) |
| Kod Düzeni, Yazımı, İsimlendirme | **10** | Temiz girintileme, tutarlı isimlendirme, sözdizimi hatasız kod, kısa Türkçe yorumlar |
| Hata Kontrolü | **5** | Admin form doğrulama (boş alan/şifre), `try/catch`, API 400/401/500 hata yönetimi, `404` |
| Tasarım | **10** | Koyu tema bütünlüğü, tipografi, galeri/blog gridleri, finalde responsive uyumluluk |
| Component Kullanımı | **5** | Ortak Header & Footer bileşeni + Bootstrap Cards/Carousel/Modal/Alert bileşenleri |
| Öğretim Üyesi Kanaati | **15** | Özenli teslim, çalışan gerçek işletme sitesi, düzenli Word dokümanı ve net sunum |
| **TOPLAM** | **100** | |

---

## 3. Mevcut Kod Tabanı Analizi (Şimdiye Kadar Yapılanlar)

Proje şu an tamamen **statik frontend (HTML + CSS + 21 satır JS)** aşamasındadır.

### 3.1. Mevcut Dosya Yapısı ve Durum Özeti

| Dosya / Klasör | Satır | Mevcut Durum | Açıklama |
| --- | :---: | --- | --- |
| `index.html` | 120 | Kısmen tamamlandı | Video hero, hakkımızda özeti, 8 görselli yorum carousel'i var. `<footer>` boş. |
| `hakkimizda.html` | 105 | Kısmen tamamlandı | 3 tanıtım bölümü + koyu filtreli Google Maps embed var. `<footer>` yok. |
| `branslar.html` | 130 | Kısmen tamamlandı | Fitness, Boks, Pilates için 3'lü fotoğraf alanları, badge'li başlıklar ve açıklamalar var. |
| `galeri.html` | 57 | **Boş iskelet** | Sadece `<header>` kopyalanmış, içerik yok. |
| `blog.html` | 58 | **Boş iskelet** | Sadece `<header>` kopyalanmış, içerik yok. |
| `assets/css/layout.css` | 83 | Temel stil hazır | Siyah zemin, sabit koyu header, taşan logo, `nav-underline` renkleri, `.hidden`/`.show`. |
| `assets/css/index.css` | 58 | Temel stil hazır | Hero, `.about` flex düzeni, `.comments` alt boşluğu. |
| `assets/css/hakkimizda.css` | 85 | Temel stil hazır | 3 tanıtım satırı (CSS tekrarı var) ve koyu harita filtresi. |
| `assets/css/branslar.css` | 30 | Temel stil hazır | Branş görsel satırları ve alt boşluklar. |
| `assets/css/galeri.css` | 0 | **Boş** | Henüz yazılmamış. |
| `assets/css/blog.css` | 0 | **Boş** | Henüz yazılmamış. |
| `assets/js/animasyon.js` | 21 | Çalışır durumda | `IntersectionObserver` ile scroll reveal animasyonu (`.hidden` -> `.show`). |
| `assets/images/` & `assets/videos/` | — | Medya hazır | `hero.mp4`, `logo.png`, `about.png`, `salon1-3.png`, `branches/*` (9), `comments/1-8.png`, `icons/whatsapp.svg`, `icons/instagram-brands-solid-full.svg`. |

### 3.2. Mevcut Tasarım Sistemi (Korunacak Marka Kimliği)
- **Tema:** Koyu (Dark Fitness) — Arka plan `#000000`, Header `rgba(21, 21, 21, 0.70)`.
- **Vurgu Renkleri:** Hover `#da0000`, Aktif/Vurgu `#ff0000`, Metin `#ffffff`.
- **Tipografi:** Google Fonts — `New Amsterdam` (Header/Navigasyon) ve `Tomorrow` (Ana metinler).
- **Animasyon:** Scroll tabanlı blur + slide-up açılış (`animasyon.js`).
- **İletişim:** WhatsApp API linki (`+90 536 057 34 78`), Altayçeşme Google Maps konumu + eklenecek Instagram profili.

### 3.3. Mevcut Kodda Tespit Edilen Hatalar (Düzeltilmesi Gerekenler)
1. **HTML Sözdizimi Hataları:**
   - **5 HTML dosyasının tamamında** `<nav>` içinde Branşlar linkinden sonra fazladan kapanmış `</li>` etiketi var (`index.html:37`, `hakkimizda.html:38`, `branslar.html:43`, `galeri.html:37`, `blog.html:37`) ve Blog `<li>` maddesinde `class="nav-item"` eksik.
   - `index.html:101-107` satırlarında `comments/2.png""`–`comments/8.png""` arasında fazladan çift tırnak (`""`) var.
   - `hakkimizda.html:85-89` satırlarında `.third` içinde `.img-3`/`.text-3` yerine yanlışlıkla `class="img-2"` ve `class="text-2"` kullanılmış.
   - `index.html:79` satırındaki `about.png` görselinde `alt` özelliği eksik.
2. **Dil ve Bilinçli Bırakılan Yer Tutucu:**
   - Tüm sayfalarda `<html lang="en">` kullanılmış (`lang="tr"` olmalı).
   - `hakkimizda.html:74` satırındaki `[X] m²` ifadesi kullanıcı tarafından **bilinçli olarak bırakılmıştır**; metrekare kesinleşince kullanıcı kendisi dolduracaktır (**dokunulmayacaktır**).
3. **Koyu Tema Metin Rengi Riski:**
   - `layout.css`'te `body { background-color: rgb(0, 0, 0); }` var ancak varsayılan beyaz metin rengi (`color: #ffffff;` / `data-bs-theme="dark"`) tanımlı değil.
4. **Bootstrap Sürüm Uyumsuzluğu Riski (`6.0.0-alpha.2` vs `5.3`):**
   - Mevcut sayfalarda alfa sürüm olan `bootstrap@6.0.0-alpha.2` kullanılıyor (anasayfadaki 3'lü carousel `--bs-carousel-items: 3` için).
   - Blog sayfasında **Bootstrap 5.3 Cards** hedefleniyor. Kararlı **Bootstrap 5.3.x** sürümüne geçmek (ve anasayfadaki yorum carousel'ini 5.3 uyumlu basit 3'lü kaydırma yapmak) canlı yayında beklenmedik alfa kırılmalarını önler.
5. **Dosya Yolu (Path) Tutarsızlığı:**
   - Göreceli (`assets/css/layout.css`, `assets/js/animasyon.js`) ve kökten başlayan (`/assets/css/index.css`, `/assets/images/logo.png`) yollar karışık kullanılmış. Express ile sunulduğunda tamamı `/assets/...` olarak standartlaştırılmalıdır.
6. **Kod Tekrarı ve Atıl Kodlar:**
   - `<header>` 5 dosyaya kopyala-yapıştır yapılmış; ortak component yapısına alınmalı ve içine Instagram ikonu eklenmelidir.
   - `hakkimizda.css` içindeki `.first`/`.second`/`.third` stilleri 3 kez tekrar ediyor; tek ortak sınıfa indirgenebilir.
   - `branslar.css` içindeki `.caption` sınıfı kullanılmıyor; `index.html` içindeki inline `style="..."` kuralları CSS'e taşınmalı; dış bağlantılara `target="_blank" rel="noopener noreferrer"` eklenmeli; aktif sayfa için `active` sınıfı uygulanmalı.

---

## 4. `.docx` Şartnamesine Kıyasla Eksiklikler (Güncel Kapsama Göre)

### 4.1. Kritik Eksiklikler (Önce Yapılacaklar)
1. **Node.js Sunucusu Eksik (`server.js` + `package.json`):**
   - Express ile statik dosyaları (`public/`) sunan ve blog API'sini (`/api/blogs`) sağlayan minimal sunucu henüz yok.
2. **SQLite Veritabanı Eksik (`database/db.js`):**
   - Tek bir basit `blogs` tablosu oluşturan, sunucu ilk açıldığında örnek 2-3 blog yazısı ekleyen (seed) ve yeni blog kaydeden SQLite katmanı henüz yok.
3. **Boş Sayfalar & Admin Paneli Eksik:**
   - `galeri.html` (fotoğraf grid'i + altta "Daha fazlası burada" Instagram yönlendirmesi) boş.
   - `blog.html` (SQLite'tan çekilen yazıları Bootstrap 5.3 Card grid olarak listeleyen sayfa) boş.
   - `admin.html` (yeni blog yazısı ekleme formu + basit şifre kontrolü) henüz yok.
4. **Hata Kontrolü Eksik (5 Puan + Videoda Anlatım Şartı):**
   - Admin formunda boş alan / geçersiz veri / yanlış şifre doğrulaması (hem frontend hem backend).
   - `fetch` ve SQLite işlemlerinde `try/catch` blokları ve kullanıcıya anlamlı hata/başarı mesajı gösterimi (Bootstrap Alert).
   - Bulunamayan sayfalar için basit `404` yönlendirmesi/mesajı.
5. **Component Kullanımı & Ortak Header/Footer (5 Puan):**
   - 5+ sayfada kopyalanan `<header>` yerine ortak JS bileşeni (`header.js` — içinde Logo, Menü, WhatsApp + **Instagram** ikonu, aktif sayfa vurgusu) ve ortak `footer.js` eklenmelidir.
   - Bootstrap bileşenleri (Cards, Carousel, Alert, isteğe bağlı Blog Okuma Modalı) aktif kullanılmalıdır.

### 4.2. Final Aşamasında Yapılacaklar
6. **Mobil Ölçeklendirme (Responsive Tasarım):**
   - Kullanıcı planı gereği tüm temel özellikler çalıştıktan sonra **en son aşamada** `@media` sorguları ve mobil menü (hamburger/collapse) eklenecektir.
7. **Ücretsiz Platforma Canlı Yayınlama (35 Puan):**
   - Node.js + SQLite çalıştıran ücretsiz platforma (örn. **Render.com**) deploy edilip test edilecektir.
   - *Önemli Not:* Ücretsiz servislerde sunucu uyuyup yeniden başladığında disk sıfırlanabildiği için, `server.js` açılışında tablo yoksa otomatik oluşturup örnek blog yazılarını yükleyen (`CREATE TABLE IF NOT EXISTS` + başlangıç seed'i) basit bir fonksiyon bulundurulacaktır.
8. **Akademik Teslim Paketi:**
   - Maksimum 6 sayfalık (arkalı önlü) Word dokümanı (kimlik bilgileri + **kalın canlı site linki** + video linki + görseller/kodlar) -> hem ALMS hem elden teslim.
   - 5 dakikalık yüz & sesli video sunumu -> `buketisler@topkapi.edu.tr` adresine erişim izniyle paylaşım.

---

## 5. Sadeleştirilmiş Hedef Mimari (Videoda 5 Dakikada Anlatılabilir Yapı)

Node.js ve SQLite yeni öğrenildiği için klasör ve dosya sayısı **bilinçli olarak en sade seviyede** tutulmuştur:

```text
EKFit/
├── agents.md                 # Proje rehberi ve analiz dokümanı
├── package.json              # Sadece gerekli 2-3 paket (express, sqlite3 veya better-sqlite3, dotenv)
├── .gitignore                # node_modules, .env
├── server.js                 # Tek dosyada anlaşılır Express sunucusu + Blog API + Hata yakalama
├── database.js               # SQLite bağlantısı, blogs tablosu oluşturma ve başlangıç örnek yazıları
├── ekfit.db                  # Otomatik oluşan SQLite veritabanı dosyası
└── public/                   # Tarayıcıya sunulan tüm HTML/CSS/JS/görsel dosyaları
    ├── index.html            # 1. Anasayfa (Hero, Özet, Yorumlar)
    ├── hakkimizda.html       # 2. Hakkımızda (Vizyon, Mimari, Donanım, Harita)
    ├── branslar.html         # 3. Branşlar (Fitness, Boks, Pilates)
    ├── galeri.html           # 4. Galeri (Grid fotoğraflar + "Daha fazlası burada" Instagram linki)
    ├── blog.html             # 5. Blog (SQLite'tan gelen yazılar -> Bootstrap 5.3 Cards Grid)
    ├── admin.html            # 6. Admin Paneli (Basit şifre + Yeni Blog Ekleme Formu)
    └── assets/
        ├── css/              # layout.css + sayfa CSS'leri (en son fazda responsive eklenir)
        ├── js/
        │   ├── components.js # Ortak <ekfit-header> (WhatsApp + Instagram dahil) ve <ekfit-footer>
        │   ├── animasyon.js  # Scroll reveal animasyonu
        │   ├── blog.js       # /api/blogs'tan yazıları çekip Bootstrap Card olarak ekrana basar
        │   └── admin.js      # Form doğrulama + POST /api/blogs isteği + hata/başarı mesajları
        ├── images/
        └── videos/
```

### 5.1. Minimal SQLite Tablosu (`blogs`)
Sadece 1 tablo kullanılacaktır — videoda anlatması çok kolaydır:
- `id` (`INTEGER PRIMARY KEY AUTOINCREMENT`)
- `title` (`TEXT NOT NULL`) — Blog başlığı
- `content` (`TEXT NOT NULL`) — Blog metni (kartta kısa özet, tıklanınca modalda tamamı veya doğrudan kart metni)
- `image_url` (`TEXT`) — Görsel yolu/linki (boş bırakılırsa varsayılan EKFit görseli kullanılır)
- `created_at` (`DATETIME DEFAULT CURRENT_TIMESTAMP`) — Eklenme tarihi

### 5.2. Minimal API Rotaları (Sadece Blog İçin)
- `GET /api/blogs` — Tüm blog yazılarını yeniden eskiye sıralı olarak döndürür (`blog.html` ve `admin.html` kullanır).
- `POST /api/blogs` — Admin panelinden gelen yeni blog yazısını doğrular (şifre + boş alan kontrolü) ve SQLite'a ekler (`admin.html` kullanır).
- `DELETE /api/blogs/:id` — Admin panelinden istenen blog yazısını şifre doğrulamasıyla SQLite'tan siler (`admin.html` kullanır).

### 5.3. Uygulama Sırası (Adım Adım, Anlaşılır İlerleme)
1. **Faz 1 — Temizlik & Ortak Bileşenler:** Mevcut HTML/CSS hatalarını düzelt, Bootstrap 5.3 kararını uygula, ortak Header (WhatsApp + **Instagram** ikonlu) ve Footer component'ini ekle.
2. **Faz 2 — Galeri Sayfası (`galeri.html`):** Grid düzeninde fotoğrafları yerleştir, altına Instagram linkli "Daha fazlası burada" bölümünü ekle.
3. **Faz 3 — Sade Node.js + SQLite Altyapısı:** `package.json`, `database.js` ve `server.js` dosyalarını adım adım ve her satırı açıklayarak kur (`GET /api/blogs`, `POST /api/blogs` + hata kontrolleri).
4. **Faz 4 — Blog & Admin Sayfaları (`blog.html` & `admin.html`):** Bootstrap 5.3 Cards grid yapısı, yeni blog ekleme formu, frontend/backend hata kontrolleri.
5. **Faz 5 — Mobil Ölçeklendirme (En Son Faz):** Tüm sayfalar ve navbar için responsive `@media` düzenlemeleri.
6. **Faz 6 — Canlı Yayın & Final Teslimi:** Ücretsiz platforma (örn. Render) deploy, test, Word dokümanı (maks. 6 sayfa) ve 5 dakikalık video çekimi.

---

## 6. AI Ajanları İçin Çalışma Kuralları

1. **Sadelik Önceliği:** Öğrenci `Node.js` ve `SQLite` konusunda başlangıç seviyesindedir ve tüm kodu **5 dakikalık videoda sözlü olarak açıklayacaktır**. Her dosya kısa, düz akışlı, gereksiz soyutlamadan uzak ve açıklayıcı Türkçe yorum satırlarıyla yazılmalıdır.
2. **Adım Adım İlerleme:** Kullanıcı onay vermeden tüm projeyi bir anda baştan yazma; her fazda ne eklendiğini ve nasıl çalıştığını sade biçimde açıkla.
3. **Teknoloji Sınırı:** Yalnızca `HTML`, `CSS`, `JavaScript`, `Node.js`, `SQLite` ve `Bootstrap` kullan.
4. **Kapsam Dışına Çıkma:** Randevu/iletişim veritabanı, üyelik sistemi, karmaşık admin yetki panelleri gibi istenmeyen özellikler ekleme. Randevu WhatsApp linki üzerinden yürür; Node.js + SQLite sadece Blog içindir.
5. **Çift Katmanlı Hata Kontrolü:** Blog ekleme ve listeleme akışında hem frontend'de (boş alan kontrolü, `try/catch`, kullanıcıya hata mesajı) hem backend'de (validasyon, yanlış şifre `401`, parametreli SQL `?`, `try/catch`, `500` yanıtı) açık ve gösterilebilir hata kontrolü bulunmalıdır.
6. **Tasarım ve Kod Tarzı Tutarlılığı:** Siyah-kırmızı-beyaz koyu tema (`New Amsterdam` + `Tomorrow`) korunmalıdır. Yeni eklenen parçalar (örn. navbar Instagram ikonu) kullanıcının mevcut kod tarzıyla (inline SVG + `currentColor` + hover `#ff0000`) uyumlu yazılmalıdır ki kullanıcı koda yabancı kalmasın. `hakkimizda.html`'deki `[X] m²` metnine dokunulmamalıdır.
7. **Responsive Zamanlaması:** Mobil ölçeklendirme kodları final fazına bırakılacaktır (erken fazlarda karmaşa eklenmeyecektir).
