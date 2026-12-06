# Panduan: Peringatan automatik Last Man Out

Untuk **staf yang memasang skrip** (dalam panduan ini dipanggil **pentadbir**, contohnya pensyarah yang menguruskan JPPP Smart Planner) dan untuk **Setiausaha Jabatan (SU) JPPP, KPTM Kuantan**.
Masa diperlukan: lebih kurang 20 minit, sekali sahaja. Anda tidak perlu tahu menulis kod.

Skrip ini boleh dipasang oleh **mana-mana staf**, dalam akaun Google KPTM staf itu. Selepas dipasang:

- emel dan jemputan Google Calendar dihantar setiap pagi daripada akaun pentadbir, atas nama **JPPP Smart Planner**; jika PIC membalas, balasan sampai kepada **SU**;
- **SU** menerima emel WhatsApp pada hari bertugas. Emel SU diambil daripada baris **Setiausaha** dalam Sheet (lajur Jawatan), atau ditetapkan melalui menu **Emel Setiausaha (WhatsApp)**;
- **pentadbir** menerima laporan masalah (contohnya PIC tiada emel, kuota, ralat) dan emel ujian.

Dalam panduan ini, **"anda" bermaksud pentadbir**, kecuali disebut SU. Jika SU sendiri yang memasang skrip, semua emel kepada SU dan pentadbir digabungkan dalam satu emel ringkasan.

> Nama menu Google mungkin berbeza sedikit mengikut bahasa akaun anda. Nama dalam bahasa Inggeris diberi dalam kurungan, cth. **Sambungan** (Extensions).

---

## 1. Apa yang berlaku

| Bila | Apa skrip buat | Siapa terima |
|---|---|---|
| **2 hari sebelum giliran**, sekitar 7 pagi (termasuk Sabtu dan Ahad). Contoh: giliran bermula Isnin, notis dihantar Sabtu. | Emel *"Giliran Last Man Out (MQS): ..."* dan **jemputan Google Calendar** (waktu bertugas setiap hari bekerja dalam giliran itu; lalai 18:00–18:15) | PIC bertugas |
| **Setiap hari bertugas**, sekitar 7 pagi | Emel *"Hari ini: PIC Last Man Out (MQS), ..."* dengan senarai semak dan pautan Selesai | PIC bertugas |
| **Hari pertama giliran**, sekitar 7 pagi | Emel dengan butang **Buka WhatsApp untuk (nama PIC)** | SU |
| **7 hari sebelum giliran**, jika PIC itu tiada emel dalam Sheet | Amaran, supaya emelnya sempat diisi | Pentadbir |
| **Setiap hari bertugas, selepas tugas** (jika **butang Selesai** dipasang, Langkah 11) | 18:15: peringatan jika PIC belum menekan Selesai. 18:30: amaran jika masih belum | PIC (peringatan); Ketua Jabatan, salinan kepada SU, pentadbir dan PIC itu (amaran) |
| Bila ada masalah (tiada emel, kuota, ralat, jemputan dibatalkan) | Emel laporan (hanya apabila ada masalah, sekali bagi setiap masalah) dan lajur **Catatan skrip** dalam Sheet | Pentadbir |

- Skrip berjalan sendiri setiap pagi antara 7 dan 8 pagi (waktu Malaysia). Komputer atau telefon sesiapa tidak perlu dibuka.
- Emel dihantar daripada akaun pentadbir atas nama **JPPP Smart Planner**, dan ditandatangani *"JPPP Smart Planner, Jabatan Pengurusan Perniagaan & Perakaunan, KPTM Kuantan"*. Jika PIC membalas (contoh: bercuti atau berkursus), balasan sampai kepada **SU**.
- Jika larian 7 pagi terlepas (contohnya jadual automatik hilang), semakan 10 minit membuat kerja pagi itu sendiri mulai 8:05 pagi pada hari yang sama. Notis 2 hari sebelum dihantar selagi giliran belum bermula.
- **Automatik tidak boleh terhenti tanpa disedari.** Larian 7 pagi dan semakan 10 minit saling memasang semula jadual yang hilang, dan pentadbir diemel apabila ini berlaku. Planner SU (tab Last Man Out) dan Sheet ini (semasa dibuka) memaparkan amaran jika automatik tidak berjalan. Hanya menu **Henti automatik** menghentikannya, dan itu juga diemel kepada pentadbir dan SU.
- Notis yang sudah dihantar **tidak dihantar semula**, walaupun anda import jadual baharu.
- Acara kalendar juga muncul dalam kalendar pentadbir (sebagai penganjur), dengan peringatan pop-up 30 minit sebelum waktu bertugas bermula.

### Kenapa WhatsApp tidak dihantar secara automatik?

WhatsApp tidak membenarkan skrip percuma menghantar mesej bagi pihak sesiapa. Cara rasmi (WhatsApp Business Platform) memerlukan akaun perniagaan yang disahkan oleh Meta, templat mesej yang diluluskan, dan bayaran bagi setiap mesej.

Jadi skrip **menyediakan mesej untuk SU**. Pada hari pertama giliran, SU:

1. Buka emel daripada JPPP Smart Planner (sebaiknya di telefon).
2. Tekan butang **Buka WhatsApp untuk (nama PIC)**.
3. WhatsApp dibuka dengan mesej peringatan siap ditulis kepada PIC itu. Tekan **Hantar**.

