# Yazılım Hizmetleri

Avelro Packet Seller System için satış modülü. Kaynak: `AvelroAgency/avelro-sell-kit` deposundaki `modules/yazilim/` klasörü.

- `avelro-module.json`: modül kimliği, sürüm ve Host API (3, özellik modülü)
- `config.schema.json`: boş (ürünler sitenin kendi veritabanında saklanır)
- `src/server.ts`: özellik modülü; kod çalıştırmaz, kurulu ve açık olması indirilebilir yazılımları (dosya, bağlantı, lisans anahtarı) açar

## Kurulum

Modüller › Ürünler › Yazılım Hizmetleri'nden modülü kurun. Kurulunca yönetimde Katalog › Yazılımlar görünür.

Kaldırma bu türün ürünlerini sitede ve yönetimde gizler; ürünler, stoklar ve geçmiş siparişler silinmez, yeniden kurulunca geri gelir.
