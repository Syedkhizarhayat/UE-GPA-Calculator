// ==============================
// UE GPA Calculator Pro
// Part 1
// ==============================

const tableBody = document.getElementById("tableBody");

// Add New Subject
function addRow() {

tableBody.innerHTML += `

<tr>

<td>
<input type="text" placeholder="Course Name">
</td>

<td>
<input
type="number"
class="ch"
value="3"
min="1"
max="6"
oninput="calculateGPA()">
</td>

<td>
<input
type="number"
class="mid"
value="0"
min="0"
max="20"
oninput="calculateRow(this)">
</td>

<td>
<input
type="number"
class="sessional"
value="0"
min="0"
max="20"
oninput="calculateRow(this)">
</td>

<td>
<input
type="number"
class="practical"
value="0"
min="0"
max="20"
oninput="calculateRow(this)">
</td>

<td>
<input
type="number"
class="final"
value="0"
min="0"
max="40"
oninput="calculateRow(this)">
</td>

<td class="total">0</td>

<td class="grade">-</td>

<td class="gp">0.00</td>

<td class="qp">0.00</td>

<td>

<button onclick="deleteRow(this)">

Delete

</button>

</td>

</tr>

`;

saveData();

}

// Delete Subject

function deleteRow(button){

button.parentElement.parentElement.remove();

calculateGPA();

saveData();

}

// Calculate Row

function calculateRow(input){

let row=input.parentElement.parentElement;

let mid=Number(row.querySelector(".mid").value);

let ses=Number(row.querySelector(".sessional").value);

let prac=Number(row.querySelector(".practical").value);

let fin=Number(row.querySelector(".final").value);

let total=mid+ses+prac+fin;

row.querySelector(".total").innerHTML=total;

// Grade

let grade="";

let gp=0;

if(total>=90){

grade="A+";
gp=4.00;

}

else if(total>=85){

grade="A";
gp=3.75;

}

else if(total>=80){

grade="A-";
gp=3.50;

}

else if(total>=75){

grade="B+";
gp=3.25;

}

else if(total>=70){

grade="B";
gp=3.00;

}

else if(total>=65){

grade="B-";
gp=2.75;

}

else if(total>=60){

grade="C+";
gp=2.50;

}

else if(total>=55){

grade="C";
gp=2.00;

}

else if(total>=50){

grade="D";
gp=1.00;

}

else{

grade="F";
gp=0.00;

}

row.querySelector(".grade").innerHTML=grade;

row.querySelector(".gp").innerHTML=gp.toFixed(2);

let ch=Number(row.querySelector(".ch").value);

row.querySelector(".qp").innerHTML=(gp*ch).toFixed(2);

calculateGPA();

saveData();

}

// ==============================
// UE GPA Calculator Pro
// Part 2
// ==============================

// Calculate GPA

function calculateGPA(){

let rows=document.querySelectorAll("#tableBody tr");

let totalCH=0;

let totalQP=0;

rows.forEach(row=>{

let ch=Number(row.querySelector(".ch").value);

let qp=Number(row.querySelector(".qp").innerHTML);

totalCH+=ch;

totalQP+=qp;

});

let gpa=0;

if(totalCH>0){

gpa=totalQP/totalCH;

}

document.getElementById("credits").innerHTML=
"Total Credit Hours : "+totalCH;

document.getElementById("quality").innerHTML=
"Total Quality Points : "+totalQP.toFixed(2);

document.getElementById("result").innerHTML=
"Semester GPA : "+gpa.toFixed(2);

}

// Reset Table

function resetTable(){

tableBody.innerHTML="";

document.getElementById("credits").innerHTML=
"Total Credit Hours : 0";

document.getElementById("quality").innerHTML=
"Total Quality Points : 0.00";

document.getElementById("result").innerHTML=
"Semester GPA : 0.00";

localStorage.removeItem("gpaTable");

}

// Save Data

function saveData(){

localStorage.setItem(
"gpaTable",
tableBody.innerHTML
);

}

// Load Data Automatically

window.onload=function(){

let data=localStorage.getItem("gpaTable");

if(data){

tableBody.innerHTML=data;

calculateGPA();

}
// ==============================
// UE GPA Calculator Pro
// Part 3
// ==============================

// Export Result as CSV
function exportCSV(){

let csv = "Course,CH,Total,Grade,GP,QP\n";

document.querySelectorAll("#tableBody tr").forEach(row=>{

let course = row.querySelector("input[type='text']").value;

let ch = row.querySelector(".ch").value;

let total = row.querySelector(".total").innerHTML;

let grade = row.querySelector(".grade").innerHTML;

let gp = row.querySelector(".gp").innerHTML;

let qp = row.querySelector(".qp").innerHTML;

csv += `${course},${ch},${total},${grade},${gp},${qp}\n`;

});

let blob = new Blob([csv], {type:"text/csv"});

let link = document.createElement("a");

link.href = URL.createObjectURL(blob);

link.download = "UE_GPA_Result.csv";

link.click();

}

// Calculate CGPA
function calculateCGPA(){

let previousCGPA = Number(document.getElementById("previousCGPA").value);

let previousCH = Number(document.getElementById("previousCH").value);

let semesterGPA = parseFloat(
document.getElementById("result")
.innerHTML.replace("Semester GPA : ","")
);

let currentCH = 0;

document.querySelectorAll(".ch").forEach(input=>{

currentCH += Number(input.value);

});

if((previousCH + currentCH) === 0){

document.getElementById("cgpaResult").innerHTML =
"CGPA = 0.00";

return;

}

let cgpa =
((previousCGPA * previousCH) +
(semesterGPA * currentCH))
/
(previousCH + currentCH);

document.getElementById("cgpaResult").innerHTML =
"CGPA = " + cgpa.toFixed(2);

}

// First Row Automatically
addRow();
}
