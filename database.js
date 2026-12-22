const sqlite3 = require("sqlite3").verbose()

const db = new sqlite3.Database(
    "./database.db",
    sqlite3.OPEN_READWRITE,
    (err) => {
        if (err)
        {
            return console.error(err.message);
        }
        console.log("Baglanti Basarili");
    }
);

db.run(`CREATE TABLE IF NOT EXISTS Admins (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_name TEXT,
    password TEXT
)`, (err) => {
    if (err) return console.error("Admins tablosu hatasi:", err.message);
    console.log("Admins tablosu hazir");
});
/*
// başlangıçta kontrol edebilecek admin hesabı
const adminsqlinsert = `INSERT INTO Admins (user_name, password)
                   VALUES ('ekfit@26','Demir!Pilates99?')`;

db.run(adminsqlinsert, (err) => {
    if (err) {
        return console.error("Admin Eklenemedi:", err.message);
    }
    console.log("Admin Eklendi");
});
*/

db.run(`CREATE TABLE IF NOT EXISTS Blogs (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    baslik TEXT,
    icerik TEXT
)`, (err) => {
    if (err) return console.error("Blogs tablosu hatasi:", err.message);
    console.log("Blogs tablosu hazir");
});

/*
// alan tutucu olarak 3 tane örnek blog yazısı
const blogsqlinsert = `INSERT INTO Blogs (baslik, icerik)
VALUES 
(
    'Ağırlık Antrenmanına Başlarken Bilmeniz Gereken 5 Altın Kural',
    'Ağırlık antrenmanına başlamak, hem fiziksel görünümünüzü hem de genel sağlığınızı dönüştürmek için atabileceğiniz en güçlü adımlardan biridir. Ancak ilk haftalarda yapılan yaygın hatalar, motivasyon kaybına ve sakatlıklara yol açabilir. Süreci verimli ve sürdürülebilir kılmak için şu beş temel kurala odaklanın:

- Ağırlıktan Önce Form Gelir: Egonuzu kapıda bırakın. Hareketi doğru açıyla, kontrollü ve hedef kası hissederek yapmadığınız sürece kaldırdığınız kilonun bir önemi yoktur. Hafif ağırlıklarla tekniği oturtmak, uzun vadede çok daha hızlı gelişim sağlar.

- Kademeli Artış (Progressive Overload) Uygulayın: Vücudunuz alıştığı yüke karşı gelişmeyi durdurur. Her hafta ağırlığı, tekrar sayısını veya hareketin kontrol süresini küçük adımlarla artırarak kaslarınıza yeni bir uyaran verin.

- Dinlenme, Antrenmanın Bir Parçasıdır: Kaslar salonda değil, uyurken ve dinlenirken büyür. Haftanın 7 günü yüksek şiddetle çalışmak yerine, kas gruplarına toparlanmaları için en az 48 saat süre tanıyın.

- Beslenme ve Su Tüketimini İhmal Etmeyin: Yeterli protein alımı kas onarımı için şarttır. Antrenman öncesi ve sonrası dengeli karbonhidrat-protein ikilileri performansınızı doğrudan yukarı taşır.

- Tutarlılık Mükemmellikten Üstündür: Tek bir mükemmel antrenman değil, aylarca süren düzenli çalışma sonuç verir. Haftada 3 gün düzenli gitmek, bir hafta 6 gün gidip sonraki hafta bırakmaktan her zaman daha etkilidir.'
),
(
    'Boks Antrenmanı Neden En Etkili Stres Atma ve Kondisyon Yöntemidir?',
    'Klasik koşu bandı rutinlerinden sıkıldıysanız, boks antrenmanları hem zihninizi hem de bedeninizi aynı anda çalıştıran benzersiz bir alternatiftir. Sadece bir dövüş sporu olmanın ötesinde, modern fitness dünyasının en kapsamlı tam vücut (full-body) egzersizlerinden biri olarak öne çıkar.

Yüksek Kalori Yakımı ve Patlayıcı Güç
Boks; ayak oyunları, gövde rotasyonu ve seri yumruk kombinasyonlarını birleştirir. Kısa sürede nabzı yüksek aralıklara taşıyan bu yapı, yüksek yoğunluklu aralıklı antrenman (HIIT) etkisi yaratarak tek seansta ciddi miktarda kalori yakılmasını sağlar. Üstelik sadece kollar değil; bacaklar, kalça ve merkez (core) bölgesi de her darbede aktif olarak çalışır.

Zihinsel Odaklanma ve Stres Yönetimi
Günlük hayatın getirdiği zihinsel yorgunluğu atmanın en hızlı yollarından biri, dikkatinizi tamamen o ana vermektir. Boks antrenmanında kombinasyonları takip etmek, mesafeyi ayarlamak ve nefes kontrolünü sağlamak zorundasınız. Bu yüksek odaklanma, kortizol (stres hormonu) seviyesini düşürürken endorfin salgısını artırır. Antrenman sonunda fiziksel olarak yorgun ama zihinsel olarak tamamen arınmış hissedersiniz.

Koordinasyon ve Refleks Gelişimi
El-göz koordinasyonu, denge ve çeviklik zamanla belirgin şekilde artar. Her seviyeye uyarlanabilen boks dersleri, daha önce hiç eldiven takmamış kişiler için bile güvenli ve son derece keyifli bir başlangıç sunar.'
),
(
    'Masa Başı Çalışanlar İçin Pilates: Duruşunuzu ve Esnekliğinizi Geri Kazanın',
    'Gün içinde saatlerce bilgisayar başında oturmak, vücudumuzun doğal hizasını sessizce bozar. Öne eğilen omuzlar, gerginleşen boyun kasları, zayıflayan karın duvarı ve gün sonunda kendini hissettiren bel ağrıları modern yaşamın en yaygın sorunlarıdır. Pilates, bu tabloyu tersine çevirmek için tasarlanmış en etkili sistemlerden biridir.

Derin Merkez (Core) Kaslarını Güçlendirir
Pilates, yalnızca yüzeysel karın kaslarını değil, omurgayı doğrudan destekleyen derin stabilizatör kasları hedef alır. Güçlü bir merkez bölgesi, omurgaya binen yükü azaltarak bel ve sırt ağrılarının önüne geçer.

Omurga Mobilitesini ve Esnekliği Artırır
Uzun süre sabit pozisyonda kalmak, kalça fleksörlerinin kısalmasına ve sırt kaslarının sertleşmesine neden olur. Kontrollü nefes eşliğinde yapılan esneme ve uzama hareketleri, eklem hareket açıklığını geri kazandırır ve vücudun daha rahat hareket etmesini sağlar.

Beden Farkındalığı Yaratır
Düzenli pilates yapan kişiler, sadece stüdyoda değil günlük hayatta da duruşlarını fark etmeye başlar. Bilgisayar başında omuzlarınız düştüğünde veya beliniz çukurlaştığında bunu otomatik olarak düzeltmek, zamanla kalıcı bir alışkanlığa dönüşür. Haftada yalnızca 2 seans bile birkaç hafta içinde duruşunuzda ve enerji seviyenizde hissedilir bir fark yaratır.'
)`;

db.run(blogsqlinsert, (err) => {
    if (err) {
        return console.error("Bloglar eklenemedi:", err.message);
    }
    console.log("Bloglar Eklendi");
});
*/

module.exports = db;