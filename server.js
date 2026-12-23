const express = require('express');   // Express'i çağır
const app = express();                // uygulamayı oluştur
app.use(express.json());              // middleware: gelen JSON'u req.body'ye koyar

// Şimdilik veritabanı yerine bir liste
const isEmirleri = [
  { id: 1, urun: 'Kapak', durum: 'bekliyor' },
  { id: 2, urun: 'Kasa', durum: 'uretimde' },
  { id: 3, urun: 'Kapak', durum: 'teslimat' }
];
let sonId = 3;                        // son verilen numara (let: sonradan değişebilir)

app.get('/merhaba', (req, res) => {
  res.send('Selam Enes');
});

app.get('/hakkinda', (req, res) => {
  res.send('İş Emri API');
});

// Hepsini listele
app.get('/is-emirleri', (req, res) => {
  res.json(isEmirleri);
});

// Kaç iş emri var
app.get('/is-emirleri-sayisi', (req, res) => {
  res.json({ sayi: isEmirleri.length });
});

// Tek iş emri getir
app.get('/is-emirleri/:id', (req, res) => {
  const emir = isEmirleri.find(e => e.id === Number(req.params.id));
  if (!emir) return res.status(404).send('İş emri bulunamadı');
  res.json(emir);
});

// Yeni iş emri ekle
app.post('/is-emirleri', (req, res) => {
  const urun = req.body?.urun;        // ?. : body boşsa hata vermez
  if (!urun) return res.status(400).send('urun alanı zorunlu');

  sonId = sonId + 1;                  // yeni numara
  const yeni = { id: sonId, urun: urun, durum: 'bekliyor' };
  isEmirleri.push(yeni);              // listenin sonuna ekle
  res.status(201).json(yeni);         // 201: oluşturuldu
});

// Durum güncelle
app.patch('/is-emirleri/:id', (req, res) => {
  const emir = isEmirleri.find(e => e.id === Number(req.params.id));
  if (!emir) return res.status(404).send('İş emri bulunamadı');

  const durum = req.body?.durum;
  if (!durum) return res.status(400).send('durum alanı zorunlu');

  emir.durum = durum;                 // eskisinin üstüne yaz
  res.json(emir);
});

// Sil
app.delete('/is-emirleri/:id', (req, res) => {
  const sira = isEmirleri.findIndex(e => e.id === Number(req.params.id));
  if (sira === -1) return res.status(404).send('İş emri bulunamadı'); // -1: yok

  const [silinen] = isEmirleri.splice(sira, 1); // o sıradan 1 kayıt çıkar
  res.json(silinen);
});

app.listen(3000, () => console.log('Sunucu çalışıyor'));
