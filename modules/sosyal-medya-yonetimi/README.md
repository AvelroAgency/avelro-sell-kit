# Sosyal Medya Yönetimi

Avelro Packet Seller System için özellik modülü. Kaynak: `AvelroAgency/avelro-sell-kit` deposundaki `modules/sosyal-medya-yonetimi/` klasörü.

- `avelro-module.json`: modül kimliği, sürüm ve Host API (3, özellik modülü)
- `config.schema.json`: boş (Instagram bağlantısı, gönderiler ve ayarlar sitenin kendi veritabanında saklanır)
- `src/server.ts`: özellik modülü; kod çalıştırmaz, kurulu ve açık olması Sosyal Medya Yönetimi'ni açar

## Kurulum

Modüller › Sosyal Medya › Sosyal Medya Yönetimi'nden modülü kurun. Kurulunca yönetimde İçerik › Sosyal Medya Yönetimi görünür.

Kaldırma; yönetim sayfasını, "Instagram'da Paylaş" seçeneklerini, zamanlanmış ve otomatik paylaşımı ve /baglantilar sayfasını kapatır. Instagram bağlantısı, gönderiler ve ayarlar silinmez, yeniden kurulunca geri gelir.
