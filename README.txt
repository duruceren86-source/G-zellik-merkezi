LUXURY BEAUTY CENTER - RANDEVU SİSTEMİ
========================================

Nasıl kullanılır?
-----------------
1. index.html, style.css, script.js dosyalarını aynı klasöre kaydedin.
2. index.html'yi bir tarayıcıda açın.

🔧 Yönetici (Patron) İşlemleri:
   - Sağ üstte "Yönetici Paneli" butonuna tıklayın.
   - Açılan panelde her gün ve saat için butonlara tıklayarak dolu/boş yapın.
   - "Değişiklikleri Kaydet" butonuna basın, ana takvim güncellenir.
   - Koyu gri = DOLU saat (müşteri randevu alamaz)
   - Yeşil = BOŞ saat (müşteri tıklayıp WhatsApp mesajı gönderebilir)

👩 Müşteri Randevusu:
   - Takvimde boş saate tıklayın → WhatsApp açılır, mesaj otomatik oluşturulur.
   - Gönder butonuna basarak işletme ile iletişime geçin.

🔥 WhatsApp numarası:
   - Şu anki kodda örnek: 905555555555
   - Gerçek numaranızı script.js içindeki şu satırda değiştirin:
        const whatsappUrl = `https://wa.me/905555555555?text=...
   - 905XXXXXXXXX formatında (ülke kodu ile)

Not: firebase yok, tüm ayarlar tarayıcınızda localStorage ile saklanır.