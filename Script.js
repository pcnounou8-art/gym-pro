function showDay(day){

let content = document.getElementById("content");


let programs = {

1: `
<h2>🔥 اليوم 1: صدر + ترايسبس</h2>

<img src="images/bench.gif" width="250">

<h3>🏋️ بنش برس</h3>
<p>
الطريقة: استلقِ على المقعد، انزل البار ببطء نحو الصدر ثم ادفعه للأعلى.
</p>
<p>4 جولات × 10 تكرارات</p>


<img src="images/dumbbell.gif" width="250">

<h3>🏋️ دمبل صدر مائل</h3>
<p>
الطريقة: ارفع الدمبل للأعلى مع التحكم في الحركة.
</p>
<p>4 جولات × 12 تكرار</p>

<img src="images/triceps.gif" width="250">

<h3>💪 ترايسبس كيبل</h3>
<p>مد الذراع للأسفل مع ثبات الكوع.</p>
<p>3 جولات × 12</p>
`,


2: `
<h2>🔥 اليوم 2: ظهر + بايسبس</h2>

<img src="images/pull.gif" width="250">

<h3>🏋️ سحب أمامي</h3>
<p>
اسحب البار نحو الصدر وحافظ على الظهر مستقيم.
</p>
<p>4 جولات × 10</p>


<h3>🏋️ تجديف بالبار</h3>
<p>
اسحب البار نحو البطن لتحفيز عضلات الظهر.
</p>
<p>4 جولات × 12</p>


<h3>💪 بايسبس دمبل</h3>
<p>ارفع الدمبل مع التحكم وعدم تحريك الجسم.</p>
<p>3 جولات × 12</p>
`,


3: `
<h2>🔥 اليوم 3: الأرجل</h2>

<img src="images/squat.gif" width="250">

<h3>🦵 سكوات</h3>
<p>
انزل بالورك للخلف وحافظ على استقامة الظهر.
</p>
<p>4 جولات × 10</p>


<h3>🦵 ليغ برس</h3>
<p>ادفع المنصة بالرجلين ببطء.</p>
<p>4 جولات × 12</p>


<h3>🦵 سمانة</h3>
<p>ارفع الكعب للأعلى ثم انزل ببطء.</p>
<p>4 جولات × 15</p>
`,


4: `
<h2>🔥 اليوم 4: أكتاف</h2>


<h3>🏋️ ضغط كتف</h3>
<p>
ارفع الوزن فوق الرأس مع التحكم.
</p>
<p>4 جولات × 10</p>


<h3>🏋️ رفرفة جانبية</h3>
<p>
ارفع الدمبل جانبياً حتى مستوى الكتف.
</p>
<p>4 جولات × 12</p>


<h3>🔥 كتف خلفي</h3>
<p>3 جولات × 15</p>
`,


5: `
<h2>🔥 اليوم 5: كامل الجسم</h2>


<h3>🏋️ سكوات</h3>
<p>3 جولات × 10</p>


<h3>🏋️ بنش برس</h3>
<p>3 جولات × 10</p>


<h3>🏋️ سحب ظهر</h3>
<p>3 جولات × 12</p>


<h3>💪 ذراع</h3>
<p>بايسبس + ترايسبس<br>3 جولات × 12</p>
`

};


content.innerHTML = programs[day];

}
let seconds = 60;


function startTimer(){

seconds = 60;

let timer = setInterval(function(){

document.getElementById("time").innerHTML = seconds;

seconds--;


if(seconds < 0){

clearInterval(timer);

document.getElementById("time").innerHTML = "انتهى الوقت 🔥";

}

},1000);

}



function finishWorkout(){

localStorage.setItem(
"lastWorkout",
"تم إنهاء التمرين بنجاح 💪"
);


document.getElementById("save").innerHTML =
"🔥 تم حفظ تقدمك";

}
function calculate(){

let weight =
document.getElementById("weight").value;


let height =
document.getElementById("height").value / 100;


let bmi =
(weight / (height * height)).toFixed(1);


let result =
document.getElementById("result");


if(bmi < 18.5){

result.innerHTML =
"📈 وزنك منخفض - تحتاج سعرات أكثر لزيادة العضلات";

}

else if(bmi < 25){

result.innerHTML =
"💪 وزن مناسب - ركز على بناء العضلات";

}

else{

result.innerHTML =
"🔥 تحتاج تنظيم الغذاء والتمرين";

}


result.innerHTML +=
"<br>مؤشر الجسم BMI: " + bmi;


localStorage.setItem("weight",weight);

}
function showFood(){

document.getElementById("foodPlan").innerHTML =

`

<p>
🥚 الفطور:<br>
- 4 بيضات<br>
- شوفان + حليب<br>
- موزة<br>
</p>


<p>
🍗 الغداء:<br>
- 200غ دجاج أو لحم<br>
- أرز أو بطاطا<br>
- خضار
</p>


<p>
🥤 بعد التمرين:<br>
- حليب<br>
- موز<br>
- زبدة الفول السوداني
</p>


<p>
🍽️ العشاء:<br>
- تونة أو بيض<br>
- خبز كامل<br>
- مكسرات
</p>


<p>
💪 البروتين المقترح:
1.6 - 2.2 غ لكل كيلو من وزن الجسم يومياً
</p>

`;

}
window.onload = function(){

let savedWeight = localStorage.getItem("weight");


if(savedWeight){

document.getElementById("weight").value = savedWeight;

}

}
if('serviceWorker' in navigator){

navigator.serviceWorker.register('service-worker.js');

}
function startApp(){

document.getElementById("welcome").style.display="none";

}
function saveProgress(){

let date = new Date().toLocaleDateString();


let old = localStorage.getItem("history") || "";


localStorage.setItem(
"history",
old + "<br>🔥 تمرين مكتمل: " + date
);


document.getElementById("history").innerHTML =
localStorage.getItem("history");

}


window.addEventListener("load",function(){

let h = localStorage.getItem("history");

if(h){

document.getElementById("history").innerHTML=h;

}

});
function calculateFood(){

let weight =
document.getElementById("weight").value;


if(weight==""){

document.getElementById("foodResult").innerHTML =
"أدخل الوزن أولاً";

return;

}


let protein = weight * 2;


let calories = weight * 40;


document.getElementById("foodResult").innerHTML =

`
💪 البروتين اليومي:
${protein.toFixed(0)} غرام

<br><br>

🔥 السعرات المقترحة:
${calories} سعرة

<br><br>

لزيادة الوزن:
زد الأكل تدريجياً مع التمرين.
`;

}
function goHome(){

window.scrollTo(0,0);

}


function goWorkout(){

document.getElementById("content").scrollIntoView();

}


function goFood(){

document.querySelector(".food").scrollIntoView();

}


function goProfile(){

document.querySelector(".profile").scrollIntoView();

}