 // انشاء مصفوفة الدورات 
 //يحاول يقراء الدورات المحفوظة سابقا اذا وجد بيانات 
 let courses = JSON.parse(localStorage.getItem("courses")) || [

{
title:"دورة Java من الصفر",
desc:"تعلم لغة Java من البداية حتى الاحتراف",
lessons:25
},

{
title:"دورة HTML من الصفر",
desc:"تعلم إنشاء صفحات الويب",
lessons:12
},

{
title:"دورة CSS من الصفر",
desc:"تعلم تصميم صفحات الويب",
lessons:15
},

{
title:"دورة JavaScript من الصفر",
desc:"تعلم برمجة صفحات الويب",
lessons:20
},

{
title:"دورة Python من الصفر",
desc:"تعلم لغة Python",
lessons:18
},

{
title:"دورة Java Swing من الصفر",
desc:"تعلم إنشاء واجهات المستخدم الرسومية",
lessons:14
}

];

// يحفظ جميع الدورات داخل المتصفح 
function saveCourses(){
localStorage.setItem("courses",JSON.stringify(courses));
}

//عرض الدورات 
// هذي اهم دالة في البرنامج
function renderCourses(){
 
// الحصول على مكان للعرض 
// ابحث عن العنصر 
const container =
document.getElementById("coursesContainer");

// حذف المحتوى القديم حتى لاتتكرر الدورات عند اعادة العرض 
container.innerHTML = "";

// المرور على جميع الدورات 
courses.forEach((course,index)=>{
 
// يقوم بينشئ بطاقة لكل دورة  
container.innerHTML += `
<article>

<h3>${course.title}</h3>

<p>${course.desc}</p>

<p>عدد الدروس : ${course.lessons}</p>

<a href="#">ابدأ التعلم</a>

<br><br>

<button class="edit-btn"
onclick="editCourse(${index})">
تعديل
</button>

<button class="delete-btn"
onclick="deleteCourse(${index})">
حذف
</button>

</article>
`;

});

}
 
// اضافة دورة جديدة 
function addCourse(){
//يجلب اسم الدورة
const title =
document.getElementById("courseTitle").value;
//يجلب الوصف 
const desc =
document.getElementById("courseDesc").value;
// يجلب عدد الدروس 
const lessons =
document.getElementById("courseLessons").value;

if(title === "" || desc === "" || lessons === ""){
alert("أدخل جميع البيانات");
return;
}
// اضافة الدورة 
courses.push({
title,
desc,
lessons
});
// يحفظ ثم يعرض 
saveCourses();
renderCourses();
// تفريغ الحقول عند الاضافة بيانات الدووراة
document.getElementById("courseTitle").value="";
document.getElementById("courseDesc").value="";
document.getElementById("courseLessons").value="";
}

// حذف دورة 
function deleteCourse(index){

if(confirm("هل تريد حذف الدورة؟")){

courses.splice(index,1);

saveCourses();
renderCourses();

}

}
// تعديل دورة 
function editCourse(index){
// جلب الدورة المطلوبة 
const course = courses[index];
 //اظهار نافذة التعديل 
const title =
prompt("اسم الدورة",course.title);

const desc =
prompt("وصف الدورة",course.desc);

const lessons =
prompt("عدد الدروس",course.lessons);

if(title && desc && lessons){
// تحديث البيانات بعد التعديل 
courses[index] = {
title,
desc,
lessons
};
// حفظ ثم يقوم في العرض 
saveCourses();
renderCourses();

}

}
//تشغيل البرنامج
renderCourses();