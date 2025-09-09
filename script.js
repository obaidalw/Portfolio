// ==================== 1. ACTIVE LINK ON SCROLL ====================
// هذه الوظيفة تقوم بتحديد القسم الذي يظهر على الشاشة حاليًا
// وتضيف كلاس 'active-link' إلى رابط التنقل الموافق له.

const sections = document.querySelectorAll('section[id]');

function scrollActive() {
    // الحصول على موضع التمرير العمودي الحالي
    const scrollY = window.pageYOffset;

    sections.forEach(current => {
        const sectionHeight = current.offsetHeight;
        const sectionTop = current.offsetTop - 58; // 58px هو ارتفاع شريط التنقل تقريبًا
        let sectionId = current.getAttribute('id');

        // البحث عن رابط التنقل الذي يوجه إلى هذا القسم
        const link = document.querySelector('.nav__menu a[href*=' + sectionId + ']');
        
        if (link) {
            // التحقق إذا كان موضع التمرير ضمن حدود القسم الحالي
            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                // إزالة الكلاس النشط من جميع الروابط أولاً
                document.querySelectorAll('.nav__menu a').forEach(l => l.classList.remove('active-link'));
                // إضافة الكلاس النشط إلى الرابط الحالي
                link.classList.add('active-link');
            }
        }
    });
}
// ربط الوظيفة بحدث التمرير في الصفحة
window.addEventListener('scroll', scrollActive);


// ==================== 2. REVEAL ELEMENTS ON SCROLL ====================
// هذه الوظيفة تستخدم IntersectionObserver لإظهار العناصر تدريجيًا
// عند وصول المستخدم إليها أثناء التمرير، مما يعطي تأثيرًا حيويًا.

const reveals = document.querySelectorAll('.reveal');

// إعداد المراقب (Observer)
const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        // isIntersecting تعني أن العنصر أصبح مرئيًا في الشاشة
        if (entry.isIntersecting) {
            // إضافة كلاس 'visible' الذي يقوم بتشغيل الحركة في CSS
            entry.target.classList.add('visible');
            // إيقاف مراقبة العنصر بعد ظهوره لتوفير الأداء
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.1 // تشغيل التأثير عندما يظهر 10% من العنصر
});

// تطبيق المراقب على كل عنصر يحمل كلاس 'reveal'
reveals.forEach(el => {
    observer.observe(el);
});