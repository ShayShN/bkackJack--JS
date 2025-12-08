export const ranks = { "2":2,
                "3":3,
                "4":4,
                "5":5,
                "6":6,
                "7":7,
                "8":8,
                "9":9,
                "10":10,
                "J":10,
                "Q":10,
                "K":10,
                "A":1}
export const suites = ["H", "C", "D", "S"]


// export function buildStandardDeck() {
//     const array = []
//     for (let i = 0; i < suites.length; i++){
//         for(let r in ranks){
//             array.push({'rank': r, 'suite': suites[i]})
//         }
//     }
//     console.log(array);
//     console.log(array.length);
    
//     }


export function buildStandardDeck() {
    const arry = []
    suites.forEach((s) => {
        for(let r in ranks) {
            arry.push({'rank': r, 'suite': s})
        }
    });
    return arry        
}

export function shuffleBySuit(arr, swaps =5000) {
    for (let i = 0; i < swaps; i++) {
        let randCardI = Math.floor(Math.random()*arr.length)
        let randCardJ = Math.floor(Math.random()*arr.length)

        if (randCardI === randCardJ) continue

        else if(arr[randCardI].suite === 'H' && ranks[arr[randCardJ].rank] % 5 !== 0) continue
        else if(arr[randCardI].suite === 'C' && ranks[arr[randCardJ].rank] % 3 !== 0) continue
        else if(arr[randCardI].suite === 'D' && ranks[arr[randCardJ].rank] % 2 !== 0) continue
        else if(arr[randCardI].suite === 'S' && ranks[arr[randCardJ].rank] % 7 !== 0) continue

        else{const temp = arr[randCardI]
        arr[randCardI] = arr[randCardJ]
        arr[randCardJ] = temp
        }   
    }
    return arr
    }

// shuffleBySuit(buildStandardDeck())

