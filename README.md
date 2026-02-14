# 🌹 Website Valentine Romantis - Dokumentasi Lengkap

## 📋 Daftar Isi
1. [Fitur Utama](#fitur-utama)
2. [Struktur Folder](#struktur-folder)
3. [Cara Menggunakan](#cara-menggunakan)
4. [Kustomisasi](#kustomisasi)
5. [Animasi & Efek](#animasi--efek)
6. [Kompatibilitas](#kompatibilitas)

---

## ✨ Fitur Utama

### 1. **Halaman Utama Romantis**
- Judul "Happy Valentine" dengan animasi fade-in
- Subtitle yang bisa diedit langsung di HTML
- Tanggal Valentine otomatis (sesuai hari Valentine)
- Background gradient romantic (pink - peach - cream)
- Efek glow dan soft shadow

### 2. **Frame Foto Valentine** 🖼️
- Bingkai foto romantis dengan dekorasi hati (4 sudut)
- Efek glow pink saat hover
- Zoom smooth animation
- Otomatis mengambil foto dari `/assets/foto.jpg`
- Mudah diganti: cukup ganti file `foto.jpg` di folder assets

### 3. **Music Player** 🎵
- HTML5 Audio Player yang elegant
- Tombol Play/Pause dengan glow effect
- Progress bar interaktif dengan waktu
- Volume control slider
- Opsi Loop lagu
- Keyboard shortcut: Space untuk Play/Pause
- Otomatis membaca lagu dari `/assets/music.mp3`

### 4. **Love Letter** 💌
- Kartu surat dengan backdrop blur glass effect
- Teks yang dapat diedit
- Hover animation dengan glow

### 5. **Animasi Hati Jatuh** ❤️
- Hati floating otomatis dari atas ke bawah
- Berbagai emoji hati (❤️, 💕, 💖, 💗, 💝)
- Random duration dan posisi
- Smooth rotation animation

### 6. **Responsive Design** 📱
- Desktop (1200px+)
- Tablet (768px - 1199px)
- Mobile (480px - 767px)
- Mobile kecil (< 480px)

---

## 📁 Struktur Folder

```
Website Valentine/
├── Index.html          (HTML utama)
├── Style.css           (Styling lengkap)
├── Script.js           (JavaScript interaktif)
└── assets/
    ├── foto.jpg        (Foto untuk frame - WAJIB ADA)
    └── music.mp3       (Lagu Valentine - WAJIB ADA)
```

### ⚠️ Penting:
- **foto.jpg**: Letakkan foto bersama di folder `/assets/`
- **music.mp3**: Letakkan lagu romantis di folder `/assets/`
- Tanpa file ini, placeholder akan muncul

---

## 🚀 Cara Menggunakan

### Pertama kali:
1. Buka folder "Website Valentine" di VS Code
2. Pastikan folder `assets/` sudah ada
3. Letakkan `foto.jpg` dan `music.mp3` di folder `assets/`
4. Buka `Index.html` dengan Live Server (klik kanan → Open with Live Server)

### Untuk menjalankan:
- **VS Code Live Server**: Klik kanan file HTML → Open with Live Server
- **Browser Manual**: Buka `Index.html` langsung di browser
- **Development**: Ubah file HTML/CSS/JS dan perubahan akan otomatis reload dengan Live Server

---

## 🎨 Kustomisasi

### 1. **Mengubah Warna** 🌈
Edit bagian `:root` di **Style.css** (baris 8-20):

```css
:root {
    --primary-color: #ff1744;      /* Warna merah pink utama */
    --secondary-color: #ff9a9e;    /* Warna pink secondary */
    --accent-color: #fad0c4;       /* Warna accent peach */
    --light-pink: #ffb6c1;         /* Pink muda */
    --dark-pink: #ff69b4;          /* Pink gelap */
    --white: #ffffff;              /* Putih */
    --text-color: #333333;         /* Warna teks */
}
```

### 2. **Mengubah Teks**
Buka **Index.html** dan edit:

```html
<!-- Judul utama -->
<h1 class="main-title fade-in">Happy Valentine</h1>

<!-- Subtitle -->
<h2 class="subtitle fade-in">Untuk Kamu, Cintaku 💕</h2>

<!-- Love Letter -->
<div class="letter-content">
    <p>
        Hai sayangku ❤️,<br><br>
        [Edit teks sesuai keinginan]
        ...
    </p>
</div>
```

### 3. **Mengubah Foto** 📷
- Ganti file `foto.jpg` di folder `/assets/`
- File harus berformat `.jpg` dengan nama `foto.jpg`
- Size recommended: 800x1000px untuk hasil terbaik

### 4. **Mengubah Lagu** 🎶
- Ganti file `music.mp3` di folder `/assets/`
- File harus berformat `.mp3` dengan nama `music.mp3`
- Akan otomatis play saat halaman dibuka

### 5. **Mengubah Font**
Di **Style.css** baris 49:
```css
body {
    font-family: 'Segoe UI', 'Arial', sans-serif;
    /* Ganti dengan font favorit Anda */
}
```

### 6. **Mengubah Gradient Background**
Di **Style.css** baris 52:
```css
background: linear-gradient(135deg, #ff9a9e 0%, #fad0c4 50%, #ffecd2 100%);
/* Sesuaikan warna dari 0%, 50%, 100% */
```

### 7. **Mengubah Opacity/Transparansi**
Cari di **Style.css**:
```css
background: rgba(255, 255, 255, 0.15);  /* Ubah nilai terakhir 0-1 */
```

---

## 🎬 Animasi & Efek

### Floating Hearts
- **File**: Script.js (baris 10-43)
- **Interval**: Setiap 2.5 detik
- **Duration**: 12-20 detik per hati
- **Kustomisasi**:
  ```javascript
  setInterval(createFloatingHeart, 2500); // Ubah interval (ms)
  const randomDuration = Math.random() * 8 + 12; // Ubah duration
  ```

### Fade-In Animation
- **Duration**: 0.8s
- **Delay**: Stagger per section (0s, 0.2s, 0.4s, 0.6s)
- **Edit di Style.css**:
  ```css
  animation: fadeInDown 0.8s ease-out;
  ```

### Photo Frame Hover
- **Scale**: 1.05 (5% lebih besar)
- **TranslateY**: -10px (naik 10px)
- **Glow effect**: Merah pink
- **Edit di Style.css baris 271-275**

### Music Player Glow
- **Warna**: Merah pink
- **Intensity**: Bisa diubah di box-shadow
- **Edit di Style.css baris 333-339**

---

## ⚙️ JavaScript Features

### 1. **Audio Player Control**
```javascript
- playBtn.click()      → Play lagu
- pauseBtn.click()     → Pause lagu
- Space key            → Toggle Play/Pause
- progressBar.input    → Seek ke waktu
- volumeControl.input  → Ubah volume
```

### 2. **Format Waktu**
```javascript
formatTime(seconds)    → Konversi ke MM:SS format
```

### 3. **Update Tanggal Valentine**
```javascript
updateValentineDate()  → Update otomatis ke Valentine berikutnya
```

---

## 📊 Kompatibilitas

### Browser Support:
- ✅ Chrome/Edge (v88+)
- ✅ Firefox (v87+)
- ✅ Safari (v14+)
- ✅ Mobile Browsers (iOS Safari, Chrome Mobile)

### Fitur yang Digunakan:
- ✅ CSS Flexbox & Grid
- ✅ CSS Backdrop Filter
- ✅ CSS Gradients
- ✅ CSS Animations
- ✅ HTML5 Audio API
- ✅ CSS Custom Properties (Variables)
- ✅ Fetch API (tidak digunakan, semua lokal)

### Device Support:
- ✅ Desktop (1920x1080, 1366x768, dll)
- ✅ Tablet (iPad, Android Tablet)
- ✅ Mobile (iPhone, Android Phone)
- ✅ Ultra-wide displays

---

## 🎯 Tips & Tricks

### 1. **Performa Terbaik**
- Kompres foto (maksimal 2MB)
- Gunakan format mp3 untuk musik
- Close tab lain untuk animasi smooth

### 2. **Animasi Smooth**
- Pastikan Chrome DevTools Performance tab tidak recording
- Disable browser extensions yang berat
- Gunakan Live Server, bukan file:// protocol

### 3. **Print/Screenshot**
Website ini fully printable! Gunakan Ctrl+P untuk print dengan desain yang bagus.

### 4. **Share ke Web**
- Upload folder ke GitHub Pages
- Host di Netlify (gratis)
- Share link ke pasangan

### 5. **Custom Domain**
- Beli domain (opsional)
- Point ke hosting gratis (GitHub Pages, Netlify)
- Setup HTTPS otomatis

---

## 🐛 Troubleshooting

### Foto tidak muncul?
✓ Pastikan file ada di `/assets/foto.jpg`
✓ Ganti nama file jadi `foto.jpg` (case sensitive)
✓ Check browser console (F12 → Console)

### Musik tidak play?
✓ Pastikan file ada di `/assets/music.mp3`
✓ Ganti nama file jadi `music.mp3`
✓ Check browser autoplay policy (beberapa browser block autoplay)

### Animasi lag?
✓ Close tab lain
✓ Disable browser extensions
✓ Clear browser cache (Ctrl+Shift+Del)
✓ Use modern browser

### Progress bar tidak jalan?
✓ Musik harus fully loaded (tunggu sampai lagu terupload)
✓ Check volume tidak 0%

---

## 📝 Lisensi & Kredit

Website ini dibuat dengan ❤️ untuk Valentine spesial Anda.
Free to use, modify, dan share!

---

## 💝 Selamat Hari Valentine!

Semoga website ini membuat momen Valentine Anda lebih spesial.
Nikmati setiap detik bersama orang terkasih! 💕

---

**Last Updated**: February 10, 2026
**Version**: 1.0 - Romantic Edition
