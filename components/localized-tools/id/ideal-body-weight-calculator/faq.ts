export interface IdealWeightFaqItem {
  question: string;
  answer: string;
}

export const idealBodyWeightFaqs: IdealWeightFaqItem[] = [
  {
    question: "Bagaimana cara menggunakan kalkulator berat badan ideal ini secara otomatis?",
    answer:
      "Menggunakan kalkulator berat badan ideal ini sangat mudah dan berjalan otomatis tanpa perlu menekan tombol hitung. Cukup pilih jenis kelamin, masukkan tinggi badan dalam sentimeter, serta masukkan berat badan saat ini dalam kilogram. Begitu ketiga input terisi dengan angka yang valid, hasil langsung muncul di layar: berat badan ideal, rentang berat badan normal, berat badan saat ini, selisih berat badan, persentase perbedaan, status berat badan, dan rekomendasi kesehatan. Jika salah satu kolom masih kosong atau berada di luar rentang valid, pesan peringatan akan tampil di bawah input terkait. Setelah hasil muncul, tombol salin hasil dan reset akan tampil untuk menyalin ringkasan atau mengulang perhitungan dengan cepat."
  },
  {
    question: "Apa perbedaan berat badan ideal dan rentang berat badan normal?",
    answer:
      "Berat badan ideal merupakan satu titik estimasi rujukan yang dihitung berdasarkan tinggi badan dan jenis kelamin sebagai patokan target umum. Sementara itu, rentang berat badan normal menunjukkan batas bawah dan batas atas berat badan (mengacu pada rentang BMI 18,5 hingga 24,9 untuk tinggi badan Anda) di mana proporsi tubuh umumnya berada pada zona yang sehat. Memahami keduanya sangat membantu karena tubuh manusia tidak selalu terpaku pada satu angka desimal tunggal. Menjaga berat badan berada di dalam rentang berat badan normal memberikan ruang adaptasi yang lebih realistis dan nyaman dalam kehidupan sehari-hari."
  },
  {
    question: "Bagaimana cara membaca selisih berat badan dan persentase perbedaan?",
    answer:
      "Selisih berat badan menunjukkan jarak kilogram antara berat badan saat ini dengan estimasi berat badan ideal Anda. Jika nilainya positif, berat badan saat ini berada di atas titik ideal; jika negatif, berarti berada di bawah titik ideal. Sementara itu, persentase perbedaan menggambarkan seberapa besar selisih tersebut dibandingkan dengan berat badan ideal dalam bentuk persentase. Melihat persentase perbedaan membantu Anda menilai skala perubahan yang dibutuhkan secara proporsional. Sebagai contoh, perubahan 3 kg pada berat badan ideal 50 kg memiliki persentase yang lebih besar dibandingkan pada berat badan ideal 75 kg."
  },
  {
    question: "Apakah kalkulator berat badan ideal berlaku untuk anak, remaja, dan ibu hamil?",
    answer:
      "Tidak, perhitungan berat badan ideal dewasa dan klasifikasi BMI umum tidak berlaku langsung untuk anak-anak, remaja, maupun ibu hamil. Anak dan remaja berada dalam fase pertumbuhan aktif sehingga penilaian status gizi dan pertumbuhan menggunakan kurva persentil berdasarkan usia dan jenis kelamin. Pada ibu hamil, peningkatan berat badan merupakan bagian normal dan penting dari kehamilan yang bergantung pada berat badan prakehamilan serta usia kehamilan. Oleh karena itu, gunakan hasil kalkulator ini sebagai referensi edukatif untuk orang dewasa dan konsultasikan dengan tenaga kesehatan bila diperlukan."
  },
  {
    question: "Mengapa jenis kelamin memengaruhi perhitungan berat badan ideal?",
    answer:
      "Secara umum, laki-laki dan perempuan dewasa memiliki rata-rata perbedaan komposisi tubuh, kepadatan massa otot, dan distribusi jaringan yang memengaruhi estimasi berat badan ideal pada tinggi badan yang sama. Oleh sebab itu, rumus estimasi berat badan ideal sering menyesuaikan faktor jenis kelamin agar rujukan target lebih proporsional. Meski demikian, dua individu dengan jenis kelamin dan tinggi badan yang sama tetap bisa memiliki komposisi otot dan lemak yang berbeda, sehingga angka ideal tetap berfungsi sebagai panduan awal rather than aturan kaku."
  },
  {
    question: "Bagaimana cara menentukan target perubahan berat badan yang aman dan berkelanjutan?",
    answer:
      "Menentukan target perubahan berat badan yang aman dimulai dengan melihat selisih berat badan dan persentase perbedaan secara realistis. Jika berada di atas rentang normal, target penurunan sekitar 0,25 hingga 0,5 kg per minggu umumnya lebih mudah dipertahankan daripada penurunan drastis. Jika berada di bawah rentang normal, penambahan bertahap dengan makanan bergizi padat energi dan latihan kekuatan membantu membangun massa tubuh secara sehat. Fokuslah pada konsistensi kebiasaan harian seperti porsi makan seimbang, tidur cukup, dan aktivitas fisik rutin."
  },
  {
    question: "Mengapa komposisi tubuh penting selain angka timbangan?",
    answer:
      "Timbangan hanya mengukur total massa tubuh yang terdiri atas otot, tulang, air, dan lemak. Seseorang yang rutin berlatih kekuatan mungkin memiliki berat badan yang tidak turun drastis, namun komposisi tubuhnya membaik karena massa otot meningkat sementara lemak berlebih berkurang. Sebaliknya, penurunan berat badan cepat yang didominasi kehilangan cairan atau massa otot sering kali kurang sehat dan mudah kembali naik. Oleh karena itu, gunakan berat badan ideal dan status berat badan sebagai titik awal, sambil memperhatikan kebugaran dan energi harian Anda."
  },
  {
    question: "Bagaimana menjaga berat badan tetap stabil setelah mencapai rentang normal?",
    answer:
      "Setelah berat badan berada di rentang normal, kunci utamanya adalah menjaga keseimbangan antara asupan energi dan pengeluaran energi sehari-hari. Pertahankan pola makan teratur dengan sayur, buah, protein cukup, dan karbohidrat berkualitas, serta hindari kembali ke kebiasaan makan berlebih secara tiba-tiba. Tetap aktif bergerak melalui olahraga rutin dan aktivitas harian, serta lakukan pengecekan berkala agar perubahan kecil dapat dikenali sejak dini sebelum menjadi selisih yang besar."
  },
  {
    question: "Apakah hasil dari kalkulator berat badan ideal ini bersifat medis?",
    answer:
      "Hasil dari kalkulator berat badan ideal ini bersifat informatif dan edukatif, bukan merupakan diagnosis medis atau resep perawatan. Perhitungan matematis tidak dapat melihat riwayat kesehatan, hasil laboratorium, komposisi lemak tubuh, atau kondisi klinis khusus yang Anda miliki. Jika Anda berencana melakukan program penurunan atau penambahan berat badan yang cukup besar, atau memiliki keluhan kesehatan tertentu, berkonsultasilah dengan dokter atau ahli gizi."
  },
  {
    question: "Bagaimana cara memulai ulang perhitungan dengan data baru?",
    answer:
      "Jika ingin menghitung ulang dengan tinggi badan atau berat badan yang berbeda, Anda dapat langsung mengubah nilai pada kolom input dan hasilnya akan otomatis diperbarui. Anda juga dapat menekan tombol reset yang muncul setelah hasil tampil untuk mengosongkan seluruh kolom input sekaligus. Setelah direset, formulir kembali ke kondisi awal tanpa nilai bawaan sehingga Anda dapat memasukkan data baru dengan rapi."
  }
];
