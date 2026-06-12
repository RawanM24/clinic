// البحث عن الأمراض
const diseases = [
    { name: 'ورم المخ', nameEn: 'Brain Tumor', category: 'brain', symptoms: 'صداع - غثيان - مشاكل الرؤية', causes: 'عوامل وراثية', treatment: 'جراحة', severity: 'critical' },
    { name: 'الصرع', nameEn: 'Epilepsy', category: 'brain', symptoms: 'نوبات - فقدان وعي', causes: 'إصابات المخ', treatment: 'أدوية', severity: 'high' },
    { name: 'سكتة دماغية', nameEn: 'Stroke', category: 'vessels', symptoms: 'شلل مفاجئ', causes: 'جلطة', treatment: 'مذيبات', severity: 'critical' },
    { name: 'ألم العصب', nameEn: 'Trigeminal Neuralgia', category: 'nerves', symptoms: 'ألم حاد بالوجه', causes: 'ضغط على العصب', treatment: 'أدوية', severity: 'medium' },
    { name: 'النفق الرسغي', nameEn: 'Carpal Tunnel', category: 'nerves', symptoms: 'تنميل باليد', causes: 'الاستخدام المتكرر', treatment: 'راحة', severity: 'low' },
    { name: 'ديسك الرقبة', nameEn: 'Cervical Disc', category: 'spine', symptoms: 'ألم الرقبة', causes: 'التقدم بالعمر', treatment: 'علاج طبيعي', severity: 'medium' },
    { name: 'ديسك الظهر', nameEn: 'Lumbar Disc', category: 'spine', symptoms: 'ألم الظهر', causes: 'رفع أثقال', treatment: 'جراحة', severity: 'medium' },
    { name: 'تمدد الأوعية', nameEn: 'Aneurysm', category: 'vessels', symptoms: 'صداع مفاجئ', causes: 'ضغط دموي', treatment: 'قسطرة', severity: 'critical' }
];

function displayDiseases(q = '', cat = 'all') {
    const r = document.getElementById('diseasesResults');
    const no = document.getElementById('noResults');
    if (!r) return;
    let d = diseases;
    if (cat !== 'all') d = d.filter(x => x.category === cat);
    if (q) d = d.filter(x => x.name.toLowerCase().includes(q.toLowerCase()) || x.nameEn.toLowerCase().includes(q.toLowerCase()));
    if (d.length === 0) { r.innerHTML = ''; if (no) no.style.display = 'block'; return; }
    if (no) no.style.display = 'none';
    r.innerHTML = '';
    d.forEach(x => {
        const c = document.createElement('div');
        c.className = `disease-card severity-${x.severity}`;
        c.innerHTML = `<div class="disease-header"><div class="disease-name"><h3>${x.name}</h3><span class="disease-name-en">${x.nameEn}</span></div><div class="disease-severity">${x.severity === 'critical' ? 'حرج' : x.severity === 'high' ? 'مرتفع' : x.severity === 'medium' ? 'متوسط' : 'منخفض'}</div></div>
            <div class="disease-details"><div class="detail-item"><i class="fas fa-thermometer-half"></i><span class="detail-label">الأعراض:</span><span class="detail-text">${x.symptoms}</span></div>
            <div class="detail-item"><i class="fas fa-question-circle"></i><span class="detail-label">الأسباب:</span><span class="detail-text">${x.causes}</span></div>
            <div class="detail-item"><i class="fas fa-user-md"></i><span class="detail-label">العلاج:</span><span class="detail-text">${x.treatment}</span></div></div>`;
        r.appendChild(c);
    });
}

document.addEventListener('DOMContentLoaded', function() { displayDiseases(); const s = document.getElementById('diseaseSearchInput'); if (s) s.addEventListener('input', () => displayDiseases(s.value)); document.querySelectorAll('.category-btn').forEach(b => b.addEventListener('click', function() { document.querySelectorAll('.category-btn').forEach(x => x.classList.remove('active')); this.classList.add('active'); displayDiseases(s?.value || '', this.dataset.category); })); });