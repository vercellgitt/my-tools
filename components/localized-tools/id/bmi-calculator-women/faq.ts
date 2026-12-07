export interface BmiWomenFaqItem {
  question: string;
  answer: string;
}

export const bmiCalculatorWomenFaqs: BmiWomenFaqItem[] = [
  {
    question: "Bagaimana cara hitung bmi wanita menggunakan kalkulator lima input ini?",
    answer:
      "Untuk menggunakan fitur cara hitung bmi wanita secara otomatis, masukkan usia, berat badan dalam kilogram, tinggi badan dalam sentimeter, lingkar pinggang dalam sentimeter, serta pilih tingkat aktivitas harian Anda. Begitu kelima kolom terisi dengan nilai yang valid, hasil langsung muncul tanpa perlu menekan tombol hitung. Perhitungan ini menampilkan nilai BMI, kategori BMI, status berat badan, berat badan ideal, rentang berat badan normal, rasio pinggang terhadap tinggi, estimasi kebutuhan kalori harian, selisih berat badan, dan rekomendasi kesehatan. Jika ada input yang belum lengkap atau di luar rentang wajar, pesan peringatan akan tampil di bawah kolom tersebut. Setelah hasil muncul, Anda dapat menyalin ringkasan atau mereset formulir kapan saja."
  },
  {
    question: "Mengapa lingkar pinggang dan rasio pinggang terhadap tinggi penting bagi wanita?",
    answer:
      "Pada wanita, distribusi lemak tubuh sering kali memiliki pola yang berbeda dibandingkan pria dan dapat berubah seiring usia maupun fase kehidupan. Mengukur lingkar pinggang serta menghitung rasio pinggang terhadap tinggi memberikan informasi tambahan mengenai penumpukan lemak di area perut yang tidak terlihat hanya dari angka berat badan total. Rasio pinggang terhadap tinggi yang terlalu tinggi dapat menjadi sinyal untuk lebih memperhatikan kesehatan metabolik, meskipun nilai BMI berada di batas atas rentang normal. Sebaliknya, menggabungkan informasi BMI dengan rasio pinggang terhadap tinggi membantu memberikan gambaran proporsi tubuh yang lebih kontekstual dan edukatif bagi wanita dewasa."
  },
  {
    question: "Bagaimana estimasi kebutuhan kalori harian dihitung berdasarkan tingkat aktivitas?",
    answer:
      "Kebutuhan kalori harian pada kalkulator ini memperkirakan energi harian yang dibutuhkan tubuh berdasarkan rumus basal wanita (usia, berat badan, dan tinggi badan) yang dikalikan dengan faktor tingkat aktivitas yang Anda pilih. Tingkat aktivitas mencerminkan seberapa banyak energi terpakai dalam keseharian, mulai dari aktivitas ringan seperti banyak duduk bekerja hingga aktivitas tinggi dengan latihan fisik intensif. Mengetahui kebutuhan kalori harian membantu Anda menyusun porsi makan yang selaras dengan tujuan: menjaga berat badan stabil, menambah berat badan secara sehat jika masih kurang, atau melakukan defisit kalori moderat jika ingin menurunkan kelebihan berat badan."
  },
  {
    question: "Apakah hasil hitung BMI wanita berlaku selama masa kehamilan atau menyusui?",
    answer:
      "Tidak, klasifikasi BMI standar serta rumus kebutuhan kalori umum tidak dirancang untuk dijadikan acuan normalitas selama masa kehamilan. Pada saat hamil, peningkatan berat badan, perubahan lingkar pinggang, dan kebutuhan energi terjadi secara bertahap dan khusus untuk mendukung kesehatan ibu serta pertumbuhan janin, sehingga memerlukan grafik dan panduan obstetri tersendiri. Bagi ibu menyusui, kebutuhan energi dan cairan juga meningkat sehingga penyesuaian pola makan sebaiknya dibicarakan dengan dokter atau tenaga gizi. Untuk anak dan remaja perempuan, penilaian pertumbuhan juga menggunakan kurva persentil usia, bukan kategori BMI dewasa."
  },
  {
    question: "Bagaimana cara membaca kategori BMI dan status berat badan wanita dewasa?",
    answer:
      "Setelah data usia, berat badan, dan tinggi badan dimasukkan, sistem menghitung nilai BMI dan mengelompokkannya ke dalam kategori BMI standar dewasa. Nilai kurang dari 18,5 menunjukkan berat badan kurang, 18,5 hingga 24,9 berada pada rentang normal, 25,0 hingga 29,9 menandakan kelebihan berat badan, dan 30,0 atau lebih menunjukkan obesitas. Status berat badan merangkum posisi tersebut relatif terhadap rentang normal, sementara selisih berat badan memperlihatkan jarak kilogram terhadap berat badan ideal. Membaca seluruh indikator ini secara bersamaan membantu Anda menilai kondisi tubuh secara seimbang tanpa fokus berlebihan pada satu angka saja."
  },
  {
    question: "Langkah apa yang disarankan jika rasio pinggang terhadap tinggi melebihi batas wajar?",
    answer:
      "Jika rasio pinggang terhadap tinggi Anda berada di atas ambang proporsional (umumnya di atas 0,50 sebagai acuan edukatif umum), fokuslah pada perbaikan kualitas pola makan dan peningkatan aktivitas fisik teratur. Kurangi konsumsi minuman manis, makanan tinggi gula tambahan, dan lemak jenuh berlebih, lalu perbanyak sayuran berserat, buah utuh, kacang-kacangan, dan sumber protein tanpa lemak. Kombinasikan latihan aerobik seperti jalan cepat, bersepeda, atau berenang dengan latihan penguatan otot dua hingga tiga kali seminggu. Lakukan perubahan bertahap agar nyaman dijalankan dalam jangka panjang dan konsultasikan ke dokter bila memiliki faktor risiko kesehatan tertentu."
  },
  {
    question: "Bagaimana wanita dengan berat badan kurang dapat menaikkan berat badan secara sehat?",
    answer:
      "Bagi wanita yang berada pada kategori berat badan kurang atau memiliki selisih negatif terhadap berat badan ideal, peningkatan berat badan sebaiknya dilakukan secara perlahan dan terukur. Tambahkan asupan kalori harian secara bertahap dari makanan padat nutrisi seperti alpukat, kacang-kacangan, biji-bijian, susu atau yogurt, telur, ikan, serta karbohidrat utuh. Sertakan latihan resistensi atau beban ringan untuk mendukung pembentukan massa otot, bukan sekadar menambah lemak tubuh. Pantau perubahan berat badan dan energi tubuh setiap dua hingga empat minggu, dan pastikan tidak mengabaikan keluhan kelelahan berkepanjangan atau penurunan berat badan tanpa sebab yang jelas."
  },
  {
    question: "Apakah kalkulator ini menyimpan data pribadi atau mengirimkannya ke server?",
    answer:
      "Kalkulator ini dirancang untuk berjalan secara cepat dan langsung di peramban Anda sehingga proses perhitungan berlangsung seketika tanpa membebani halaman. Anda tidak perlu membuat akun atau memasukkan nama maupun email untuk menggunakan fitur cara hitung bmi wanita ini. Seluruh angka yang Anda ketikkan—seperti usia, berat badan, tinggi badan, lingkar pinggang, dan tingkat aktivitas—diproses lokal untuk menampilkan hasil otomatis. Setelah selesai, Anda dapat menggunakan tombol reset untuk mengosongkan seluruh kolom input sehingga data di layar kembali bersih."
  },
  {
    question: "Mengapa konsistensi tidur dan manajemen stres berpengaruh pada hasil evaluasi tubuh?",
    answer:
      "Kualitas tidur dan tingkat stres memengaruhi regulasi hormon lapar dan kenyang, tingkat energi harian, serta kecenderungan memilih makanan tinggi gula atau lemak. Kurang tidur kronis dapat membuat tubuh terasa lebih lelah sehingga frekuensi aktivitas fisik menurun dan pengaturan porsi makan menjadi lebih menantang. Mengupayakan tidur yang cukup setiap malam, mengelola stres harian dengan aktivitas menenangkan, serta menjaga hidrasi yang memadai merupakan fondasi penting yang melengkapi perhitungan BMI, rasio pinggang terhadap tinggi, dan kebutuhan kalori harian."
  },
  {
    question: "Seberapa sering sebaiknya wanita melakukan pengecekan ulang BMI dan lingkar pinggang?",
    answer:
      "Melakukan pengecekan ulang setiap dua hingga empat minggu umumnya sudah cukup untuk melihat tren perubahan yang bermakna tanpa memicu fluktuasi harian akibat retensi air atau siklus bulanan. Catat hasil nilai BMI, berat badan, lingkar pinggang, dan rasio pinggang terhadap tinggi pada waktu yang relatif sama di pagi hari setelah buang air kecil dan sebelum sarapan. Dengan memantau tren jangka menengah, Anda dapat mengevaluasi efektivitas pola makan dan olahraga secara lebih tenang dan objektif."
  }
];
