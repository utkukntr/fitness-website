// blogları çek
async function bloglariListele() {
    const cevap = await fetch('/api/blogs');
    const bloglar = await cevap.json();
    const liste = document.getElementById('admin-blog-listesi');
    liste.innerHTML = "";

    if (bloglar.length === 0) {
        liste.innerHTML = '<p class="bds-empty">Henüz eklenmiş bir blog yazısı yok.</p>';
        return;
    }

    bloglar.forEach(blog => {
        const satir = document.createElement('div');
        satir.className = 'list-group-item bds-blog-item';
        satir.innerHTML = `
            <span>${blog.baslik}</span>
            <button onclick="blogSil(${blog.id})" class="btn btn-sm btn-danger">Sil</button>
        `;
        liste.appendChild(satir);
    });
}

// blogları ekle
// https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/async_function
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON/stringify
async function blogEkle() {
    const sifre = document.getElementById('sifre').value;
    const baslik = document.getElementById('baslik').value;
    const icerik = document.getElementById('icerik').value;

    const cevap = await fetch('/api/blogs', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sifre, baslik, icerik })
    });

    const sonuc = await cevap.json();

    if (!cevap.ok) {
        alert(sonuc.hata); // hata neyse onu göster
        return;
    }

    alert(sonuc.mesaj); // api'den gelen başarı mesajını göster
    document.getElementById('baslik').value = "";
    document.getElementById('icerik').value = "";
    bloglariListele(); // sağdaki listeyi anında güncelle
}

// blogları sil
// https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/async_function

async function blogSil(id) {
    const sifre = document.getElementById('sifre').value;

    if (!confirm("Bu blog yazısını silmek istediğinize emin misiniz?")) return;

    const cevap = await fetch(`/api/blogs/${id}`, {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sifre })
    });

    const sonuc = await cevap.json();

    if (!cevap.ok) {
        alert(sonuc.hata); // yanlış veya boş şifre uyarısı
        return;
    }

    alert(sonuc.mesaj); // api'den gelen başarı mesajını göster
    bloglariListele(); // listeyi yenile
}

// sayfa açıldığında direkt mevcut blogları getir
bloglariListele();