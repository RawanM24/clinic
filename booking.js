const PHONE = "201234567890";

document.addEventListener('DOMContentLoaded', function() {
    // اختيار الوقت
    const slots = document.querySelectorAll('.time-slot');
    let selectedTime = null;
    
    slots.forEach(slot => {
        slot.addEventListener('click', function() {
            slots.forEach(s => s.classList.remove('active'));
            this.classList.add('active');
            selectedTime = this.dataset.time;
        });
    });

    // إرسال نموذج
    const form = document.getElementById('bookingForm');
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const name = document.getElementById('name').value;
            const phone = document.getElementById('phone').value;
            const age = document.getElementById('age').value;
            const gender = document.getElementById('gender').value;
            const notes = document.getElementById('notes').value;

            if (!name || !phone) {
                alert('الرجاء إدخال الاسم والهاتف');
                return;
            }

            // حفظ
            const booking = {
                id: Date.now(),
                name, phone, age, gender, notes,
                time: selectedTime || 'لم يحدد',
                date: new Date().toLocaleDateString('ar-EG'),
                status: 'pending'
            };

            const bookings = JSON.parse(localStorage.getItem('clinic_bookings') || '[]');
            bookings.push(booking);
            localStorage.setItem('clinic_bookings', JSON.stringify(bookings));

            // إرسال واتساب
            const msg = `*حجز جديد*%0A%0A👤 الاسم: ${name}%0A📱 الهاتف: ${phone}%0A⏰ الوقت: ${booking.time}%0A📅 التاريخ: ${booking.date}`;
            
            if (confirm('✅ تم الحجز! هل تريد إرسال للطبيب؟')) {
                window.open(`https://wa.me/${PHONE}?text=${msg}`, '_blank');
            }

            setTimeout(() => window.location.href = 'bookings.html', 1500);
        });
    }
});