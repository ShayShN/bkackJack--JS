import { buildStandardDeck, shuffleBySuit} from "./deck.js";
import { dealTwoEach, dealerPlay, calculateHandValue, victoryShow } from "./game_logic.js";
import { askPlayerAction } from "./player_io.js";


const player = {"hand": [ ] }
const dealer = {"hand": [ ] }

function main() {
    const createPucket = buildStandardDeck()
    const shuffled = shuffleBySuit(createPucket)
    dealTwoEach(shuffled, player, dealer)
    
    while (true) {
        const askAction = askPlayerAction()
        if (askAction === 'H') {
            player.hand.push(shuffled.shift())
            const calcHand = calculateHandValue(player.hand)
            if (calcHand > 21) {
                console.log("the player is lost!");
                console.log(calcHand);
                break  
            }

            if (calcHand <= 21) continue
        }

        if (askAction === 'S') {
            const dealerRound = dealerPlay(shuffled, dealer) 
            if (dealerRound === true){
                victoryShow(player, dealer)
                break
            }
            if (dealerRound === false) {
                console.log("the dealer lost the game , the ---player WON----");
                console.log("dealer: ", calculateHandValue(dealer.hand));
                
                break
                
            }
        }
    }
    
}

main();


