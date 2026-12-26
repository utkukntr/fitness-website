const express = require('express');
const db = require('./database'); // database.js dosyasını çağırıyoruz

const app = express();

// app get post delete ve id ile params için kaynak
// https://expressjs.com/en/5x/guide/routing/

app.use(express.json());           // gelen .json verilerini okumak için https://expressjs.com/en/5x/api/express
app.use(express.static('public')); // database ve server.js'ini public dışı tutuyoruz güvenlik için https://expressjs.com/en/5x/starter/static-files/

// blogları çekme .post /blogs kısmı için
app.get('/api/blogs', (req, res) => {
    db.all("SELECT * FROM Blogs ORDER BY id DESC", [], (err, rows) => {
        if (err) {
            return res.status(500).json({ hata: "Bloglar getirilemedi." });
        }
        res.json(rows); 
    });
});

// blog ekleme  .post /blogs kısmı için
app.post('/api/blogs', (req, res) => {
    const { sifre, baslik, icerik } = req.body;

    // şifre başlık içerik bunlar boş mu onun kontrolü
    if (!sifre || !baslik || !icerik) {
        return res.status(400).json({ hata: "Sifre, baslik ve icerik bos birakilamaz!" });
    }

    // hatalı şifre kontrolü
    db.get("SELECT * FROM Admins WHERE password = ?", [sifre], (err, admin) => {
        if (err) return res.status(500).json({ hata: "Veritabani hatasi." });
        if (!admin) return res.status(401).json({ hata: "Hatali admin parolasi!" });

        // şifrede hata çıkmadıysa ekleme işlemi burada
        db.run(
            "INSERT INTO Blogs (baslik, icerik) VALUES (?, ?)",
            [baslik, icerik],
            function (err) {
                if (err) return res.status(500).json({ hata: "Blog eklenemedi." });
                res.status(201).json({ mesaj: "Blog basariyla eklendi!", id: this.lastID });
            }
        );
    });
});

// blog silme .post /blogs kısmı için
app.delete('/api/blogs/:id', (req, res) => {
    const blogId = req.params.id; 
    const { sifre } = req.body;

    // şifre boş mu onun kontrolü
    if (!sifre) {
        return res.status(400).json({ hata: "Silme islemi icin admin parolasi gerekli!" });
    }

    db.get("SELECT * FROM Admins WHERE password = ?", [sifre], (err, admin) => {
        if (err) return res.status(500).json({ hata: "Veritabani hatasi." });
        if (!admin) return res.status(401).json({ hata: "Hatali admin parolasi!" });

        // şifrede hata çıkmadıysa silme işlemi burada
        db.run("DELETE FROM Blogs WHERE id = ?", [blogId], function (err) {
            if (err) return res.status(500).json({ hata: "Blog silinemedi." });
            if (this.changes === 0) {
                return res.status(404).json({ hata: "Silinecek blog bulunamadi." });
            }
            res.json({ mesaj: "Blog basariyla silindi!" });
        });
    });
});

// https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status hata kodlarını buradan öğrendim


const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Sunucu ${PORT} portunda çalışıyor`);
});