let  firstCard = randomCard()
let  cards = []
cards.push(firstCard)
let sum = firstCard
let  message = ""
let  messageEl = document.getElementById("message")
let  sumEl = document.getElementById("sum")
let  cardEl = document.getElementById("card")
let  isAlive = false
let  hasBlackJack = false

function randomCard(){
     let newCard = Math.floor(Math.random()*12)
     return newCard
}
function startGame(){
   render()
}
function newGame(){
   sumEl.textContent = "Sum: 0"
   cardEl.textContent = "Card: 0"
   cards=[]
   firstCard = randomCard()
   cards.push(firstCard)
   sum = firstCard
}

function render(){
   cardEl.textContent = "Card: "
   for (i=0;i<cards.length; i++) {
       cardEl.textContent += cards[i]+" "
   }
   sumEl.textContent = "Sum: "+ sum

   if(sum>21) {
      isAlive = false
      hasBlackJack = false
      messageEl.textContent = "You are out of the game!"
   }
   else if(sum===21){
      isAlive = true
      hasBlackJack = true
      messageEl.textContent = "You won the game!"
   } 
   else{
      isAlive = true
      hasBlackJack = false
      messageEl.textContent = "Wanna take new Card?"
   } 
}

function newCard(){
   if(hasBlackJack == false && isAlive == true){
   let thirdCard = randomCard()
   cards.push(thirdCard)
   sum+=thirdCard
   render()
   }
}



