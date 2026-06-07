 document.getElementById('regForm').addEventListener('submit', function(event) {
    //عند الضغط على suيقوم المتصفح عادة بارسال الفروم وتحديث الصفحة 
            event.preventDefault();

            
            // جلب البيانات من المدخلات
            // اذهب الى مربع الادخال الذي فيبه asdd  وقرا القيمه الموجوده فيه 
            const username = document.getElementById('asdd').value;
            const university = document.getElementById('ut').value;
            const city = document.getElementById('add').value;
            const numberId = document.getElementById('mn').value;
            const phone = document.getElementById('nam').value;

            // تجهيز كائن الطالب المؤقت (سيتم استخدامه عند اختيار الكورس)
            const currentStudent = {
                username: username,
                university: university,
                city: city,
                numberId: numberId,
                phone: phone,
                date: new Date().toLocaleDateString('ar-EG')
            };

            // حفظ بيانات الطالب في LocalStorage بشكل مؤقت
            localStorage.setItem('currentStudent', JSON.stringify(currentStudent));

            // الانتقال إلى صفحة الكورسات
            window.location.href = "lab6.html";
        });