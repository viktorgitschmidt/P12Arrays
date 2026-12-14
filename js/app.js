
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
