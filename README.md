# NabızX — Sosyal Veri & Günlük Arama Analitiği

Tek sayfalık, kurulum (build) gerektirmeyen modern sosyal nabız ve günlük arama analitiği arayüzü.

## Klasör Yapısı

```text
nabiz-x/
├── index.html                           # Ana sayfa (Canvas'taki son sürüm)
├── css/
│   └── style.css                        # Özel animasyonlar ve tema stilleri
├── js/
│   └── app.js                           # Uygulama mantığı, grafikler ve simülasyon motoru
├── _headers                             # Cloudflare Pages güvenlik ve önbellek başlıkları
├── wrangler.toml                        # Cloudflare Pages yapılandırması
├── .github/workflows/cloudflare-pages.yml # İsteğe bağlı otomatik Cloudflare dağıtımı
├── github_yukle.sh                      # Tek adımda GitHub'a gönderme betiği
└── .gitignore
```

## 1. GitHub'a Aktarma

GitHub'da `nabiz-x` adında boş bir repo oluşturduktan sonra proje klasöründe şu komutları çalıştırın (veya `./github_yukle.sh` dosyasını çalıştırın):

```bash
git init
git branch -M main
git add .
git commit -m "Initial commit: NabızX"
git remote add origin https://github.com/<GITHUB_KULLANICI_ADINIZ>/nabiz-x.git
git push -u origin main
```

## 2. Cloudflare Pages'te Yayına Alma

### Yöntem A — GitHub Bağlantısı ile (Önerilen, Otomatik Güncelleme)
1. [Cloudflare Dashboard](https://dash.cloudflare.com/) > **Workers & Pages** > **Create** > **Pages** > **Connect to Git** yolunu izleyin.
2. GitHub hesabınızdan `nabiz-x` reposunu seçin.
3. Build ayarlarını şu şekilde bırakın:
   - **Framework preset:** `None`
   - **Build command:** *(boş bırakın)*
   - **Build output directory:** `.` (veya boş)
4. **Save and Deploy** butonuna tıklayın; her `git push` işleminde siteniz otomatik güncellenir.

### Yöntem B — Doğrudan Terminalden (Wrangler)
```bash
npx wrangler pages deploy . --project-name=nabiz-x
```