Mesej WhatsApp ditandatangani *"Setiausaha Jabatan JPPP, KPTM Kuantan"* kerana SU yang menghantarnya dari telefon sendiri. Jika PIC itu tiada No. WhatsApp dalam Sheet, emel itu memberi mesej untuk SU salin dan hantar sendiri.

---

## 2. Cipta Google Sheet

1. Buka **https://sheets.google.com** dengan akaun Google KPTM anda.
2. Tekan **Kosong** (Blank) untuk hamparan baharu.
3. Klik **Hamparan tanpa tajuk** (Untitled spreadsheet) di kiri atas dan namakan, contohnya **Giliran Last Man Out JPPP**.
4. Di bahagian bawah, klik kanan tab **Helaian1** (Sheet1) › **Namakan semula** (Rename) › taip **Giliran** › tekan Enter.
5. Pilih **Fail › Tetapan** (File › Settings). Tetapkan:
   - Tempat (Locale): **Malaysia**
   - Zon masa (Time zone): **(GMT+08:00) Kuala Lumpur** (jika Kuala Lumpur tiada dalam senarai, pilih **(GMT+08:00) Singapore Standard Time – Singapore**; waktunya sama, dan skrip sendiri sentiasa menggunakan zon Asia/Kuala_Lumpur)

   Tekan **Simpan tetapan** (Save settings).
6. **Jangan kongsi** Sheet ini, kecuali dengan SU jika SU yang akan mengimport CSV giliran (Langkah 3). Ia akan mengandungi nama, emel dan nombor telefon staf.

---

## 3. Masukkan jadual giliran dari planner

Planner (dan jadual giliran) biasanya berada pada peranti **SU**. Pilih satu cara:

- SU mengeksport CSV (langkah 1 di bawah) dan menghantarnya kepada pentadbir (contohnya melalui emel KPTM), kemudian pentadbir mengimportnya; **atau**
- pentadbir berkongsi Sheet dengan SU sebagai **Editor** (butang **Kongsi** / Share), dan SU mengimport CSV sendiri. Hanya pentadbir yang menggunakan menu **Last Man Out**.

1. Dalam planner: menu **⋯** › **Giliran Last Man Out** › **Eksport CSV untuk Google Sheet**.
   Satu fail bernama seperti `giliran-lmo-2026-12-01.csv` dimuat turun.
2. Dalam Google Sheet, klik tab **Giliran**, kemudian klik sel **A1**.
3. Pilih **Fail › Import** (File › Import) › tab **Muat naik** (Upload) › seret fail CSV tadi ke dalam kotak.
4. Dalam tetingkap **Import fail** (Import file):
   - Lokasi import (Import location): **Gantikan helaian semasa** (Replace current sheet)
   - Jenis pemisah (Separator type): **Kesan secara automatik** (Detect automatically)
   - **Buang tanda** pada **Tukar teks kepada nombor, tarikh dan formula** (Convert text to numbers, dates, and formulas)
   - Tekan **Import data**.
5. Semak baris 1. Ia mesti mengandungi tajuk ini:
   `ID, Mula, Tamat, Masa mula, Masa tamat, Nama, Emel, No WhatsApp, Jawatan, Program, Cuti, Emel dihantar, Kalendar dihantar, WhatsApp dihantar, Had pengesahan, Kod pengesahan, Emel KJ, Hari tiada tugas`

   (Fail CSV daripada planner versi lama tidak mempunyai 4 lajur terakhir. Skrip masih berfungsi, tetapi butang Selesai memerlukan planner terkini.)
6. Semak lajur **Emel**. PIC tanpa emel tidak akan menerima emel atau jemputan kalendar (skrip akan memberitahu pentadbir).
   Pastikan baris SU (Jawatan **Setiausaha**) mempunyai emel SU: ke situlah emel WhatsApp hari bertugas dihantar. Jika SU tiada dalam giliran, tetapkan emelnya melalui menu **Emel Setiausaha (WhatsApp)** (Langkah 4).
7. Pastikan nama tab masih **Giliran**.

Kenapa buang tanda "Tukar teks...": supaya nombor seperti `60123456789` dan tarikh `2026-12-07` kekal seperti dalam planner. Jika terlupa, skrip masih faham tarikh seperti `7/12/2026`.

---

## 4. Tampal kod skrip

1. Dalam Google Sheet: **Sambungan › Apps Script** (Extensions › Apps Script). Satu tab baharu dibuka.
2. Klik **Projek tanpa tajuk** (Untitled project) di kiri atas dan namakan **Last Man Out**.
3. Buka kod skrip di GitHub:
   **https://github.com/hafizi-ui/planner/blob/main/automation/LastManOut.gs**
   Tekan butang **Copy raw file** (ikon dua segi empat) di sebelah kanan atas kotak kod.
