// bookings.js
const STORAGE_KEY = 'clinic_bookings';

const Storage = {
    getAll() { return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]'); },
    update(id, status) {
        const all = this.getAll();
        const idx = all.findIndex(b => b.id === id);
        if (idx !== -1) {
            all[idx].status = status;
            localStorage.setItem(STORAGE_KEY, JSON.stringify(all));
        }
    },
    delete(id) {
        const all = this.getAll().filter(b => b.id !== id);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(all));
    }
};

function formatTime(time) {
    const [h, m] = time.split(':');
    const hour = parseInt(h);
    return `${hour > 12 ? hour - 12 : hour}:${m} ${hour >= 12 ? 'م' : 'ص'}`;
}

function displayBookings(search = '') {
    const list = document.getElementById('bookingsList');
    const empty = document.getElementById('emptyState');
    if (!list) return;

    let bookings = Storage.getAll();
    
    if (search) {
        bookings = bookings.filter(b => 
            b.name.toLowerCase().includes(search.toLowerCase()) || 
            b.phone.includes(search)
        );
    }

    // ترتيب بالأحدث
    bookings.sort((a, b) => b.id - a.id);

    // إحصائيات
    const total = Storage.getAll().length;
    const pending = Storage.getAll().filter(b => b.status === 'pending').length;
    const confirmed = Storage.getAll().filter(b => b.status === 'confirmed').length;

    if (document.getElementById('totalCount')) document.getElementById('totalCount').textContent = total;
    if (document.getElementById('pendingCount')) document.getElementById('pendingCount').textContent = pending;
    if (document.getElementById('confirmedCount')) document.getElementById('confirmedCount').textContent = confirmed;

    if (bookings.length === 0) {
        list.innerHTML = '';
        if (empty) empty.style.display = 'block';
        return;
    }

    if (empty) empty.style.display = 'none';

    list.innerHTML = bookings.map(b => `
        <div class="booking-card">
            <div class="header">
                <span class="id">#${b.id}</span>
                <span class="status ${b.status}">${b.status === 'pending' ? 'قيد الانتظار' : b.status === 'confirmed' ? 'مؤكد' : 'مكتمل'}</span>
            </div>
            <div class="body">
                <div class="info-row"><i class="fas fa-user"></i> ${b.name}</div>
                <div class="info-row"><i class="fas fa-phone"></i> ${b.phone}</div>
                <div class="info-row"><i class="fas fa-clock"></i> ${formatTime(b.time)} - ${b.date}</div>
                ${b.notes ? `<div class="info-row"><i class="fas fa-sticky-note"></i> ${b.notes}</div>` : ''}
            </div>
            <div class="actions">
                <button class="confirm" onclick="updateStatus(${b.id}, 'confirmed')"><i class="fas fa-check"></i> تأكيد</button>
                <button class="wa" onclick="window.open('https://wa.me/${b.phone}', '_blank')"><i class="fab fa-whatsapp"></i> واتس</button>
                <button class="delete" onclick="deleteBooking(${b.id})"><i class="fas fa-trash"></i> حذف</button>
            </div>
        </div>
    `).join('');
}

window.updateStatus = function(id, status) {
    Storage.update(id, status);
    displayBookings();
    alert('✅ تم التحديث');
};

window.deleteBooking = function(id) {
    if (confirm('هل أنت متأكد من حذف هذا الحجز؟')) {
        Storage.delete(id);
        displayBookings();
    }
};

document.addEventListener('DOMContentLoaded', function() {
    displayBookings();
    
    const search = document.getElementById('searchInput');
    if (search) {
        search.addEventListener('input', function() {
            displayBookings(this.value);
        });
    }
});