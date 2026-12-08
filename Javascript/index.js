// VARIABLES
const stallName = "Ama Akos Kitchen"
const price = 25
let qty = 3

console.log(stallName,price,qty)

// operators
const subTotal = price * qty
console.log(subTotal)
const message = (`${qty} plates of food ghs${subTotal}`)
console.log(message)
// functions
function addTwoNumbers () {

    let num1 = 5
    let num2 = 10

    let total = num1 + num2
    console.log(` the sum of ${num1} and ${num2} is ${total}`)

}
// calling the function
addTwoNumbers()

function addTwoNumbers (a,b,f) {

    

    let sum = a + b + f
    console.log(sum)

}
// calling the function
addTwoNumbers(10,57,60)
 
// function in another function

// subtracting two numbers
function subtractingTwoNumber (a,b) {
    let x = 100
    let y = 50
     let answer = x - y
     console.log(` the answer: ${answer}`)

}
subtractingTwoNumber()

//conditions and loops 
