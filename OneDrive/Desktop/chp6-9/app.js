//--------------------chp6-9------------------------------//

//Q no 1
//A no 1 

document.writeln("<h1>Ans 1 </h1>")
document.writeln("<h2> Result: </h2>")

let a = 15 
document.writeln("The value of a is :",a)

document.writeln("<br><br>............................................................")
document.writeln("<br><br>The value of ++a is ",++a)
document.writeln("<br>Now the value is",a)


document.writeln("<br><br>The value of a++ is ",a++)
document.writeln("<br>Now the value is",a)



document.writeln("<br><br>The value of --a is ",--a)
document.writeln("<br>Now the value is",a)


document.writeln("<br><br>The value of a-- is ",a--)
document.writeln("<br>Now the value is",a)


//Q no 2
//A no 2

document.writeln("<h1>Ans 2 </h1>")

var b = 2, c = 1 ;
document.writeln("b is  " , b)
document.writeln("<br>c is  ", c)
document.writeln("<br> The value of --b is  ",--b)
document.writeln("<br> The value of --b - --c is ",--b - --c)
document.writeln("<br> The value of --b - --c + ++c is ",--b - --c + ++c)
document.writeln("<br>  The value of --b - --c + ++b + b-- is ",--b - --c + ++b + b--)
document.writeln("<br>Result is  ",--b - --c + ++b + b--)


//Q no 3
//A no 3

document.writeln("<h1>Ans 3 </h1>")
let userName = prompt("Enter Your Name") 

alert("Hello " + userName + ` ! `)
document.writeln(" <h2> Welcome to our website  " + userName + `</h2>`)




//Q no 4 
//A no 4 

document.writeln("<h1>Ans 4 </h1>")
let table = prompt("Enter Your Number<br><br>",5)
document.writeln(table,  " x ",1 , ` = `,table*1,`<br>` )
document.writeln(table,  " x ",2, ` = `,table*2,`<br>` )
document.writeln(table,  " x ",3, ` = `,table*3,`<br>` )
document.writeln(table,  " x ",4, ` = `,table*4,`<br>` )
document.writeln(table,  " x ",5, ` = `,table*5,`<br>` )
document.writeln(table,  " x ",6, ` = `,table*6,`<br>` )
document.writeln(table,  " x ",7, ` = `,table*7,`<br>` )
document.writeln(table,  " x ",8, ` = `,table*8,`<br>` )
document.writeln(table,  " x ",9, ` = `,table*9,`<br>` )
document.writeln(table,  " x ",10, ` = `,table*10,`<br>` )


//Q no 5 
//A no 5 


document.writeln("<h1>Ans 5 </h1>")
let subject1 = prompt("Enter Your First Subject Name")
let totalmarks = 100
let obtainmarks1 = prompt("Enter Your First Subject Number")
let per1 = (obtainmarks1/totalmarks)*100
obtainmarks1 = Number.parseInt(obtainmarks1)
 

let subject2 = prompt("Enter Your Second Subject Name")
let obtainmarks2 = prompt("Enter Your Second Subject Number ")
let per2 = (obtainmarks2/totalmarks)*100
obtainmarks2 = Number.parseInt(obtainmarks2)


let subject3 = prompt("Enter Your Third Subject Name")
let obtainmarks3 = prompt("Enter Your Third Subject Number")
let per3 = (obtainmarks3/totalmarks)*100
obtainmarks3 = Number.parseInt(obtainmarks3)

let  totalmark = totalmarks + totalmarks + totalmarks 
let totalobtainedmark = obtainmarks1 + obtainmarks2 + obtainmarks3 
let Persentage = (per1+per2+per3)/3


document.writeln(
    `<table border=1>
     <tr><td> Subjects</td>
     <td>Total Marks</td>
     <td> Obtained Marks </td>
     <td>Percantage</td></tr>

     <tr><td>`,subject1,`</td>
     <td>`,totalmarks,`</td>
     <td>`,obtainmarks1,`</td>
     <td>`,per1,`%</td> </tr>
     
      <tr><td>`,subject2,`</td>
     <td>`,totalmarks,`</td>
     <td>`,obtainmarks2,`</td>
     <td>`,per2,`%</td> </tr>
       <tr><td>`,subject3,`</td>
     <td>`,totalmarks,`</td>
     <td>`,obtainmarks3,`</td>
     <td>`,per3,`%</td> </tr>

     <tr><td> Total </td>
      <td>`,totalmark,`</td>
      <td>`,totalobtainedmark,`</td>
      <td>`,Persentage,`%</td> </tr>`)







































































































