const express = require('express');
const db = require('./database'); // database.js dosyasını çağırıyoruz

const app = express();

app.use(express.json());           // gelen .json verilerini okumak için
app.use(express.static('public')); // database ve server.js'ini public dışı tutuyoruz güvenlik için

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

// sunucu bu kardeş ile ayakta bekliyor
app.listen(3000, () => {
    console.log("Sunucu calisiyor: http://localhost:3000");
});