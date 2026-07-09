# Fuomo Automation Test

Proyek ini merupakan suite pengujian otomatis untuk website Fuomo (https://fe-stage.fuomo.id) menggunakan Playwright dan TypeScript.

## Tech Stack
- Framework: Playwright
- Language: TypeScript
- Pattern: Page Object Model (POM)

## Skenario Pengujian
Proyek ini mencakup 4 skenario utama:
1. Page Load: Memastikan halaman utama berhasil dimuat (status 200).
2. UI Elements Visibility: Validasi visibilitas logo, menu navigasi, dan footer.
3. Navigation Functionality: Interaksi pada menu navigasi.
4. Responsive Check: Memastikan elemen UI tetap dapat diakses pada berbagai ukuran layar.

## Catatan Teknis (Responsive Design)
Dalam pengujian ini, saya menerapkan pendekatan adaptive testing:
- Desktop vs Mobile: Pada tampilan desktop, tombol menu navigasi (hamburger) disembunyikan secara by design oleh sistem (lg:hidden).
- Penanganan: Skrip pengujian secara cerdas melakukan validasi dan interaksi hanya pada viewport yang sesuai (Mobile), dan melewati (skip) pengujian interaksi menu di Desktop untuk menghindari false negative.

## Test Result
- Status: Passed
- Total Test: 12
- Passed: 11
- Skipped: 1 (Desktop Navigation skipped by design)

![Test Report](screenshot/report.png)

---
Proyek ini disusun sebagai bagian dari proses QA Automation untuk memastikan stabilitas dan kualitas UI website.