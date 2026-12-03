const projectDetails = {
    2: {
        title: "Game Tebak Warna TK",
        description: "Game edukasi warna untuk anak TK dengan suara pertanyaan, musik, dan level 1-4.",
        technologies: "Scratch"
    },
    3: {
        title: "Website",
        description: "Website katalog game Kulakoding Gamestudio dengan daftar permainan dan kalkulator paket.",
        technologies: "HTML, CSS, JavaScript"
    },
    4: {
        title: "Dream Walker",
        description: "Proyek game Scratch dengan menu utama dan beberapa layar pengaturan.",
        technologies: "Scratch"
    }
};

const blogPosts = {
    1: {
        title: "Pertama Kali Bikin Website, Rasanya Gimana?",
        paragraphs: [
            "Saat pertama belajar membuat website, saya sempat bingung membedakan HTML, CSS, dan JavaScript. Ketiganya sama-sama dipakai untuk membuat website, tetapi punya tugas yang berbeda.",
            "HTML menjadi struktur halaman, seperti judul, paragraf, gambar, dan tombol. CSS mengatur tampilannya, misalnya warna, ukuran tulisan, dan susunan elemen. JavaScript menambahkan interaksi, seperti tombol yang merespons klik atau fitur pencarian.",
            "Saya mulai memahami perbedaannya dengan mencoba membuat halaman sendiri. Saat mengerjakan portofolio ini, saya belajar menyusun isi dengan HTML, merapikan tampilannya dengan CSS, lalu memakai JavaScript untuk fitur seperti tema gelap dan filter proyek.",
            "Belajar coding perlu proses dan latihan. Kalau ada bagian yang belum berhasil, saya mencoba memeriksa kodenya sedikit demi sedikit. Dari situ saya belajar bahwa kesalahan bisa membantu saya memahami cara kerja website."
        ]
    },
    2: {
        title: "Cara Membuat Musik di Scratch Agar Tidak Terputus",
        paragraphs: [
            "Musik latar di Scratch bisa berhenti atau terputus jika blok suara dipasang pada sprite yang salah atau dipanggil berulang kali. Saya belajar untuk memisahkan tugas musik dari sprite karakter atau tombol permainan.",
            "Buat satu sprite khusus untuk musik, lalu susun bloknya: ketika bendera hijau diklik, jalankan blok selamanya, dan di dalamnya gunakan blok “mainkan suara sampai selesai”. Dengan begitu, Scratch menunggu musik selesai sebelum memutarnya lagi.",
            "Blok “mulai suara” langsung melanjutkan program tanpa menunggu suara selesai. Jika dipanggil berulang-ulang, suara dapat bertumpuk atau terdengar terputus. Untuk musik latar yang berulang, blok “mainkan suara sampai selesai” biasanya lebih sesuai.",
            "Terakhir, jalankan proyek dari awal dan dengarkan apakah musik berulang dengan lancar. Pastikan hanya satu sprite yang menjalankan musik latar agar tidak ada beberapa salinan suara yang dimainkan bersamaan."
        ]
    },
    3: {
        title: "Belajar Dark Mode dengan CSS Variables",
        paragraphs: [
            "CSS variables atau variabel CSS membantu menyimpan nilai warna di satu tempat. Misalnya, warna latar dan warna tulisan bisa disimpan sebagai variabel, lalu digunakan oleh banyak bagian halaman.",
            "Untuk membuat tema terang dan gelap, halaman dapat memakai nilai warna berbeda berdasarkan atribut data-theme pada elemen body. Saat tema berubah, JavaScript cukup mengganti nilai atribut tersebut; CSS kemudian menerapkan warna yang sesuai.",
            "Pilihan tema juga bisa disimpan di localStorage. Ketika halaman dibuka lagi, JavaScript membaca pilihan yang tersimpan dan menerapkan tema yang sama, sehingga pengguna tidak perlu memilih ulang setiap kali berkunjung.",
            "Cara ini membuat pengaturan warna lebih mudah dirawat. Jika ingin mengubah warna tema, cukup perbarui variabel CSS, bukan mencari dan mengganti warna satu per satu di seluruh file."
        ]
    }
};

function toggleTheme() {
    const isDark = document.body.dataset.theme !== "dark";
    document.body.dataset.theme = isDark ? "dark" : "light";
    localStorage.setItem("mayza-theme", document.body.dataset.theme);
}

