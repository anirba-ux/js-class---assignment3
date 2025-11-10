// Q1. Print numbers from 1 to 10
// for (let i = 1; i < 11; i++) {
//     console.log(i)
// }
//Q2. Print only even numbers from 1 to 20, use a loop and condition to print only even once.
// for (let i = 1; i < 21; i++) {
//     if(i % 2 === 0) {
//         console.log(i)
//     }
// }
//Other process
// for (let i = 2; i < 21; i += 2) {
//     console.log(i)
// }
//Q3. Print numbers from 10 to 1 Reverse loop with a decrement.
// for (let i = 10; i > 0; i--) {
//     console.log(i)
// }
//Q4. Print the word "yes" 5 times
// for (let i = 50; i < 55; i++) {
//     console.log("yes")
// }
//Q5. Print whether numbers from 1 to 10 are even or odd
    // for (let i = 1; i < 11; i++) {
    //     if(i % 2 === 0) {
    //         console.log(`${i} - Even`)
    //     } else console.log(`${i} - Odd`)
    // }
//Q6. Ask user for a number and say if it's posetive or negative
    // let num = parseInt(prompt("Number bataw"))
    // if(num >= 0) {
    //     console.log("possetive");
    // }
    // else {
    //     console.log("negative")
    // }
//Q7. Ask user's age and check if eligible to vote 
// if age >= 18 -> "Eligible", else -> "Not elibigble"

// let age = parseInt(prompt("What is your age"))
// if ( age >= 18) {
//     console.log("Eligible for Vote")
// } else console.log("Not eligible for vote")
 
// let age = prompt("age batao");
// if(age === null) {
//     console.error("you cancelled it")
// }
// else {
//     if(age.trim() === "") {
//         console.log("bhai dhang se likhle...")
//     }
//     else {
//         age = Number(age.trim())
//     if(isNaN(age)){
//         console.log("bhai please number de de...")
//     }
//     else{
//         console.log("confirm ye number hai")
//     }
//     }
// }

// let age = prompt("age bataw");
// if(age === null) {
//     console.log("You cancel it")
// }
// else {
//      if(age.trim() === "") {
//         console.log("bhai dhang se likhle...")
//      }
//      else {
//         age = Number(age.trim())
//         if(isNaN(age)) {
//             console.log("bhai please number de de...")
//         }
//         else{
//             console.log("confirm number hai")
//         }
//      }
// }
    //   let age = prompt("user ki age batao");
    //   if (age === null) {
    //       console.error("You cancel it");
    //   }
    //   else {
    //       if (age.trim() === "") {
    //         console.error("Please write something...");
    //       }
    //       else {
    //         Number (age);
    //         if(isNaN(age)) {
    //             console.error("Please enter a number...")
    //         }
    //         else {
    //             if (age < 0) console.log("amanya age")
    //             else if(age > 18) console.log("You can vote");
    //             else console.log("You can't vote")
    //         }
    //       }
    //   }

    // let age = prompt("user age batawo")
    // if ( age === null ) {
    //     console.error ("You cancel it...")
    // }
    // else {
    //     if (age.trim() === "") console.error("please write something...")
    //     else {
    //            Number(age);
    //            if(isNaN(age)) {
    //               console.error("please enter a number...")
    //            }
    //            else {
    //                if (age < 0) console.log("Amanya age")
    //                 else if ( age >= 18) console.log("You can vote")
    //                else console.log ("you cann't vote")
    //            }        
    //         }
    // }

//Q8. Print multiplication table of 5

// for ( let i = 1; i < 11; i++) {
//     console.log(`5 x ${i} = ${5 * i}`)
// }

// for ( let i = 1; i < 11; i++) {
//     console.log(`38 x ${i} = ${38 * i}`)
// }

//Q9. Count how many numbers between 1 and 15 are greater than 8 Loop and count conditionaly
// let count = 0;
// for (let i = 1; i < 16; i++) {
//     if(i > 8) {
//          count++
//          console.log(i)
//     }
// }
// console.log(`total count is ${count}`);

