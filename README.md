# Personal Portfolio Website

Website portfolio pribadi berbasis HTML, CSS, dan JavaScript. Project ini dibuat agar mudah dipelajari pemula, tetapi tetap memakai struktur yang rapi dan fitur portfolio modern.

## Cara Menjalankan

1. Buka folder project di Visual Studio Code.
2. Klik kanan `index.html`.
3. Pilih `Open with Live Server`, atau buka file `index.html` langsung di browser.

## Struktur File

- `index.html`: halaman utama. Berisi hero, about, skills, services, projects, resume, contact, dan footer.
- `about.html`: halaman khusus biodata dan cerita belajar.
- `projects.html`: halaman ringkas untuk mengarahkan recruiter ke galeri project.
- `contact.html`: halaman form kontak terpisah.
- `css/style.css`: desain utama, layout, warna, card, button, navbar, footer, dan form.
- `css/responsive.css`: media query untuk tablet dan mobile.
- `css/animation.css`: loading screen, reveal animation, typing cursor, dan ripple button.
- `css/darkmode.css`: variable warna ketika dark mode aktif.
- `js/script.js`: hamburger menu, filter project, search project, dan tahun copyright.
- `js/darkmode.js`: theme toggle dan penyimpanan pilihan tema di Local Storage.
- `js/scroll.js`: sticky navbar state, progress bar, active navigation, dan back to top.
- `js/contact.js`: validasi form kontak menggunakan JavaScript.
- `js/animation.js`: scroll reveal, typing effect, counter, skill progress, loader, dan ripple.
- `images/`: visual hero, profile, dan thumbnail project.
- `assets/resume.pdf`: sample resume yang bisa diganti dengan CV asli.
- `assets/favicon.svg`: icon website.
- `robots.txt` dan `sitemap.xml`: file dasar SEO.

## Konsep yang Dipelajari

- Semantic HTML: memakai `header`, `nav`, `main`, `section`, `article`, `form`, dan `footer`.
- CSS Variables: warna dan spacing utama disimpan di `:root`, sehingga mudah diubah.
- Flexbox dan Grid: layout navbar, hero, card, project, dan footer dibuat responsif.
- Responsive Design: `responsive.css` mengubah layout menjadi satu kolom di layar kecil.
- DOM Manipulation: JavaScript membaca elemen HTML, mengubah class, text, dan style.
- Event Listener: klik tombol theme, hamburger, filter project, submit form, dan scroll halaman.
- Local Storage: pilihan dark mode tetap tersimpan setelah browser ditutup.
- Intersection Observer: animasi muncul saat elemen masuk viewport.
- Accessibility: ada alt image, aria label, focus state, semantic element, dan contrast yang baik.
- SEO Dasar: title, description, keywords, Open Graph, canonical, robots, dan sitemap.

## Cara Mengganti Data

- Ganti nama `John Doe` di semua file HTML dengan nama kamu.
- Ganti email, lokasi, pendidikan, dan tujuan karir di bagian About dan Contact.
- Ganti link `#` pada social media, GitHub, dan live demo dengan link asli.
- Ganti file `assets/resume.pdf` dengan CV milik kamu.
- Ganti URL `https://example.com/` di `index.html`, `robots.txt`, dan `sitemap.xml` dengan domain asli.

## Git dan GitHub

```bash
git init
git add .
git commit -m "Create personal portfolio website"
git branch -M main
git remote add origin https://github.com/username/portfolio-website.git
git push -u origin main
```

## Deploy ke GitHub Pages

1. Push project ke GitHub.
2. Buka repository di GitHub.
3. Masuk ke `Settings > Pages`.
4. Pilih branch `main`.
5. Pilih folder `/root`.
6. Simpan dan tunggu URL GitHub Pages aktif.

## Deploy ke Netlify

1. Login ke Netlify.
2. Pilih `Add new site`.
3. Hubungkan repository GitHub.
4. Karena project ini static HTML, build command dikosongkan.
5. Publish directory isi dengan `/`.

## Deploy ke Vercel

1. Login ke Vercel.
2. Pilih `Add New Project`.
3. Import repository GitHub.
4. Framework preset pilih `Other`.
5. Deploy.

## Tantangan Lanjutan

- Hubungkan form ke EmailJS.
- Buat versi React.
- Tambahkan backend Node.js dan Express untuk menyimpan pesan.
- Tambahkan blog Markdown.
- Tambahkan PWA dan offline mode.
- Integrasikan GitHub API untuk menampilkan repository otomatis.
