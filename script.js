"use strict";
const account1 = {
  owner: "Ubokobong Enyim",
  movements: [200, 450, -400, 3000, -650, -130, 70, 1300],
  //    intrestRates:1.2,
  pin: 2001,
};

const account2 = {
  owner: "Precious Obong",
  movements: [2000, -450, -400, 3000, -650, -130, 7000, 1300],
  //    intrestRates:1.5,
  pin: 2222,
};

const account3 = {
  owner: "Abasiama Udom",
  movements: [20000, -4550, -400, 3000, -650, -13000, 7000, 1300],
  //    intrestRates:2,
  pin: 3333,
};

const account4 = {
  owner: "Precious Obong",
  movements: [430, 1000, 700, 50, 90],
  //    intrestRates:1,
  pin: 1919,
};

const accounts = [account1, account2, account3, account4];

// CREATING DOM ELEMENTS

const welcomeMessage = document.getElementsByClassName("welcome");
const loginDate = document.querySelector(".login-date");
const balance = document.querySelector(".bal-value");

// summerized transactions
const SumIn = document.querySelector(".summary-value-in");
const labelSumOut = document.querySelector(".summary-value-out");
const labelSumInterest = document.querySelector(".summary-value-interest");
const Timer = document.querySelector(".timer");

const containerApp = document.querySelector("main");
const moneyMovements = document.querySelector(".movements");

// buttons and inputs
const loginBtn = document.querySelector(".login-btn");
const transferBtn = document.querySelector(".transfer-btn ");
const loanBtn = document.querySelector(".loan-btn");
const closeBtn = document.querySelector(".close-btn");
const sortBtn = document.querySelector("btn-sort");

const inputLoginUsername = document.querySelector(".login-user");
const inputLoginPin = document.querySelector(".login-pin");
const inputTransferTo = document.querySelector(".transfer-to");
const inputTransferAmount = document.querySelector(".transfer-amount");
const inputLoanAmount = document.querySelector(".loan-amount");
const inputCloseUsername = document.querySelector(".close-acc-name");
const inputClosePin = document.querySelector(".close-pin");

const displayMovementTransactions = function (movements) {
  moneyMovements.innerHTML;

  // to loop over each of the arrays
  movements.forEach(function (mov, i) {
    const type = mov > 0 ? "deposit" : "withdrawal";

    const html = `
    
    <div class="transaction-row">
            <div class="deposit-transactions  transaction-type-${type}">${
      i + 1
    } ${type}</div>
          
            <div class="transaction-amount">${mov}&euro;</div>
          </div>
    
    `;

    // <div class="transaction-date">12/03/2020</div>
    // this adjacent method accepts four  kinds of parameters

    moneyMovements.insertAdjacentHTML("afterbegin", html);
  });
};
displayMovementTransactions(account1.movements);
