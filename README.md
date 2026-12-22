# Absensi Abdi Club Atletik

Sistem absensi latihan atletik gratis, hosted di **GitHub Pages**, data disimpan di **Google Sheets**, dengan fitur **Face Recognition** (pengenalan wajah) di browser.

## Fitur
- **2 Role terpisah**: Atlet dan Pelatih (halaman terpisah)
- **Face Registration**: Setiap orang mendaftarkan wajah sendiri via kamera (pertama kali)
- **Face Recognition**: Scan wajah otomatis saat absen, nama terdeteksi otomatis
- **Fallback manual**: Bisa input nama manual jika wajah tidak dikenali
- **Dropdown pelatih**: 4 nama coach (M.SURODIN, ADE FADZLI KURNIAWAN, CANDRA ARI PUSPITA, DE FADZLI KURNIAWAN)
- **Jadwal latihan**: Senin, Selasa, Rabu (15.00-selesai, jersey hitam); Sabtu (05.50-selesai, jersey merah)
- **Status kehadiran**: Hadir, Izin, Sakit, Alfa
- **Dashboard Admin**: rekap data, filter per tanggal/bulan/tahun, role, status, export CSV, hapus data
- **UI Modern**: glassmorphism, gradient, responsive, animasi

## Struktur File
```
index.html        - Landing page (pilih role: atlet / pelatih)
atlet.html        - Form absensi atlet + scan wajah
pelatih.html      - Form absensi pelatih + scan wajah
daftar-wajah.html - Halaman pendaftaran wajah pertama kali
admin.html        - Dashboard admin + rekap
style.css         - Styling modern
script.js         - Konstanta & helper shared
apps-script.gs    - Backend Google Apps Script
README.md         - Panduan setup
```

## Langkah Setup

### 1. Buat Google Sheets
1. Buka [Google Sheets](https://sheets.google.com)
2. Buat spreadsheet baru, namakan "Absensi Abdi Club Atletik"
3. Buat 2 sheet (tab):
   - Sheet 1: namakan `Absensi`, header baris 1:
     `Waktu Input | Tanggal Latihan | Role | Nama | Cabang | Pelatih | Status`
   - Sheet 2: namakan `Wajah`, header baris 1:
     `Nama | Role | Descriptor | Tanggal`
4. Copy **Spreadsheet ID** dari URL (antara `/d/` dan `/edit`):
   `https://docs.google.com/spreadsheets/d/**SPREADSHEET_ID**/edit`

### 2. Deploy Google Apps Script
1. Buka [script.google.com](https://script.google.com)
2. Buat project baru, paste isi `apps-script.gs`
3. Ganti `'SPREADSHEET_ID'` dengan ID spreadsheet kamu
4. Simpan, klik **Deploy > New deployment**
   - Type: Web app
   - Execute as: Me
   - Who has access: Anyone
5. Copy **Deployment ID**
6. Ganti `APPS_SCRIPT_DEPLOYMENT_ID` di `script.js` baris 3 dengan Deployment ID tersebut

### 3. Hosting di GitHub Pages
1. Buat repository baru di GitHub (misal `absensi-abdi-club`)
2. Upload semua file (termasuk `daftar-wajah.html`)
3. Aktifkan GitHub Pages: Settings > Pages > Source: Deploy from branch > `main` / `master`
4. Situs live di `https://<user>.github.io/<repo>/`

### 4. Ubah Sandi Admin
Buka `script.js`, ubah baris:
```js
const ADMIN_PASSWORD = 'admin123';
```

### 5. Alur Penggunaan
1. **Pertama kali**: Setiap atlet & pelatih buka `daftar-wajah.html`, masukkan nama, pilih role, nyalakan kamera, ambil 5 foto wajah, klik "Simpan Data Wajah"
2. **Absensi**: Buka `atlet.html` atau `pelatih.html`, klik "Nyalakan Kamera", klik "Scan & Deteksi Wajah", nama akan terisi otomatis jika wajah dikenali
3. **Admin**: Klik "Admin" di navbar, masukkan sandi, lihat rekap dan export CSV

## Kolom Data di Google Sheets

### Sheet "Absensi"
| Kolom | Deskripsi |
|-------|-----------|
| Waktu Input | Waktu data dikirim (otomatis) |
| Tanggal Latihan | Tanggal latihan yang dipilih |
| Role | atlet / pelatih |
| Nama | Nama atlet atau pelatih |
| Cabang | Cabang olahraga (hanya atlet) |
| Pelatih | Nama coach yang bimbing |
| Status | Hadir / Izin / Sakit / Alfa |

### Sheet "Wajah"
| Kolom | Deskripsi |
|-------|-----------|
| Nama | Nama orang yang daftar wajah |
| Role | atlet / pelatih |
| Descriptor | Enkode wajah (128 angka, disimpan sebagai JSON) |
| Tanggal | Waktu pendaftaran |

## Rekap Per Bulan (Contoh Output)

Di dashboard admin, atur filter "Dari Tanggal" dan "Sampai Tanggal" untuk bulan tertentu. Hasil tabel:

| Tanggal | Role | Nama | Cabang | Pelatih | Status |
|---------|------|------|--------|---------|--------|
| 01 Senin | Atlet | Budi | Lari | M.SURODIN | Hadir |
| 01 Senin | Pelatih | M.SURODIN | - | M.SURODIN | Hadir |
| 02 Selasa | Atlet | Siti | Lompat | ADE FADZLI | Izin |

Export CSV tersedia di tombol admin.

## Catatan Keamanan & Teknis
- Kamera hanya berjalan di **HTTPS** (GitHub Pages sudah menyediakan HTTPS otomatis)
- Face recognition berjalan di browser (client-side) menggunakan `face-api.js`
- Data wajah (descriptor) disimpan di Google Sheets sebagai JSON
- Tidak perlu login/akun; pendaftaran wajah dilakukan langsung via halaman daftar
- Sandi admin disimpan di frontend (cukup untuk penggunaan internal kecil)

## Lisensi
MIT