function toggleLang() {
    const button = document.getElementById("langBtn");
    const language = button.textContent.trim() === "ID" ? "en" : "id";

    document.querySelectorAll("[data-id][data-en]").forEach((element) => {
        element.textContent = element.dataset[language === "en" ? "en" : "id"];
    });
    button.textContent = language === "en" ? "EN" : "ID";
}

let activeFilter = "all";

function filterProjects() {
    const query = document.getElementById("searchInput").value.trim().toLowerCase();

    document.querySelectorAll(".project-card").forEach((card) => {
        const matchesCategory = activeFilter === "all" || card.dataset.category === activeFilter;
        const matchesQuery = card.dataset.title.toLowerCase().includes(query);
        card.hidden = !(matchesCategory && matchesQuery);
    });
}

function setFilter(category, button) {
    activeFilter = category;
    document.querySelectorAll(".filter-btn").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    filterProjects();
}

function openDetail(projectId) {
    const project = projectDetails[projectId];
    if (!project) {
        return;
    }

    const gameEmbeds = {
        2: `<iframe class="scratch-embed" src="https://scratch.mit.edu/projects/1446552050/embed" allowtransparency="true" frameborder="0" scrolling="no" allowfullscreen title="Game Tebak Warna"></iframe>`,
        4: `<iframe class="scratch-embed" src="https://scratch.mit.edu/projects/1447252426/embed" allowtransparency="true" frameborder="0" scrolling="no" allowfullscreen title="Game Dream Walker"></iframe>`
    };
    const gameEmbed = gameEmbeds[projectId] || "";
    document.getElementById("detailContent").innerHTML =
        `<h2>${project.title}</h2><p>${project.description}</p><p><b>Teknologi:</b> ${project.technologies}</p>${gameEmbed}`;
    document.getElementById("detailModal").classList.add("open");
    document.getElementById("detailModal").setAttribute("aria-hidden", "false");
}

function openBlog(postId) {
    const post = blogPosts[postId];
    if (!post) {
        return;
    }

    const content = document.getElementById("detailContent");
    content.textContent = "";

    const title = document.createElement("h2");
    title.textContent = post.title;
    content.appendChild(title);

    const article = document.createElement("article");
    article.className = "blog-article";
    post.paragraphs.forEach((text) => {
        const paragraph = document.createElement("p");
        paragraph.textContent = text;
        article.appendChild(paragraph);
    });
    content.appendChild(article);

    document.getElementById("detailModal").classList.add("open");
    document.getElementById("detailModal").setAttribute("aria-hidden", "false");
}

function closeDetail() {
    document.getElementById("detailModal").classList.remove("open");
    document.getElementById("detailModal").setAttribute("aria-hidden", "true");
}

let toastTimer;

function sendContact(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const recipient = document.querySelector('a[href^="mailto:"]').getAttribute("href");
    const subject = encodeURIComponent(`Pesan dari ${formData.get("name")}`);
    const body = encodeURIComponent(
        `Nama: ${formData.get("name")}\nEmail: ${formData.get("email")}\n\n${formData.get("message")}`
    );
    const toast = document.getElementById("toast");
    toast.textContent = "Aplikasi email akan dibuka untuk mengirim pesan.";
    toast.classList.add("show");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove("show"), 3000);
    window.location.href = `${recipient}?subject=${subject}&body=${body}`;
}

document.addEventListener("DOMContentLoaded", () => {
    const savedTheme = localStorage.getItem("mayza-theme");
    if (savedTheme === "dark" || savedTheme === "light") {
        document.body.dataset.theme = savedTheme;
    }

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });
    document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));

    const countObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const counter = entry.target;
            const target = Number(counter.dataset.target);
            const duration = 800;
            const startedAt = performance.now();

            function updateCount(now) {
                const progress = Math.min((now - startedAt) / duration, 1);
                counter.textContent = String(Math.floor(target * progress));
                if (progress < 1) requestAnimationFrame(updateCount);
            }
            requestAnimationFrame(updateCount);
            observer.unobserve(counter);
        });
    }, { threshold: 0.6 });
    document.querySelectorAll(".counter").forEach((counter) => countObserver.observe(counter));

    const skillObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.style.width = entry.target.dataset.width;
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.4 });
    document.querySelectorAll(".skill-fill").forEach((bar) => skillObserver.observe(bar));

    document.getElementById("detailModal").addEventListener("click", (event) => {
        if (event.target.id === "detailModal") closeDetail();
    });
    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") closeDetail();
    });
});
