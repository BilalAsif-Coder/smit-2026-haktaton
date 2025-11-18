let userValue = prompt("Stone Paper scissor")
let gameValue = ["stone","paper","scissor"]
let computerValue=gameValue[ Math.floor(Math.random() * 3 )]
let userScores = 0
let computerScores = 0
console.log(computerValue)


if (userValue.toLowerCase == computerValue.toLowerCase) {
    console.log("draw")

}else if (userValue == "paper" && computerValue == "stone"){
    console.log("User win")
    console.log("UserScores",userScores + 1)
    console.log("ComputerScores", computerScores)

}
else if (userValue == "stone" && computerValue == "paper"){
     console.log("Computer win")
     console.log("UserScores",userScores )
     console.log("ComputerScores", computerScores + 1)
}
else if (userValue == "scissor" && computerValue == "paper"){
    console.log("User win")
     console.log("UserScores",userScores + 1 )
     console.log("ComputerScores", computerScores )
    
}
else if (userValue ==  "paper" && computerValue ==  "scissor"){
    console.log("Computer win")
    console.log("UserScores",userScores  )
     console.log("ComputerScores", computerScores + 1)
}
else if (userValue == "scissor" && computerValue == "stone"){
    console.log("computer win")
    console.log("UserScores",userScores  )
     console.log("ComputerScores", computerScores + 1 )
}
else if (userValue == "stone" && computerValue == "scissor"){
    console.log("computer win")
    console.log("UserScores",userScores  )
     console.log("ComputerScores", computerScores +1 )
}






















