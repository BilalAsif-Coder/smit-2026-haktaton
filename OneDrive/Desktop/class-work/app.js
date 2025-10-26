alert("Welcome to ATM machine \nHello User")

let pincode = 1234
let userpincode = prompt("Enter Your pin")
if (pincode == userpincode) {
    if (pincode != userpincode) {
        alert("wrong")
    }
    alert("Pin is Correct !! ")
    let paisachaye = "yes"
    let kitnechaye = prompt("You are here to withdraw money Ans given in yes or no")
    console.log(kitnechaye)
    if (paisachaye == kitnechaye) {
        let withdraw = prompt("Enter Your withdraw amount")
        console.log("withdraw amount ==>", withdraw)
        let accountbalance = 50000
        let atmlimit = 100000

        if (withdraw > atmlimit) {
            alert("Atm limit is over ")
            console.log("Atm limit is over")
        }

        if (withdraw < accountbalance) {
            alert(accountbalance - withdraw)
            console.log("Now your account balance is ==.", accountbalance - withdraw)
            console.log("Now atm balance is ==>", atmlimit - accountbalance)
        }




    }


}


else {
    alert("Something error in your infomation")
    console.log(("Something error in your infomation"))
}