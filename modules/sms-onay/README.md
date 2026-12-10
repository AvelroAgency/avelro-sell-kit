# Sms Onay Hizmetleri

Avelro Packet Seller System için satış modülü. Kaynak: `AvelroAgency/avelro-sell-kit` deposundaki `modules/sms-onay/` klasörü.

- `avelro-module.json`: modül kimliği, sürüm ve Host API (3, özellik modülü)
- `config.schema.json`: boş (ürünler sitenin kendi veritabanında saklanır)
- `src/server.ts`: özellik modülü; kod çalıştırmaz, kurulu ve açık olması tek kullanımlık sanal numara ile Sms onay kodunu açar

## Kurulum

Modüller › Ürünler › Sms Onay Hizmetleri'nden modülü kurun. Kurulunca yönetimde Katalog › Sms Onay, Satış › Diğer Siparişler görünür.

Kaldırma bu türün ürünlerini sitede ve yönetimde gizler; ürünler, stoklar ve geçmiş siparişler silinmez, yeniden kurulunca geri gelir.
