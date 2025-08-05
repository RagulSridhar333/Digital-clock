function clock(){


const curdate = new Date();
let hrs = curdate.getHours();
let min = curdate.getMinutes();
let sec = curdate.getSeconds();
let date = curdate.getDate(); 
let month = curdate.getMonth(); 
let year = curdate.getFullYear(); 

const time = document.getElementById("time");

const am = document.getElementById("am");
const pm = document.getElementById("pm");

if(hrs < 12){
   am.style.color="white";
}
else{
  pm.style.color="white";  
}
const val = hrs%12;

if(val < 10){
    hrs = "0"+  val;
}
if(min< 10){
    min = "0"+ min;
}
if(sec < 10){
    sec = "0"+ sec;
}
time.innerText = `${hrs%12} : ${min} : ${sec} `;

const dates = document.getElementById("date");
dates.innerText = `${date} / ${month+1} / ${year} `;



const monthAbbreviations = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", 
                            "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];
const currentMonth = monthAbbreviations[month];


const monthDivs = document.querySelectorAll('.bottom .month');


monthDivs.forEach(div => {
  if (div.textContent === currentMonth) {
    div.classList.add('highlight');
  }
});

const daysabbr = ["SUN" , "MON" , "TUE" ,"WED" , "THU" , "FRI" ,"SAT"];

const currentdate = daysabbr[curdate.getDay()];


const daysdiv =  document.querySelectorAll('.top  .days');
 daysdiv.forEach(div => {
     if (div.textContent === currentdate) {
        div.classList.add('highlight');
  }
 }); 


}
setInterval(clock,1000);