4. Kembali ke Apps Script. Dalam fail **Kod.gs** (Code.gs), tekan **Ctrl+A** (pilih semua) dan **Delete**, kemudian **Ctrl+V** (tampal).
5. Tekan ikon **Simpan projek** (Save project, ikon cakera) atau **Ctrl+S**.
6. Di sebelah kiri, tekan ikon gear **Tetapan projek** (Project Settings). Pada **Zon masa** (Time zone), pilih **(GMT+08:00) Kuala Lumpur** (jika Kuala Lumpur tiada dalam senarai, pilih **(GMT+08:00) Singapore Standard Time – Singapore**; waktunya sama, dan skrip sendiri sentiasa menggunakan zon Asia/Kuala_Lumpur).
7. Tutup tab Apps Script. Kembali ke Google Sheet dan **muat semula** halaman (tekan **F5**, atau **Ctrl+R** / butang ⟳; pada sesetengah laptop F5 ialah butang mute).
   Selepas beberapa saat, menu baharu **Last Man Out** muncul di sebelah **Bantuan** (Help).

Menu **Last Man Out** mengandungi:

| Menu | Fungsi |
|---|---|
| **Pasang (sekali sahaja)** | Mulakan peringatan automatik setiap pagi |
| **Uji tanpa hantar** | Lihat apa yang akan dihantar pada sesuatu tarikh. Tiada apa-apa dihantar. |
| **Hantar emel ujian kepada saya** | Terima contoh emel PIC, jemputan kalendar dan emel WhatsApp SU. Hanya anda (pentadbir) yang terima. |
| **Jalankan sekarang** | Hantar sekarang notis yang perlu dihantar hari ini (tanpa tunggu esok pagi) |
| **Status automatik** | Lihat sama ada automatik berjalan (larian harian dan semakan 10 minit terakhir). Jadual yang hilang dipasang semula serta-merta. |
| **Pautan Selesai (web app)** | Simpan URL web app untuk butang Selesai (Langkah 11) |
| **Emel Ketua Jabatan** | Tetapkan emel lain untuk amaran, contohnya pemangku Ketua Jabatan (Langkah 11) |
| **Emel Setiausaha (WhatsApp)** | Tetapkan emel SU yang menerima emel WhatsApp hari bertugas dan salinan amaran. Tulis **PADAM** untuk kembali kepada emel baris Setiausaha dalam Sheet. |
| **Henti automatik** | Hentikan semua peringatan automatik (meminta pengesahan dahulu, dan memaklumkan pentadbir serta SU melalui emel) |

---

## 5. Pasang (sekali sahaja)

