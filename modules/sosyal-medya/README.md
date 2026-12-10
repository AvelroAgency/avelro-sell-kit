# Sosyal Medya Hizmetleri

Avelro Packet Seller System için satış modülü. Kaynak: `AvelroAgency/avelro-sell-kit` deposundaki `modules/sosyal-medya/` klasörü.

- `avelro-module.json`: modül kimliği, sürüm ve Host API (3, özellik modülü)
- `config.schema.json`: boş (ürünler sitenin kendi veritabanında saklanır)
- `src/server.ts`: özellik modülü; kod çalıştırmaz, kurulu ve açık olması takipçi, beğeni ve izlenme gibi sağlayıcıya bağlı hizmetleri, ücretsiz denemeleri ve profil analizini açar

## Kurulum

Modüller › Ürünler › Sosyal Medya Hizmetleri'nden modülü kurun. Kurulunca yönetimde Katalog › Sosyal Medya, Hediyeler › Ücretsiz Hizmetler görünür.

Kaldırma bu türün ürünlerini sitede ve yönetimde gizler; ürünler, stoklar ve geçmiş siparişler silinmez, yeniden kurulunca geri gelir.
