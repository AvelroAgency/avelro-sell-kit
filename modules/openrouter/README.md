# OpenRouter Entegrasyonu

Avelro Packet Seller System için yapay zekâ modülü. Kaynak: `AvelroAgency/avelro-sell-kit` deposundaki `modules/openrouter/` klasörü.

- `avelro-module.json`: modül kimliği, sürüm, Host API (2) ve izinli ağ adresi
- `config.schema.json`: istenen bağlantı ayarı (API anahtarı)
- `src/server.ts`: sağlayıcı kodu (`complete`: yazı, `models`: kullanılabilen yazı modelleri)

## Ne İşe Yarar

- OpenRouter tek anahtar ve tek bakiyeyle Claude, GPT, Gemini, DeepSeek, Llama, Qwen, Mistral gibi yüzlerce modele erişim verir.
- Modüller › Yapay Zekâ'da açıksa canlı destek temsilcileri, makale yazımı ve Instagram açıklamaları OpenRouter ile yazılabilir.
  Model, modül ayarından ya da Instagram Ayarları'ndan seçilir; "Otomatik" seçilirse modeli OpenRouter belirler.
- Görsel ve video üretimi bu modülle yapılmaz (ChatGPT ve Gemini modülleri kullanılır).
- Harcama Raporlar › Servis Giderleri'ne yazılır; hesapta kredi bitince sistem uyarır.

## Kurulum

1. Modüller › Yapay Zekâ › OpenRouter'dan modülü kurun.
2. API anahtarını girin. Anahtar openrouter.ai › Keys (`sk-or-` ile başlar) bölümünden alınır.
3. Kaydet; ardından model listesi gelir, modeli seçip yeniden kaydedin.
4. Bağlantıyı Test Et ile kısa bir yanıt isteyerek anahtarı doğrulayın.

Modül yalıtılmış çalışma ortamında yürütülür ve yalnızca `openrouter.ai` adresine istek gönderebilir. Veritabanına, müşteri verisine ve gizli
anahtarlara doğrudan erişmez; API anahtarı işlem sırasında sistem tarafından verilir. Kaldırma bağlantı ayarlarını siler.

## Güncelleme

1. `src/server.ts` dosyasını düzenleyin.
2. `avelro-module.json` içindeki sürümü artırın ve aşağıya sürüm notu ekleyin.

## Sürüm Notları

### 1.0.0

- İlk sürüm: yazı (chat completions) ve yazı modelleri listesi.
