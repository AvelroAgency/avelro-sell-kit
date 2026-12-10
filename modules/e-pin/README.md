# E-Pin & Oyun Hizmetleri

Avelro Packet Seller System için satış modülü. Kaynak: `AvelroAgency/avelro-sell-kit` deposundaki `modules/e-pin/` klasörü.

- `avelro-module.json`: modül kimliği, sürüm ve Host API (3, özellik modülü)
- `config.schema.json`: boş (ürünler sitenin kendi veritabanında saklanır)
- `src/server.ts`: özellik modülü; kod çalıştırmaz, kurulu ve açık olması oyun kodlarını ve oyuncu ID ile yüklemeleri açar

## Kurulum

Modüller › Ürünler › E-Pin & Oyun Hizmetleri'nden modülü kurun. Kurulunca yönetimde Katalog › E-Pin görünür.

Kaldırma bu türün ürünlerini sitede ve yönetimde gizler; ürünler, stoklar ve geçmiş siparişler silinmez, yeniden kurulunca geri gelir.
