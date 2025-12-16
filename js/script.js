// Data Kriteria Kelayakan
const kriteriaData = [
    {
        id: 1,
        nama: "Indeks Prestasi Kumulatif (IPK)",
        deskripsi: "IPK minimal 3.00 dari skala 4.00",
        nilai: 3.45,
        batas: "3.00",
        terpenuhi: true,
        bobot: 30
    },
    {
        id: 2,
        nama: "Status Keuangan",
        deskripsi: "Tidak ada tunggakan biaya kuliah",
        nilai: "Lunas",
        batas: "Lunas",
        terpenuhi: true,
        bobot: 25
    },
    {
        id: 3,
        nama: "Aktivitas Kemahasiswaan",
        deskripsi: "Aktif dalam organisasi/kegiatan kampus",
        nilai: "Aktif di 2 organisasi",
        batas: "Minimal 1 organisasi",
        terpenuhi: true,
        bobot: 15
    },
    {
        id: 4,
        nama: "Semester Saat Ini",
        deskripsi: "Semester 2 sampai 6",
        nilai: "Semester 4",
        batas: "Semester 2-6",
        terpenuhi: true,
        bobot: 10
    },
    {
        id: 5,
        nama: "Penghasilan Orang Tua",
        deskripsi: "Penghasilan di bawah 5 juta per bulan",
        nilai: "Rp 3.500.000",
        batas: "< Rp 5.000.000",
        terpenuhi: true,
        bobot: 20
    }
];

// Fungsi Render Kriteria
function renderKriteria() {
    const container = document.getElementById('kriteriaList');
    let html = '';
    
    kriteriaData.forEach(kriteria => {
        html += `
            <div class="kriteria-item">
                <div class="kriteria-status ${kriteria.terpenuhi ? 'terpenuhi' : 'tidak-terpenuhi'}">
                    <i class="fa ${kriteria.terpenuhi ? 'fa-check' : 'fa-times'}"></i>
                </div>
                <div class="kriteria-info">
                    <div class="kriteria-title">${kriteria.nama}</div>
                    <div class="kriteria-desc">${kriteria.deskripsi}</div>
                </div>
                <div class="kriteria-nilai">
                    <span class="nilai-anda">${typeof kriteria.nilai === 'number' ? kriteria.nilai.toFixed(2) : kriteria.nilai}</span>
                    <span class="batas-minimal">/ ${kriteria.batas}</span>
                </div>
            </div>
        `;
    });
    
    container.innerHTML = html;
}

// Event Listeners
document.addEventListener('DOMContentLoaded', function() {
    // Render initial data
    renderKriteria();
    
    // Button Cek Ulang
    document.getElementById('btnCekUlang').addEventListener('click', function() {
        const originalText = this.innerHTML;
        this.innerHTML = '<i class="fa fa-spinner fa-spin"></i> Memproses...';
        this.disabled = true;
        
        // Simulate API call
        setTimeout(() => {
            this.innerHTML = '<i class="fa fa-check"></i> Pengecekan Selesai';
            
            // Reset button after 2 seconds
            setTimeout(() => {
                this.innerHTML = originalText;
                this.disabled = false;
                showNotification('Pengecekan ulang selesai! Status kelayakan tetap LAYAK.', 'success');
            }, 2000);
        }, 1500);
    });
    
    // Button Detail
    document.getElementById('btnDetail').addEventListener('click', function() {
        showNotification('Detail penilaian akan ditampilkan di sini. Fitur ini sedang dalam pengembangan.', 'info');
    });
    
    // Button Ajukan
    document.getElementById('btnAjukan').addEventListener('click', function() {
        if (confirm('Anda akan diajukan untuk beasiswa. Pastikan semua data sudah benar. Lanjutkan?')) {
            const originalText = this.innerHTML;
            this.innerHTML = '<i class="fa fa-spinner fa-spin"></i> Mengajukan...';
            this.disabled = true;
            
            // Simulate submission
            setTimeout(() => {
                showNotification('Pendaftaran beasiswa berhasil diajukan! Silakan tunggu konfirmasi melalui email.', 'success');
                this.innerHTML = originalText;
                this.disabled = false;
            }, 2000);
        }
    });
    
    // Add hover effect to menu tiles
    const tiles = document.querySelectorAll('.tile-stats');
    tiles.forEach(tile => {
        tile.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-8px)';
        });
        
        tile.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
    
    // Menu toggle functionality
    const menuToggle = document.getElementById('menu_toggle');
    if (menuToggle) {
        menuToggle.addEventListener('click', function() {
            document.querySelector('.nav_menu').classList.toggle('active');
        });
    }
});

// Notification function
function showNotification(message, type = 'info') {
    const alertClass = type === 'success' ? 'alert-success' : 
                      type === 'warning' ? 'alert-warning' : 
                      type === 'error' ? 'alert-danger' : 'alert-info';
    
    const notification = document.createElement('div');
    notification.className = `alert ${alertClass} alert-dismissible fade show fixed-top mt-5 mx-3`;
    notification.style.cssText = 'position: fixed; top: 70px; right: 20px; z-index: 9999;';
    notification.innerHTML = `
        ${message}
        <button type="button" class="close" data-dismiss="alert" aria-label="Close">
            <span aria-hidden="true">&times;</span>
        </button>
    `;
    
    document.body.appendChild(notification);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        notification.remove();
    }, 5000);
}

// Calculate eligibility score
function calculateEligibilityScore() {
    let totalScore = 0;
    let maxScore = 0;
    
    kriteriaData.forEach(kriteria => {
        maxScore += kriteria.bobot;
        if (kriteria.terpenuhi) {
            totalScore += kriteria.bobot;
        }
    });
    
    return Math.round((totalScore / maxScore) * 100);
}

// Update progress bar animation
function updateProgressBar(percentage) {
    const progressBar = document.getElementById('progressBar');
    const percentageText = document.querySelector('.persentase-text');
    
    progressBar.style.width = `${percentage}%`;
    progressBar.setAttribute('aria-valuenow', percentage);
    percentageText.textContent = `${percentage}%`;
}