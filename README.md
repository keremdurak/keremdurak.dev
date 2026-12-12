# keremdurak.dev

Kerem Durak'ın kişisel teknik blogu. Astro ile üretilen statik bir site; Türkçe ve İngilizce.

## Geliştirme

Node 22.23.4 veya üstü gerekir (tek numaralı sürümler desteklenmez).

| Komut | Ne yapar |
|---|---|
| `npm ci` | Paketleri `package-lock.json`'daki sürümlerle kurar |
| `npm run dev` | Geliştirme sunucusu, taslak yazılar da görünür |
| `npm run build` | Siteyi `dist/` klasörüne üretir, taslaklar girmez |
| `npm run preview` | Üretilen siteyi yerelde açar |

## Cloudflare Pages ayarları

Workers & Pages bölümünde GitHub reposuna bağlı bir Pages projesi oluşturun:

| Ayar | Değer |
|---|---|
| Production branch | `main` |
| Build command | `npm run build` |
| Build output directory | `dist` |
| Root directory | boş |
| Ortam değişkeni | `ASTRO_TELEMETRY_DISABLED` = `1` (isteğe bağlı) |

Node sürümü `.node-version` dosyasından okunur. Gizli değişken gerekmez. Alan adını projenin Custom domains bölümünden ekleyin.

`public/_headers` güvenlik başlıklarını, `public/_redirects` ise `/` adresinin `/tr/`'ye yönlenmesini sağlar. İkisi de yerel önizlemede çalışmaz, yalnızca Cloudflare'de uygulanır.

### Yayından sonra kontrol

```bash
curl -sI https://keremdurak.dev/        # 302 ve location: /tr/
curl -sI https://keremdurak.dev/tr/     # content-security-policy ve diğer başlıklar
curl -sI https://keremdurak.dev/tr/yok/ # 404
```

Ardından [PageSpeed Insights](https://pagespeed.web.dev/) ile ana sayfayı, blog listesini ve bir yazıyı ölçün. Hedef her kategoride 95 ve üzeri.

## Güvenlik

- **CSP:** Yalnızca sitenin kendi dosyalarına izin verir. Satır içi script, satır içi stil ve dış kaynak engellenir.
- **Yazılarda sınır:** Markdown ya da MDX içinde `style="..."`, `<script>` ve dış adresten görsel çalışmaz. Tablolardaki sütun hizalaması da satır içi stil ürettiği için uygulanmaz.
- **Kod renkleri:** Shiki'nin satır içi stilleri build sırasında sınıflara çevrilir (`src/lib/shiki-classes.mjs`).
- **Analitik ve abonelik:** İkisi de yer tutucudur, CSP'de karşılıkları yoktur. Eklenirken yalnızca ilgili servisin adresi `public/_headers` içinde açılmalıdır.
- **Bağımlılıklar:** Sürümler sabittir. Dependabot haftada bir güncelleme önerir, yeni sürümler için 7 gün bekler; güvenlik güncellemeleri beklemez.