1. Pilih **Last Man Out › Pasang (sekali sahaja)**.
2. Kali pertama, Google meminta kebenaran:
   - **Kebenaran diperlukan** (Authorization required) › **Teruskan** (Continue).
   - Pilih akaun KPTM anda (akaun ini yang akan menghantar emel dan jemputan).
   - Jika muncul **Google belum mengesahkan apl ini** (Google hasn't verified this app): ini **dijangka**, kerana skrip ini milik anda sendiri dan bukan apl awam. Tekan **Lanjutan** (Advanced) › **Pergi ke Last Man Out (tidak selamat)** (Go to Last Man Out (unsafe)).
   - Baca senarai kebenaran dan tekan **Benarkan** (Allow). Skrip memerlukan kebenaran untuk:
     - melihat dan mengubah **Sheet ini sahaja** (untuk membaca jadual dan menulis tarikh dihantar);
     - menghantar emel daripada akaun anda (atas nama JPPP Smart Planner);
     - mengurus kalendar anda (untuk mencipta jemputan);
     - berjalan semasa anda tiada (jadual setiap pagi, dan semakan butang Selesai setiap 10 minit);
     - memaparkan menu dan kotak mesej dalam Sheet;
     - melihat alamat emel anda (supaya laporan masalah sampai kepada anda).
3. Jika klik pertama hanya memaparkan skrin kebenaran, pilih **Pasang (sekali sahaja)** sekali lagi.
4. Mesej **Automatik dipasang** muncul, bersama bilangan giliran yang dijumpai dalam tab Giliran, **emel SU** yang akan menerima emel WhatsApp, dan emel anda untuk laporan masalah. Semak emel SU itu.

Menekan **Pasang** dua kali tidak mendatangkan masalah: hanya dua jadual disimpan (larian harian 7 pagi, dan semakan butang Selesai setiap 10 minit pada hari bekerja mulai 17:00; semakan ini tidak berbuat apa-apa selagi butang Selesai belum dipasang).

Jika anda memasang selepas jam 8 pagi, notis yang perlu dihantar hari ini dihantar sendiri dalam masa 10 minit (atau pilih **Jalankan sekarang** untuk menghantarnya serta-merta).

---

## 6. Uji dengan selamat

### A. Uji tanpa hantar (tiada apa-apa dihantar)

1. Pilih **Last Man Out › Uji tanpa hantar**.
2. Taip satu tarikh, contohnya **hari Sabtu sebelum giliran pertama** (`5/12/2026` untuk giliran yang bermula Isnin 7/12/2026). Kosongkan untuk hari ini.
3. Satu kotak menyenaraikan apa yang skrip **akan** buat pada hari itu: emel kepada siapa, jemputan kalendar berapa hari, dan masalah (jika ada).
4. Cuba juga tarikh **hari pertama giliran**. Kotak itu sepatutnya menyebut *"Emel kepada Setiausaha Jabatan (emel SU) dengan pautan WhatsApp untuk ..."*.

### B. Hantar emel ujian kepada saya

1. Pilih **Last Man Out › Hantar emel ujian kepada saya**.
2. Anda (pentadbir) menerima **dua emel bertanda [UJIAN]**:
   - emel yang sama seperti yang akan diterima PIC giliran seterusnya;
   - contoh emel hari bertugas yang akan diterima SU, dengan butang WhatsApp. Anda boleh tekan butang itu untuk melihat mesej dalam WhatsApp, tetapi **jangan tekan Hantar** (mesej itu ditujukan kepada PIC).

   Kotak mesej selepas itu menunjukkan emel SU yang akan menerima emel WhatsApp sebenar.
3. Satu acara **[UJIAN] Last Man Out (MQS): ...** dicipta dalam Google Calendar anda pada tarikh giliran seterusnya. Tiada jemputan dihantar kepada sesiapa.
   **Padam acara ujian itu** selepas menyemak: klik acara › ikon tong sampah › pilih **Semua acara** (All events).

Ujian ini tidak dikira sebagai "sudah dihantar". PIC sebenar tetap menerima notis pada masanya.

---

## 7. Tandakan tetapan dalam planner (SU)

Dalam planner SU: menu **⋯** › **Giliran Last Man Out** › **Tetapan giliran** › tandakan
**Emel & kalendar dihantar automatik oleh Google Apps Script**.

Selepas itu:

- planner tidak lagi meminta SU menghantar emel dan jemputan kalendar (skrip yang menghantar);
- planner masih mengingatkan SU tentang WhatsApp pada hari bertugas;
- planner memberi amaran apabila jadual berubah dan CSV perlu dieksport semula ke Google Sheet.

---

## 8. Bila giliran berubah

Setiap kali SU mengubah giliran dalam planner (tukar giliran, **Cuti umum / tiada tugas**, **Jana semula**, **Sambung satu pusingan**, atau mengemas kini emel / No. WhatsApp ahli):

1. Planner: **Eksport CSV untuk Google Sheet**.
2. Google Sheet (pentadbir, atau SU jika Sheet dikongsi): klik tab **Giliran**, kemudian **Fail › Import › Muat naik** dengan tetapan yang sama seperti Langkah 3 (**Gantikan helaian semasa**, buang tanda **Tukar teks...**), dan tekan **Import data**.

Apa yang skrip buat selepas itu:

- PIC yang sudah dimaklumkan **tidak** menerima emel kali kedua.
- Jika giliran ditukar **selepas** jemputan dihantar (hari D−2 atau D−1), jemputan kalendar PIC lama **dibatalkan secara automatik**, dan PIC baharu menerima emel serta jemputan pada larian pagi berikutnya. Untuk menghantar serta-merta, pilih **Jalankan sekarang**. PIC lama juga perlu dimaklumkan secara peribadi; emel laporan kepada pentadbir menyenaraikannya.
- Jika giliran ditukar **selepas tugas bermula**, skrip tidak menghantar emel. Emel laporan kepada pentadbir meminta PIC berkenaan dimaklumkan sendiri.
- Minggu **Cuti umum / tiada tugas**: tiada notis. Jemputan yang sudah dihantar untuk minggu itu dibatalkan.
- Butang Selesai (Langkah 11): apabila PIC bagi sesuatu giliran ditukar, planner memberi **kod baharu** kepada giliran itu. Pautan lama tidak sah lagi; PIC baharu menerima pautan baharu dalam emel dan WhatsApp.

Lajur **Emel dihantar**, **Kalendar dihantar**, **ID acara** dan **Catatan skrip** diisi oleh skrip. Tidak mengapa jika lajur itu hilang selepas import semula; rekod "sudah dihantar" juga disimpan dalam skrip.

---

## 9. Henti automatik

Pilih **Last Man Out › Henti automatik** dan jawab **Yes** pada amaran. Skrip tidak akan menghantar apa-apa lagi (termasuk peringatan dan amaran butang Selesai). Pautan Selesai masih boleh dibuka dan merekod pengesahan, tetapi tiada amaran dihantar.

- Pentadbir dan SU menerima emel *"Last Man Out: automatik DIHENTIKAN"*, dan planner SU memaparkan **Automatik TIDAK berjalan**, supaya ia tidak berlaku tanpa disedari.
- Jika anda menutup Sheet lama, pilih menu ini dalam **Sheet lama itu sahaja**, bukan dalam Sheet yang sedang digunakan.

- Rekod "sudah dihantar" disimpan. Jika anda **Pasang** semula kemudian, tiada sesiapa menerima notis berganda.
- Dalam planner SU, buang tanda tetapan di Langkah 7 supaya planner kembali mengingatkan SU menghantar emel dan jemputan kalendar sendiri.
- Untuk membuang sepenuhnya: padam Google Sheet itu.

---

## 10. Masalah lazim

| Masalah | Apa perlu dibuat |
|---|---|
| PIC kata tidak terima emel | Minta mereka semak folder **Spam** atau **Promosi** dan tekan **Bukan spam** (Not spam). Semak ejaan emel dalam lajur **Emel** dan lajur **Catatan skrip**. |
| PIC tidak nampak acara dalam kalendar | Minta mereka buka emel jemputan dan tekan **Ya** (Yes). Semak lajur **Kalendar dihantar**. |
| Emel laporan menyebut **kuota emel harian hampir habis** | Google mengehadkan bilangan emel sehari (akaun Google Workspace lebih kurang 1,500; Gmail peribadi 100). Skrip berhenti apabila baki kurang daripada 5 dan mencuba lagi esok, sebelum giliran bermula. Biasanya berlaku jika akaun yang sama menghantar emel beramai-ramai (mail merge). |
| Mesej **Akses disekat**, **This app is blocked**, atau "pentadbir anda telah menyekat..." | Unit IT KPTM mungkin menyekat Apps Script atau skrip yang belum disahkan. Hubungi Unit IT KPTM dan minta Google Apps Script dibenarkan untuk akaun anda (skrip sendiri dalam satu Sheet, yang menghantar emel, mencipta acara kalendar dan berjalan setiap pagi). Sementara itu, SU membuang tanda tetapan di Langkah 7: planner akan memaparkan sepanduk dengan butang Emel / Kalendar / WhatsApp, satu tekan untuk setiap notis. |
| Menu **Last Man Out** tidak muncul | Muat semula Sheet (**F5**, atau **Ctrl+R** / butang ⟳; pada sesetengah laptop F5 ialah butang mute) dan tunggu 10 saat. Pastikan kod sudah disimpan (Langkah 4). Jika anda log masuk ke lebih daripada satu akaun Google dalam pelayar yang sama, log keluar akaun lain atau guna tetingkap Inkognito. |
| Emel **"skrip tidak dapat membaca Sheet"** | Tab **Giliran** telah dinamakan semula atau dipadam, atau baris tajuk hilang. Import semula CSV giliran ke tab **Giliran** (Langkah 3). |
| Tarikh kelihatan pelik, cth. `12/7/2026` untuk 7 Disember | Tetapkan Tempat (Locale) **Malaysia** (Langkah 2) dan import semula dengan **Tukar teks...** tidak bertanda. |
| Butang WhatsApp membuka nombor yang salah | Betulkan No. WhatsApp dalam planner (**Kenalan pasukan**; format `012-345 6789` diterima), eksport dan import semula. |
| SU tidak menerima emel WhatsApp hari bertugas | Semak baris **Setiausaha** dalam Sheet mempunyai emel SU yang betul, atau pilih menu **Emel Setiausaha (WhatsApp)**. Mesej **Pasang** dan **Hantar emel ujian kepada saya** menunjukkan emel yang digunakan. Minta SU semak folder **Spam**. |
| Mahu tukar masa skrip berjalan | Dalam Apps Script, ubah `RUN_HOUR: 7` (contohnya kepada `6`), simpan, kemudian pilih **Pasang (sekali sahaja)** sekali lagi. |
| Mahu lihat apa yang skrip buat setiap hari | Dalam Apps Script, klik **Pelaksanaan** (Executions) di sebelah kiri. Lajur **Catatan skrip** dalam Sheet juga mencatat setiap tindakan. |
| Planner atau Sheet memaparkan **Automatik TIDAK berjalan** | Pilih **Last Man Out › Status automatik**. Jadual yang hilang dipasang semula serta-merta, dan notis yang tertinggal dihantar dalam masa 10 minit. Jika mesej itu kata automatik **dihentikan**, pilih **Pasang (sekali sahaja)**. |
| Ketua Jabatan tidak menerima WhatsApp | Ini dijangka: skrip tidak boleh menghantar WhatsApp sendiri (lihat Langkah 1). Ketua Jabatan menerima **emel**. SU boleh menghantar WhatsApp kepada Ketua Jabatan dengan butang **WhatsApp KJ** dalam tab Last Man Out planner. |

---

## 11. Butang Selesai (pengesahan selepas tugas)

Pilihan tambahan. PIC bertugas menekan **Selesai** selepas menyemak pejabat. Jika tiada pengesahan, Ketua Jabatan dimaklumkan secara automatik.

### 11.1 Apa yang berlaku

- Mesej WhatsApp, emel D−2 dan jemputan Google Calendar mengandungi **pautan peribadi** PIC, contohnya:
  `https://script.google.com/macros/s/.../exec?t=lmo-2026-12-07&k=...`
- Selepas tugas, PIC membuka pautan itu, menanda **lima perkara** senarai semak, dan menekan **Selesai / Done**. Butang boleh ditekan mulai 12:00 pada hari bertugas.
- **18:15**: jika belum disahkan, PIC menerima emel peringatan dengan pautan yang sama.
- **18:30** (had pengesahan): jika masih belum, **Ketua Jabatan** menerima emel *"... belum mengesahkan tugas"*, dengan **salinan kepada SU dan pentadbir**. Amaran sampai dalam masa lebih kurang 10 minit selepas had.
- Jika PIC menekan Selesai selepas amaran, status direkod **Lewat** dan Ketua Jabatan menerima satu emel susulan (salinan kepada SU dan pentadbir).
- Setiap pengesahan direkod dalam tab baharu **Pengesahan** (dicipta secara automatik): Tarikh, ID, Nama PIC, Masa disahkan, Status (**Tepat masa**, **Lewat**, **Tidak disahkan** atau **Tiada tugas**), Senarai semak, Peringatan PIC, Amaran KJ, Susulan KJ. Tab ini boleh dicetak sebagai **bukti audit MQS**.
- Hari **Tiada tugas** (contohnya cuti umum di tengah minggu, ditanda dalam planner) dan hari Sabtu/Ahad tidak disemak. Tiada amaran.
- Senarai semak kertas dan tandatangan masih boleh digunakan seperti biasa.
- Jika skrip gagal berjalan sepanjang petang (jarang berlaku), amaran dihantar keesokan paginya dengan tajuk berakhir *"(semalam)"*.
- Membuka pautan **tidak pernah** merekod apa-apa. Hanya butang Selesai merekod pengesahan, dan menekannya dua kali tidak mengubah apa-apa.

### 11.2 Kemas kini kod

1. Salin kod terkini **LastManOut.gs** dari GitHub (Langkah 4) dan tampal menggantikan kod lama dalam Apps Script. Simpan.
2. Dalam Google Sheet, pilih **Last Man Out › Pasang (sekali sahaja)** sekali lagi. Jika Google meminta kebenaran baharu, benarkan.

### 11.3 Deploy web app (sekali sahaja)

1. Dalam Apps Script, tekan butang biru **Deploy** di kanan atas › **New deployment** (dalam BM mungkin dipaparkan sebagai **Gunakan › Penggunaan baharu**).
2. Tekan ikon gear di sebelah **Select type** › pilih **Web app** (Apl web).
3. Isi:
   - Description: `Butang Selesai`
   - **Execute as** (Laksanakan sebagai): **Me** (akaun anda)
   - **Who has access** (Siapa yang mempunyai akses): **Anyone** (Sesiapa sahaja)
4. Tekan **Deploy**. Jika diminta, tekan **Authorize access** dan benarkan (seperti Langkah 5).
5. Salin **Web app URL**. URL itu bermula `https://script.google.com/` dan **berakhir dengan `/exec`**.

Kenapa **Anyone**: ramai PIC membuka pautan WhatsApp dalam pelayar yang tidak log masuk ke akaun KPTM. Jika akses dihadkan, mereka melihat skrin log masuk, tidak dapat menekan Selesai, dan Ketua Jabatan menerima amaran palsu. Keselamatan dijaga oleh **kod rahsia** dalam setiap pautan: pautan tanpa kod yang betul hanya memaparkan *"Pautan ini tidak sah"*, tanpa nama sesiapa.

### 11.4 Simpan URL dalam Sheet

1. Dalam Google Sheet: **Last Man Out › Pautan Selesai (web app)**.
2. Tampal URL tadi dan tekan **OK**. Skrip menyimpan URL itu, menulis kod pengesahan bagi giliran yang belum ada kod, dan memaparkan URL itu semula.

### 11.5 Simpan URL dalam planner SU (hari yang sama)

Pentadbir menghantar URL web app kepada SU. Kemudian SU:

1. Dalam planner: **⋯ › Giliran Last Man Out › Tetapan giliran**.
2. Tampal URL yang sama dalam **URL web app Selesai (pilihan)**. Semak **Had pengesahan Selesai** (lalai 18:30).
3. **Eksport CSV untuk Google Sheet** dan import semula ke tab **Giliran** (Langkah 3).

Buat Langkah 11.4 dan 11.5 pada hari yang sama, sebelum notis seterusnya dihantar, supaya pautan dalam mesej PIC menggunakan kod yang sama seperti dalam Sheet.

Giliran yang sudah bermula sebelum URL disimpan tidak akan menimbulkan amaran (PIC itu belum menerima pautan).

### 11.6 Emel Ketua Jabatan

- Skrip menggunakan emel kenalan planner yang **Jawatan**nya **Ketua Jabatan** (lajur **Emel KJ** dalam CSV). Pastikan kenalan itu ada emel, kemudian eksport dan import semula.
- Untuk pemangku Ketua Jabatan: **Last Man Out › Emel Ketua Jabatan**, tulis emel pemangku. Tulis **PADAM** untuk kembali kepada emel dalam Sheet.
- Jika tiada emel Ketua Jabatan, amaran dihantar **kepada SU** (salinan kepada pentadbir), dengan penjelasan di bahagian atas emel supaya SU dapat memajukannya kepada Ketua Jabatan.

### 11.7 Uji dengan selamat

- **Uji tanpa hantar** kini menerima masa: tulis contohnya `8/12/2026 18:35`. Kotak itu menyenaraikan peringatan dan amaran yang **akan** dihantar pada masa itu. Tiada apa-apa dihantar.
- **Hantar emel ujian kepada saya**: emel ujian mengandungi pautan Selesai sebenar PIC seterusnya. Anda boleh membukanya untuk melihat halaman (membuka pautan tidak merekod apa-apa), tetapi **jangan tekan Selesai** bagi pihak PIC.

### 11.8 Bila kod dikemas kini kemudian

Jangan cipta **New deployment** baharu: URL baharu akan merosakkan semua pautan yang sudah dihantar. Sebaliknya:

**Deploy › Manage deployments** (Urus deployment) › ikon pensel (**Edit**) › **Version: New version** › **Deploy**. URL kekal sama.

Langkah ini juga mengaktifkan semakan status yang digunakan oleh planner SU (*Automatik berjalan* dalam tab Last Man Out). Semakan itu hanya bertanya sama ada automatik berjalan: tiada nama, emel atau data lain dihantar atau dipulangkan. Jika jadual automatik hilang, semakan itu memasangnya semula.

### 11.9 Jika "Anyone" tidak ditawarkan

Pentadbir KPTM mungkin hanya membenarkan **Anyone within Kolej Poly-Tech MARA**. Pilih itu buat sementara, dan:

- PIC mesti membuka pautan dalam pelayar yang log masuk dengan akaun `@kptm.edu.my` (dalam WhatsApp: tekan lama pautan › **Buka dalam Chrome** atau **Safari**);
- jangkakan beberapa amaran palsu kepada Ketua Jabatan sehingga Unit IT membenarkan **Anyone**. Minta Unit IT KPTM membenarkannya.

### 11.10 Masalah lazim (butang Selesai)

| Masalah | Apa perlu dibuat |
|---|---|
| PIC melihat *"Pautan ini tidak sah atau telah dibatalkan"* | Giliran diubah dalam planner (kod baharu) tetapi CSV belum diimport semula, atau PIC membuka pautan lama selepas giliran ditukar. Eksport dan import semula, kemudian hantar pautan terkini. |
| PIC melihat skrin log masuk Google | Semak **Who has access** = **Anyone** (Langkah 11.3), atau lihat Langkah 11.9. |
| *"Butang Selesai boleh ditekan mulai 12:00"* | Pautan dibuka sebelum 12:00 pada hari bertugas. Cuba lagi selepas tugas. |
| *"Tiada tugas Last Man Out untuk ... hari ini"* | Bukan hari bertugas PIC itu (atau hari itu ditanda **Tiada tugas**). |
| Ketua Jabatan menerima amaran walaupun PIC sudah bertugas | PIC terlupa menekan Selesai. Status kekal dalam tab Pengesahan; jika PIC menekan Selesai selepas itu, Ketua Jabatan menerima emel susulan. |
| Mahu hentikan amaran Selesai sahaja | Dalam Apps Script, ubah `CONFIRM: true` kepada `CONFIRM: false`, dan simpan. Notis giliran (emel, kalendar, WhatsApp) diteruskan. |
| Mahu tukar masa peringatan | `REMIND_BEFORE: 15` (minit sebelum had; `0` = tiada peringatan). Had pengesahan ditetapkan dalam planner. |

## 12. Modul 1: Pautan Siap untuk tugasan mesyuarat

Skrip yang sama juga menjaga **tugasan mesyuarat** (Modul 1 planner). Tiada skrip lain perlu dipasang.

### 12.1 Apa yang berlaku

| Bila | Apa berlaku | Siapa terima |
|---|---|---|
| SU menghantar tugasan kepada PIC (WhatsApp/emel dari planner) | Mesej disertakan **pautan peribadi**. Planner menyalin tugasan itu ke tab **Tugasan** dalam Sheet | PIC |
| PIC siap | PIC tekan pautan, tulis **catatan ringkas** (wajib) dan tekan **Hantar: Tugasan siap** | SU menerima emel dengan catatan PIC; planner menanda tugasan **Siap** sendiri |
| **Sehari sebelum tarikh akhir** (sekitar 7 pagi) | Emel peringatan dengan pautan Siap, jika belum siap. Jika terlepas, dihantar pada tarikh akhir | PIC (balasan sampai kepada SU) |
| Hari bekerja **selepas tarikh akhir**, jika PIC belum lapor siap | Emel amaran | **Ketua Jabatan**, salinan kepada SU, pentadbir dan PIC |
| PIC lapor siap selepas amaran | Emel susulan | Ketua Jabatan, salinan kepada SU |

- Hanya tugasan yang **dihantar dengan pautan** terlibat. Tugasan lama (sebelum pautan diaktifkan) tidak menerima peringatan atau amaran.
- Tugasan tanpa tarikh akhir: pautan Siap tetap berfungsi, tetapi tiada peringatan atau amaran automatik. Dalam planner, butang peringatan muncul selepas 2 hari bekerja tanpa balasan.
- Tugasan yang dipadam dalam planner ditanda **Dibatalkan** dalam Sheet; tiada peringatan atau amaran lagi.
- **Salin maklum balas** (planner › Mesyuarat › kumpulan Siap) menyalin semua catatan PIC, mengikut mesyuarat, untuk ditampal dalam senarai maklum balas.

### 12.2 Pasang (sekali sahaja, kira-kira 5 minit)

1. Buka Google Sheet giliran › **Sambungan › Apps Script** (Extensions › Apps Script).
2. Padam semua kod lama dalam `LastManOut.gs` (Ctrl+A, Delete), tampal kod terkini dari GitHub (`automation/LastManOut.gs`, butang **Copy raw file**), dan tekan **Simpan** (ikon cakera).
3. **Deploy › Manage deployments** (Urus deployment) › ikon pensel (**Edit**) › **Version: New version** › **Deploy**. Jangan buat *New deployment*: URL mesti kekal sama.
4. Kembali ke Sheet dan muat semula halaman (Ctrl+R). Pilih **Last Man Out › Kunci planner (Tugasan)**. Kali pertama, Google mungkin meminta kebenaran: tekan **Continue** dan **Allow**.
5. Kotak yang terbuka mengandungi butang **Aktifkan pautan Siap dalam planner**. Tekan butang itu pada komputer atau telefon yang digunakan untuk planner (selepas log masuk). Planner membuka **Lagi › Pautan Siap PIC** dan menunjukkan **Aktif · disegerak**.
   - Cara lain: salin **URL web app** dan **Kunci** dari kotak itu ke planner: **Lagi › Pautan Siap PIC › Simpan dan uji**.
   - Ulang langkah ini pada **setiap akaun** planner (hafizi, sharifah, iffah, afiqah). Kunci yang sama untuk semua; tekan **YA** (bukan TIDAK) bila ditanya, kerana TIDAK membuat kunci baharu dan memutuskan akaun lain.
6. Tab **Tugasan** dicipta sendiri dalam Sheet. Jangan ubah lajur **ID** dan **Kod**; lajur lain boleh dibaca, dan anda boleh menambah lajur sendiri di sebelah kanan.

### 12.3 Senarai tugasan dikongsi antara akaun

Sejak versi ini, semua tugasan mesyuarat dalam planner (bukan hanya yang sudah dihantar) dikongsi melalui tab **Tugasan** yang sama, supaya keempat-empat akaun nampak senarai yang sama.

- Tugasan yang ditambah, diubah atau dipadam dalam mana-mana akaun sampai ke akaun lain dalam masa seminit (planner segerak setiap minit selagi dibuka, dan bila anda kembali ke app).
- Jika dua akaun mengubah tugasan yang sama, **perubahan terbaru menang**.
- Tugasan yang dipadam di satu akaun hilang di akaun lain. Tugasan yang sudah siap kekal dalam rekod Sheet.
- Butang **Semak sekarang** di bawah tajuk Mesyuarat menyegerak dengan serta-merta. Tulisan di bawahnya menunjukkan bila senarai kali terakhir dikemas kini.
- Jika tulisan itu menunjukkan **Skrip versi lama**, skrip dalam Sheet belum di-deploy seperti langkah 12.2 nombor 2 dan 3. Senarai dikongsi tidak berfungsi sehingga itu dibuat.

### 12.4 Uji dengan selamat

- **Last Man Out › Uji tanpa hantar**, tulis tarikh esok: kotak itu menyenaraikan peringatan dan amaran tugasan yang **akan** dihantar. Tiada apa-apa dihantar.
- Hantar satu tugasan ujian kepada diri sendiri dari planner, buka pautan dalam mesej, tulis catatan dan tekan **Hantar: Tugasan siap**. Dalam beberapa minit (atau tekan **Segerak sekarang** dalam Lagi › Pautan Siap PIC), tugasan itu ditanda Siap dalam planner bersama catatan anda.

### 12.5 Masalah lazim (Pautan Siap)

| Mesej dalam planner | Apa perlu dibuat |
|---|---|
| *Kunci salah* | Kunci telah ditukar dalam Sheet. Pilih Last Man Out › Kunci planner (Tugasan) › **YES**, dan tekan butang Aktifkan semula. |
| *Skrip belum ada kunci* | Langkah 12.2 nombor 4 belum dibuat. |
| *Skrip versi lama* | Langkah 12.2 nombor 2 dan 3 belum dibuat (kod baharu belum di-deploy sebagai versi baharu). Senarai dikongsi juga tidak berfungsi sehingga itu. |
| *Skrip tidak dapat dihubungi* | Tiada internet, atau URL web app salah. Semak URL dalam Pautan Siap PIC. |
| PIC melihat *"Pautan ini tidak sah"* | Tugasan dipadam dalam planner, atau planner belum menyegerak (tunggu seminit dan buka pautan semula). |
| Mahu berhenti menggunakan pautan Siap | Planner › Lagi › Pautan Siap PIC › Tetapan › **Matikan**. Mesej selepas itu tidak lagi disertakan pautan. |

---

## Privasi data staf (PDPA)

- Google Sheet ini mengandungi nama, emel dan nombor telefon staf. **Jangan kongsi** dengan orang yang tidak berkenaan.
- **Jangan muat naik** fail CSV ahli atau CSV giliran ke GitHub atau tempat awam.
- Planner dan skrip ini tidak menghantar data ke mana-mana pelayan lain. Emel dan jemputan dihantar daripada akaun pentadbir terus kepada PIC bertugas, SU dan (untuk amaran) Ketua Jabatan sahaja.
- Jika Pautan Siap PIC diaktifkan, planner menyalin tugasan mesyuarat (teks tugasan, nama dan emel PIC, tarikh akhir, nama mesyuarat, serta status) ke tab **Tugasan** dalam Sheet ini sahaja. Tugasan ini dikongsi antara akaun planner jabatan. Catatan PIC disimpan di situ dan dihantar kepada SU.
- **Kunci planner** membolehkan sesiapa menghantar tugasan ke Sheet ini. Jangan kongsi kunci itu atau pautan Aktifkan; jika terdedah, buat kunci baharu (Kunci planner (Tugasan) › **NO**).
- Adalah baik untuk memaklumkan staf bahawa emel kerja dan No. WhatsApp mereka digunakan untuk peringatan giliran Last Man Out.
- Halaman butang Selesai hanya memaparkan nama PIC kepada orang yang memegang pautan peribadi dengan kod yang betul. Jangan kongsi pautan PIC lain.
