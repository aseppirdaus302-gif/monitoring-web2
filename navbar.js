// Navbar Toggle Functionality
document.addEventListener('DOMContentLoaded', function() {
    const sidebar = document.querySelector('.sidebar');
    const mainContent = document.querySelector('.main-content');
    const menuToggle = document.querySelector('.menu-toggle');
    const closeSidebar = document.querySelector('.close-sidebar');
    const mobileNavItems = document.querySelectorAll('.mobile-nav-item');

    // Fungsi untuk membuka sidebar
    function openSidebar() {
        sidebar.classList.remove('closed');
        if (window.innerWidth <= 768) {
            sidebar.classList.add('open');
        }
        mainContent.classList.remove('expanded');
    }

    // Fungsi untuk menutup sidebar
    function closeSidebarFunc() {
        sidebar.classList.add('closed');
        if (window.innerWidth <= 768) {
            sidebar.classList.remove('open');
        }
        mainContent.classList.add('expanded');
    }

    // Toggle sidebar
    if (menuToggle) {
        menuToggle.addEventListener('click', function() {
            if (sidebar.classList.contains('closed')) {
                openSidebar();
            } else {
                closeSidebarFunc();
            }
        });
    }

    // Tombol close
    if (closeSidebar) {
        closeSidebar.addEventListener('click', function() {
            closeSidebarFunc();
        });
    }

    // Klik di luar sidebar untuk menutup (hanya mobile)
    document.addEventListener('click', function(event) {
        if (window.innerWidth <= 768) {
            if (!sidebar.contains(event.target) && !menuToggle.contains(event.target)) {
                closeSidebarFunc();
            }
        }
    });

    // Set active class pada mobile nav
    

    // Saat resize, pastikan state sesuai
    window.addEventListener('resize', function() {
        if (window.innerWidth > 768) {
            // Di desktop, jika sidebar tertutup, biarkan tertutup
            // tidak otomatis terbuka
        } else {
            // Di mobile, jika sidebar terbuka karena kelas open, pertahankan
            // tapi pastikan closed class tidak bentrok
            if (sidebar.classList.contains('open')) {
                sidebar.classList.remove('closed');
            } else {
                sidebar.classList.add('closed');
                mainContent.classList.add('expanded');
            }
        }
    });
});