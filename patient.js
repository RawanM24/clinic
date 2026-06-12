// تسجيل مريض
const STORAGE_KEY = 'clinic_patients';

const Storage = {
    getPatients() { return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]'); },
    savePatient(p) {
        const ps = this.getPatients();
        p.id = Date.now();
        p.createdAt = new Date().toISOString();
        ps.push(p);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(ps));
    },
    deletePatient(id) { localStorage.setItem(STORAGE_KEY, JSON.stringify(this.getPatients().filter(x => x.id !== id))); }
};

function displayPatients(q = '') {
    const t = document.getElementById('patientsTable');
    if (!t) return;
    let ps = Storage.getPatients();
    if (q) ps = ps.filter(x => x.name.toLowerCase().includes(q.toLowerCase()) || x.phone.includes(q));
    ps.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    if (ps.length === 0) { t.innerHTML = '<div class="no-data">لا يوجد مرضى</div>'; return; }
    t.innerHTML = '<table class="table"><thead><tr><th>#</th><th>الاسم</th><th>الهاتف</th><th>العمر</th><th>التاريخ</th><th>إجراءات</th></tr></thead><tbody>' +
        ps.map((p, i) => `<tr><td>${i+1}</td><td><i class="fas fa-user"></i> ${p.name}</td><td><i class="fas fa-phone"></i> ${p.phone}</td><td>${p.age || '-'}</td><td>${new Date(p.createdAt).toLocaleDateString('ar-SA')}</td><td><button class="btn-small whatsapp" onclick="sendWa('${p.phone}')"><i class="fab fa-whatsapp"></i></button><button class="btn-small delete" onclick="deleteP(${p.id})"><i class="fas fa-trash"></i></button></td></tr>`).join('') + '</tbody></table>';
}

function submitPatient(e) {
    e.preventDefault();
    const p = { name: document.getElementById('patientName').value, phone: document.getElementById('patientPhone').value, age: document.getElementById('patientAge').value, gender: document.getElementById('patientGender').value, address: document.getElementById('patientAddress').value, notes: document.getElementById('patientNotes').value };
    if (!p.name || !p.phone) { alert('الرجاء إدخال الاسم ورقم الهاتف'); return; }
    Storage.savePatient(p);
    alert('✅ تم حفظ المريض بنجاح!');
    document.getElementById('patientForm').reset();
    displayPatients();
}

window.deleteP = id => { if (confirm('حذف المريض؟')) { Storage.deletePatient(id); displayPatients(); } };
window.sendWa = p => window.open(`https://wa.me/${p}`, '_blank');

document.addEventListener('DOMContentLoaded', function() { displayPatients(); const form = document.getElementById('patientForm'); if (form) form.addEventListener('submit', submitPatient); const s = document.getElementById('patientSearchInput'); if (s) s.addEventListener('input', () => displayPatients(s.value)); });