//Q10. Ask user for password and print access status hardcoded correct password. compare user input.
// let password = "anirbanbhai"

// userPass = prompt("Password batawo")

// if (userPass === null) {
//     console.log ("You canceled it")
// } else {
//     if (userPass.trim() === password) {
//         console.log("Matched")
//     } else {
//         console.log("Not Matched")
//     }
//     }

// LEVEL -2
//Q11. Allow only 3 attempts to enter correct password. If user gets it right early, stop. if not -> "Account locked"
// let attempts = 0;
// let flag = false;
// let password = "anirbanbhai"

// let userPass = prompt("password batawo");
// attempts++

// if (userPass === password) flag = true;

// while (userPass !== password) {
//     if (attempts === 3) {
//         console.error("Account locked");
//         break;
//     } 
//     userPass = prompt("password batawo");
//     if (password === userPass) flag = true;
//     attempts++
// }

// if (flag === true) console.log("Password matched")

// let sahipass = "harsh"

// let first = prompt("pehla password");
// if (first === sahipass) {
//     console.log("done")
// } else {
//     let second = prompt ("dosra password");
//     if (second === sahipass) {
//         console.log("done")
//     } else {
//         let third = prompt ("teesra password");
//         if (third === sahipass) {
//             console.log("done");
//         } else {
//             console.error("account locked")
//         }
//     }
// }

// let sahipass = "harsh"

// let first = prompt("pehla password")
// if(first === sahipass) {
//     console.log("done")
// } else {
//     let second = prompt("second password")
//     if (second === sahipass) {
//         console.log("done")
//     } else {
//         let third = prompt("third password")
//         if (third === sahipass) {
//             console.log("done")
//         } else {
//             console.error ("Account locked")
//         }
//     }
// }

// let attempt = 0;
// let sahipass = "harsh";
// let userpass = prompt("password batwao");
// attempt++;

// while (userpass !== sahipass) {
//     if ( attempt === 3) {
//         console.error("Account locked!");
//         break;
//     }
//     userpass = prompt("password batawao");
//     attempt++;
// }

// let attempt = 0;
// let sahipass = "harsh";
// let userpass = prompt("Passwsord batawao");
// attempt++;

// while (attempt <3 && sahipass !== userpass) {
//     userpass = prompt("Password batawao");
//     attempt++;
// }

// if (attempt === 3 && sahipass !== userpass ) {
//     console.error("Account locked!")
// } else {
//     console.log("Done")
// }

// let attempt = 0;
// let sahipass = "harsh";
// let userpass = prompt("password do");
// attempt++;

// while ( attempt < 3 && userpass !== sahipass) {
//     userpass = prompt("password do");
//     attempt++
// }

// if ( attempt === 3 && userpass !== sahipass) {
//     console.error("Account locked!")
// } else {
//     console.log ("done")
// }

// Ask user for words untill they type "stop". Count how many times they typed "yes"
// let counter = 0;
// let word = prompt("word batawo");


// while (word !== "stop") {
//     if(word === "yes") counter++;
//      word = prompt("word batawo")
// }

// console.log(`total times you said yes is ${counter}`)

// counter = 0;
// let word = prompt ("word batawo");

// while (word !== "stop") {
//     if(word === "yes") counter++;
//     word = prompt ("word batawo");
// }

// console.log(`total times you said yes is ${counter}`)

//Q13. Print numbers divisible by 7 from 1 to 50 Use modulo % and loop.

// for (let i = 1; i < 51; i++) {
//     if(i % 7 === 0) {
//         console.log(i);
//     }
// }

//Q14. Sum of all odd numbers from 1 to 30 Add only odd numbres. Print final sum.
// let sum = 0;
// for (let i = 1; i < 31; i++) {
//     if (i % 2 !== 0) {
//         sum = sum + i;
//     }
// }
// console.log(`sum of odd numbers is ${sum}`)

