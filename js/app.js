/*
const rolls = 10000;
let randomNumberCount = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]; //index 0 to 10

console.log ("I will roll " + rolls + " numbers between 0 and 10:")
for (let i = 1; i <= rolls; i++) {
  console.log(getRandomNumber());
  randomNumberCount[getRandomNumber()]++;
}


for (let i = 1; i < randomNumberCount.length; i++) {
  console.log ("I rolled " + i +" a total of " + randomNumberCount[i] + "times")
};



function getRandomNumber (){
  return Math.floor (Math.random() * 11); // output 0 to 10
}

let personDetails = {
  firstName: "Ben",
  lastName: "Ting",
  idNumber: 8706108332,
  phoneNumber: "0123456789",
  email: "ben@benjaminting.com",
  isAlive: true,
  itemsOnTable: []
}

console.log(personDetails.firstName);
personDetails.itemsOnTable.push("Phone");
personDetails.itemsOnTable.push("Coffee Cup");

console.log(personDetails.itemsOnTable);



*/

/*
async function getCatFact(){
  let response = await fetch("https://catfact.ninja/fact");
  let data = await response.json();

  console.log(data.fact);

}

getCatFact();

*/

let myName = "Viktor";

fetch("https://webhook.site/3c2f9f99-72bf-41e3-b19f-0e0b51362d01", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    name: myName,
  })
})
  .then(response => response.text())
.then(data => console.log(data));
