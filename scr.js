//يتم الحصول على نموذج myfrom   formيتم تخزينه في المتغير
let form = document.getElementById("myForm");
//اضافة حدث  للنموذج 
form.addEventListener("submit", function (event) {
    // جلب  قيمة حقل كلمة المرور 
    let password = document.getElementById("po").value;
    let confirmPassword = document.getElementById("kl").value;

    // جلب العنصر الذي سيتم عرض الرسائل بداخله
    let message = document.getElementById("message");

    if (password !== confirmPassword) {
        //منع ارسال الفورم
        event.preventDefault();

        message.innerHTML = "كلمة المرور غير متطابقة";

    } else {

        message.innerHTML = "تم تسجيل الدخول بنجاح";

    }

}); 
