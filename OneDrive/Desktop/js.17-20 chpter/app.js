//Q No 1 
//A no 1 

let multidimensional = [["bilal",1],["ismail",2],["taha",3]]
console.log(multidimensional)

//Q no 2 
//A No 2 

let matrixmultidimensional = [

   [1,2,3,4],
   [3,2,3,4],
   [6,7,8,9]

]
console.log(matrixmultidimensional)



//Q no 3 
//A no 3 

for (let i = 1 ;i <= 10 ; i++){
    console.log(i)
}

//Q no 4 
//A no 4 

let tablenumber = prompt("Enter Your Table Number")
let lenghtoftablenumber = prompt("Enter Your Table Number Lenght")
for (let i = 1 ; i < lenghtoftablenumber ; i++){
    console.log(tablenumber,`x`,i,`=`,tablenumber * i)
}


//Q no 5 
//A no 5 

let fruit =["apple","banana","mango","orange","strawberry"]
for (let i = 0 ;i < fruit.length ; i++){
    console.log(`Element at index ${i} is ${fruit[i]}`)
}



//Q no 6 
//A no 6 

//part (a)
for (let i = 1; i <= 15 ; i++){
    console.log(`Counting ${i}`)
   
}

//part (b)
for (let i = 15; i >= 1 ; i--){
    console.log(`Reverse Counting ${i}`)
}

//part (c)
for (let i = 1 ; i <= 20 ; i++){
    if (i % 2 == !0){
        console.log(`Even Number -->>>. ${i}`)
    }
}



//part (d)

for (let i = 1 ; i <= 20 ; i++){
    if (i % 2 == 0){
        console.log(`Odd Number -->>>. ${i}`)
    }
}

//part(e)

for (let i = 1 ; i <= 20 ; i++){
    if (i % 2 == 0){
        console.log(`Series ${i}K`)
    }
}



//Q no 7 
// no 7 
let flag = false
let bakery_itmes = ["cake", "apple pie", "cookie", "chips", "patties"];
let user_requried = prompt("Welcoem to bakery What do you wnat sir/madam")
for (let i = 0 ; i < bakery_itmes.length ; i++){
    if (user_requried == bakery_itmes[i]){
        alert("is available in bakery")
        flag = true



    }
    }
    if (flag == false){
        alert("is not available")
    }



//Q no 8 
//A no 8

let num1= [1000,3000,2,3,4]
num1.sort((a,b)=>b-a)
console.log(`The Largest Itme in array is ---> ${num1[0]}`)


//Q no 9
//A no 9 

let num2 = [10000,90000,2,7,8]
num2.sort((a,b)=> a-b)
console.log(`The Smallest Itme in array is ---> ${num2[0]}`)


//Q no 10 
//A no 10


for (let i = 1 ; i => 100;i++){
    if (i % 5 ==0){
        console.log(i)
    }
}
    




     
     






