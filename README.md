# İş Emri API

Node.js ve Express ile yazılmış basit bir REST API.
Veriler bellekte tutulur, sunucu yeniden başlayınca sıfırlanır.

## Çalıştırma

```
npm install
node server.js
```

Sunucu http://localhost:3000 adresinde açılır.

## Adresler

| Metot | Adres | İşlev |
|---|---|---|
| GET | /is-emirleri | Listele |
| GET | /is-emirleri/:id | Tek kayıt |
| GET | /is-emirleri-sayisi | Kayıt sayısı |
| POST | /is-emirleri | Ekle |
| PATCH | /is-emirleri/:id | Durum güncelle |
| DELETE | /is-emirleri/:id | Sil |
