import { question as input } from "readline-sync";

export function calculateHandValue(hand) {
    let sum = 0
   
    // const a = Object.values(hand)
    
    hand.forEach((card) => {
        const r = card.rank
        if(['J','Q','K'].includes(r)) {
            sum += 10
        }
        else if (r === 'A') {
            let choice = input("1 or 11 Choose: ").trim()
            if (choice !== '1' && choice !== '11'){
                console.log("only 1 or 11 deafult 1 !!");
                sum += 1
            }
            else{sum += Number(choice)}   
        }
        else{
            sum += Number(r)
        } 
    });
    return sum
}

export function dealTwoEach(deck, player, dealer) {
    player.hand.push(deck.shift())
    player.hand.push(deck.shift())
    dealer.hand.push(deck.shift())
    dealer.hand.push(deck.shift())
    
    console.log(calculateHandValue(player.hand));
    console.log(calculateHandValue(dealer.hand));
    
}

export function dealerPlay(deck, dealer) {
    while (true) {
        let calculateDealer = calculateHandValue(dealer.hand)
        if (calculateDealer <= 17){
            dealer.hand.push(deck.shift())
            continue
        }
        if(calculateDealer > 21){
            console.log("busted!!");
            return false
        }
        if (17 <= calculateDealer && calculateDealer <= 21 ) {
            return true
        }
        }
}

export function victoryShow(player, dealer) {
    const playerSum = calculateHandValue(player.hand)
    const dealerSum = calculateHandValue(dealer.hand)
    if (playerSum > dealerSum) {
        console.log("the player is the !!!WIINER!!!");
        console.log(`player: ${playerSum}`);
        console.log(`dealer: ${dealerSum}`);
    }
    else if (playerSum === dealerSum) {
        console.log("EQUALS ====");
        console.log(`player: ${playerSum}`);
        console.log(`dealer: ${dealerSum}`);
    }
    else{
        console.log("the dealer won $$$$$$$$");
        console.log(`player: ${playerSum}`);
        console.log(`dealer: ${dealerSum}`);
    }
}