//Q15. Keep asking number untill user enters an even number. Use while loop, Stop only if input is even.

// let userNum = +prompt("Input a number");

// while (userNum % 2 !== 0) {
//     userNum = +prompt("Input a nimber");
// }

//Q16. Print numbers between two user inputs Input start and end using prompt() -> print all between.

// let start = +prompt("Number batawo");
// let end = +prompt("Number batawo");

// if (start > end ) {
//     console.error("star number can not be bigger than end")
// }

// for (let i = start; i < end++; i++) {
//     console.log(i);
// }

//Q17. Print only first 3 odd numbers from 1 to 20. Use loop. Stop with break after 3 odd numbers prints.
// let counter = 0;
// for (let i = 1; i < 21; i++) {
//     if(counter === 3) {
//         break;
//     }
//     if(i % 2 === 1) {
//         console.log(i)
//         counter++;
//     }

// }

// let counter = 0;

// for (let i = 1; i < 21; i++) {
//     if (counter === 3) {
//         break;
//     }
//     if( i % 2 === 1) {
//         console.log(i)
//         counter++
//     }
// }

//Q18. Ask user 5 numbers. Count how many are posetive. Use loop + condition + counter
// let counter = 0;
// for (let i = 1; i < 6; i++) {
//     let num = +prompt("number do")
//     if (num >= 0) counter++;
// }
// console.log(counter);

// let counter = 0;
// for (let i = 0; i < 6; i++) {
//     let num = +prompt("number do")
//     if (i >= 0) {
//         counter++;
//     }
// }
// console.log(counter)

//Q19. ATM Simulator - Allow 3 withdrawls Start with rs 1000 balance. Ask withdrawl amount 3 times. If enough balance -> deduct Else -> print "Insufficient balance"


// let balance = 1000;
// let flag = false;

// let counter = 0;
// while (balance > 0 && counter !== 3) {
//     let withdraw = +prompt("kitna paisa withdraw karna hai");
//     counter++;
//     if(withdraw <= balance) balance -= withdraw;
//     else {
//         flag = true;
//         break;
//     }
// }

// if (flag === true) {
//     console.log ("Insufficient balance");
// }
// console.log(`Balance : ${balance}`);

// let balance = 1000;
// let counter = 0;

// let flag = false;

// while (balance > 0 && counter !== 3) {
//     let withdraw = +prompt("withdraw amount batawo")
//     counter++;
//     if( withdraw <= balance) balance -= withdraw;
//     else {
//         flag = true;
//         break;
//     }
// }

// if (flag === true) {
//     console.log("Insufficient Balance")
// }
// console.log(`Balance: ${balance}`)

// let balance = 1000;
// let counter = 0;

// let flag = false;

// while (balance > 0 && counter !== 3) {
//     let withdraw = +prompt("withdraw amount batawo")
//     counter++;
//     if(withdraw <= balance) {
//         balance -= withdraw;
//     } else {
//         flag = true;
//         break;
//     }
// }
// if(flag === true) {
//     console.log("insufficient balance")
// }
// console.log(`Balance: ${balance}`)

// let amount = 1000;
// let counter = 0;

// let flag = false;

// while(amount > 0 && counter !== 3) {
//     let withdraw = +prompt("apni withdrawl batawo");
//     counter++;
//     if (withdraw <= amount) {
//          amount -= withdraw;
//     } else {
//         flag = true;S
//         break;
//     }
// }

// if (flag === true) {
//     console.log("Insufficient balance")
// }

// console.log (`Balance: ${amount}`)

// let balance = 1000;
// let counter = 0;

// let flag = false;

// while( balance > 0 && counter !== 3) {
//     let userwithdrawn = +prompt("apna withdrawn batawo")
//     counter++;
//     if(userwithdrawn <= balance) {
//         balance -= userwithdrawn;
//     } else {
//         flag = true;
//         break;
//     }
// }

// if ( flag === true) {
//     console.log("insufficient balance")
// }

// console.log(`Balance: ${balance}`)
