// VARIABLES
//const stallName = "Ama Akos Kitchen"
//const price = 25
//let qty = 3

//console.log(stallName,price,qty)

// operators
//const subTotal = price * qty
//console.log(subTotal)
//const message = (`${qty} plates of food ghs${subTotal}`)
//console.log(message)
// functions
//function addTwoNumbers () {

  //  let num1 = 5
  //  let num2 = 10

  //  let total = num1 + num2
   // console.log(` the sum of ${num1} and ${num2} is ${total}`)

//}
// calling the function
//addTwoNumbers()

//function addTwoNumbers (a,b,f) {

    

   // let sum = a + b + f
    //console.log(sum)

//}
// calling the function
//addTwoNumbers(10,57,60)
 
// function in another function

// subtracting two numbers
//function subtractingTwoNumber (a,b) {
  //  let x = 100
   // let y = 50
   //  let answer = x - y
   //  console.log(` the answer: ${answer}`)

//}
//subtractingTwoNumber()

//conditions and loops 

//let delivery = 10;
//if (subTotal >= 100) { 
//    delivery = 0

//} else if (subTotal>=50) {delivery = 5

//}
    
// else if (subTotal<50) {

//}

//const total = subTotal + delivery
// console.log(`your order total ${total}  which includes delivery`)


const price = 25
const qty = 5
const city = "accra" // “accra”, “kumasi” or “tamale”

const deliveryRates = { accra: 20, kumasi: 200, tamale: 300 }

const subTotal = price * qty // * multiply
const normalFee = deliveryRates[city]
let deliveryFee

if (!(city in deliveryRates)) {// ! NOT
console.log(`Sorry, we dont deliver there.`)
} else {
if (city === "accra" && subTotal >= 100) { // && AND
deliveryFee = 0
} else if (qty >= 10 || subTotal >= 500) { // || OR
deliveryFee = normalFee / 2 // / divide
} else {
deliveryFee = normalFee
}

const total = subTotal + deliveryFee          // + add
const saved = normalFee - deliveryFee         // - subtract
const freeDrinks = (qty - (qty % 3)) / 3      // % remainder

console.log(`Subtotal: GHC ${subTotal}`)
console.log(`Delivery: GHC ${deliveryFee} (you saved GHC ${saved})`)
console.log(`Total: GHC ${total}`)
console.log(`Free drinks: ${freeDrinks}`)

}