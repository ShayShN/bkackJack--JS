import { question as input } from "readline-sync";

export function askPlayerAction() {
    let choice;
    while ( choice !== "S" && choice !== 'H') {
        choice = input("enter 'H' or 'S': ").toUpperCase()
        console.log(choice)
    }
    return choice
}