// === FUNGSI GLOBAL (Bisa dipakai di semua halaman) ===

/**
 * Fungsi ini memeriksa status login dan memperbarui UI.
 */
function cekStatusLogin() {
    // 1. Ambil nama dari localStorage
    const namaUser = localStorage.getItem('namaUserLoggedIn');

    // 2. Temukan elemen di HTML
    const elemenSalam = document.getElementById('salam-selamat-datang'); // Untuk sapaan di Beranda
    const linkLogin = document.getElementById('login-link'); // Link "Login"
    const linkRegister = document.getElementById('register-link'); // Link "Daftar"

    // 3. Jika ADA nama (artinya sudah login)
    if (namaUser) {
        
        // 3a. Ubah link "Login" menjadi "Halo, [NamaUser]"
        if (linkLogin) {
            linkLogin.textContent = `Halo, ${namaUser}`; 
            linkLogin.href = '#'; // Nanti bisa diubah ke halaman profil
            linkLogin.classList.remove('active'); 
        }
        
        // 3b. Ubah link "Daftar" menjadi "Logout"
        if (linkRegister) {
            linkRegister.textContent = 'Logout'; 
            linkRegister.href = '#'; // Hapus link ke register.html
            linkRegister.onclick = lakukanLogout; // Tambahkan fungsi logout
            linkRegister.classList.remove('btn-primary');
            linkRegister.classList.remove('active'); 
        }
        
        // 3c. Ubah sapaan di slider (jika ada)
        if (elemenSalam) {
            elemenSalam.textContent = `Selamat Datang, ${namaUser}!`;
        }
    }
}

/**
 * Fungsi ini akan dipanggil saat tombol "Logout" diklik
 * (LOGIKA SUDAH DIPERBAIKI: Hanya menghapus sesi, tidak data akun)
 */
function lakukanLogout() {
    // 1. Hapus HANYA data sesi login
    localStorage.removeItem('namaUserLoggedIn'); 
    
    // (Kita biarkan 'userNama', 'userEmail', dan 'userPassword' tetap tersimpan)
    
    // 2. Beri tahu user
    alert('Anda telah berhasil logout.');
    
    // 3. Arahkan ke halaman login
    window.location.href = 'akun.html';
}


// === EVENT LISTENER UTAMA (Router) ===
// Menunggu struktur HTML (DOM) selesai dimuat
document.addEventListener('DOMContentLoaded', () => {

    console.log("Website JLF & Co. Laundry berhasil dimuat!");

    // 1. JALANKAN INI DI SEMUA HALAMAN:
    // Cek status login untuk perbarui header (Halo, Nama / Logout)
    cekStatusLogin();

    // 2. LOGIKA UNTUK HALAMAN INDEX (Slider)
    // Cek apakah elemen slider ada di halaman ini?
    const slides = document.querySelectorAll('.slide');
    if (slides.length > 0) {
        // Jika ya, jalankan semua logika slider
        const nextBtn = document.querySelector('.next');
        const prevBtn = document.querySelector('.prev');
        const dots = document.querySelectorAll('.dot');
        let currentSlide = 0;
        let slideInterval;

        function goToSlide(slideIndex) {
            // Pastikan elemen ada sebelum diakses
            if (slides[currentSlide]) slides[currentSlide].classList.remove('active');
            if (dots[currentSlide]) dots[currentSlide].classList.remove('active');
            
            currentSlide = slideIndex;
            
            if (slides[currentSlide]) slides[currentSlide].classList.add('active');
            if (dots[currentSlide]) dots[currentSlide].classList.add('active');
        }

        function nextSlide() {
            let newSlide = (currentSlide + 1) % slides.length;
            goToSlide(newSlide);
        }

        function startSlideShow() {
            slideInterval = setInterval(nextSlide, 5000); // 5 detik
        }

        function stopSlideShow() {
            clearInterval(slideInterval);
        }

        if (nextBtn) {
            nextBtn.addEventListener('click', () => {
                nextSlide();
                stopSlideShow();
            });
        }

        if (prevBtn) {
            prevBtn.addEventListener('click', () => {
                let newSlide = (currentSlide - 1 + slides.length) % slides.length;
                goToSlide(newSlide);
                stopSlideShow();
            });
        }

        dots.forEach(dot => {
            dot.addEventListener('click', (e) => {
                const slideIndex = parseInt(e.target.getAttribute('data-slide'));
                goToSlide(slideIndex);
                stopSlideShow();
            });
        });

        startSlideShow();
    } // Akhir dari logika slider

    // 3. LOGIKA UNTUK HALAMAN AKUN (Form Login)
    // Cek apakah form login ada di halaman ini?
    const formLogin = document.getElementById('form-login');
    if (formLogin) {
        // Jika ya, jalankan logika login
        formLogin.addEventListener('submit', function(event) {
            event.preventDefault(); 
            
            const email = document.getElementById('login-email').value;
            const pass = document.getElementById('login-password').value;
            
            const storedEmail = localStorage.getItem('userEmail');
            const storedPass = localStorage.getItem('userPassword');
            const storedNama = localStorage.getItem('userNama');
            
            if (email === storedEmail && pass === storedPass) {
                localStorage.setItem('namaUserLoggedIn', storedNama); 
                alert(`Login berhasil! Selamat datang kembali, ${storedNama}!`);
                window.location.href = 'index.html';
            } else {
                alert('Email atau password yang Anda masukkan salah.');
            }
        });
    } // Akhir dari logika login

    // 4. LOGIKA UNTUK HALAMAN REGISTER (Form Daftar)
    // Cek apakah form register ada di halaman ini?
    const formRegister = document.getElementById('form-register');
    if (formRegister) {
        // Jika ya, jalankan logika register
        formRegister.addEventListener('submit', function(event) {
            event.preventDefault(); 
            
            const nama = document.getElementById('register-nama').value;
            const email = document.getElementById('register-email').value;
            const pass = document.getElementById('register-password').value;
            
            if (nama && email && pass) {
                localStorage.setItem('userNama', nama);
                localStorage.setItem('userEmail', email);
                localStorage.setItem('userPassword', pass);
                
                alert('Pendaftaran berhasil! Silakan login dengan akun Anda.');
                window.location.href = 'akun.html'; 
            } else {
                alert('Semua kolom wajib diisi.');
            }
        });
    } // Akhir dari logika register

    // 5. LOGIKA UNTUK HAMBURGER (Jalankan di semua halaman)
    const hamburgerToggle = document.getElementById('hamburger-toggle');
    const navLinks = document.getElementById('nav-links'); // Mengambil <ul> berdasarkan ID

    if (hamburgerToggle && navLinks) {
        hamburgerToggle.addEventListener('click', () => {
            // Animasi tombol (menjadi X)
            hamburgerToggle.classList.toggle('active');
            // Tampilkan/sembunyikan menu
            navLinks.classList.toggle('nav-active'); // Menggunakan class 'nav-active' di CSS
        });
    } // Akhir dari logika hamburger

}); // <-- INI ADALAH PENUTUP DARI 'DOMContentLoaded'