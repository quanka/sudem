# HafifSohbet kurulumu (yaklaşık 10 dakika, ücretsiz)

Hesap sistemi için bir sunucu lazım. GitHub Pages sunucu çalıştıramadığı için
ücretsiz Firebase (Spark planı) kullanıyoruz. Kredi kartı gerekmez.

## 1) Firebase projesi
1. https://console.firebase.google.com → **Proje ekle** (Analytics'i kapatabilirsin).
2. Sol menü **Build → Authentication → Başlayın → Sign-in method → E-posta/Şifre → Etkinleştir → Kaydet**.
   (Uygulama kullanıcı adını `kullanici@hafifsohbet.app` gibi sahte e-postaya çevirir; gerçek e-posta istenmez.)
3. Sol menü **Build → Realtime Database → Veritabanı oluştur** → konum seç → **Kilitli modda başlat**.
4. Realtime Database sayfasında **Kurallar** sekmesi → `database.rules.json` dosyasının
   içeriğinin tamamını yapıştır → **Yayınla**.

## 2) config.js'i doldur
- Proje ayarları (⚙️) → **Genel** → "Web API Anahtarı" = `apiKey`
- Realtime Database sayfasının üstündeki adres = `databaseURL`
  (örn. `https://proje-default-rtdb.europe-west1.firebasedatabase.app`)

`config.js` dosyasına yaz. Bu değerler gizli değildir; güvenliği kurallar sağlar.

## 3) GitHub Pages
Tüm dosyaları repoya yükle → Settings → Pages → Branch `main` / root.
Adres: `kullaniciadi.github.io/repo-adi`

## Notlar
- Kullanıcı adı: 3-16 karakter, sadece a-z ve 0-9. Şifre en az 6 karakter.
- Şifreler Firebase'de güvenle saklanır; uygulama şifreyi kaydetmez.
- Genel sohbeti giriş yapan herkes okur. Özel sohbetleri sadece iki kişi okuyabilir
  (ama Firebase proje sahibi veritabanında görebilir; uçtan uca şifreli değildir).
- Ücretsiz plan: 1 GB depolama, 10 GB/ay indirme, 100 eşzamanlı bağlantı.
  Daha kalabalık olursa Blaze planına geçmek gerekir.
- Eski mesajları silmek için Firebase konsolundan `rooms/genel` düğümünü silebilirsin.
