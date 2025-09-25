const foods = [];  
console.log('Exercise 1 result:', foods);

foods[0]= `pizza`
foods[1]= `cheeseburger`
console.log('Exercise 2 result:', foods);

foods.splice(0, 0, `taco`)
console.log('Exercise 3 result:', foods);

const favFood = (foods[1])
console.log('Exercise 4 result:', favFood);

foods.splice(2, 0,`tofu`)
console.log('Exercise 5 result:', foods);

foods[1]= `sushi`
console.log('Exercise 6 result:', foods);

foods.splice(2, 0, `cupcake`)
const yummy = foods.slice(1, 3)
console.log('Exercise 7 result:', yummy);

const soyIdx = foods.indexOf(`tofu`)
console.log('Exercise 8 result:', soyIdx);

const allFoods = foods.join(` -> `)
console.log('Exercise 9 result:', allFoods);

const hasSoup = foods.includes(`soup`)
console.log('Exercise 10 result:', hasSoup);

const nums = [100, 5, 23, 15, 21, 72, 9, 45, 66, 7, 81, 90];
const odds = []
for (let index = 0; index < nums.length; index++) {
    if (nums[index] % 2 !== 0) {
        odds.push(nums[index])
    }
}
console.log('Exercise 11 result:', odds);

const numb = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15]
const fizz = []
const buzz = []
const fizzbuzz = []
for (let index = 0; index < numb.length; index++) {
    const currNum = numb[index]
    if (currNum % 3 === 0 && currNum % 5 === 0) {
        fizzbuzz.push(currNum)
    }
    if (currNum % 3 === 0) {
        fizz.push(currNum)
    }
    if (currNum % 5 === 0) {
        buzz.push(currNum)
    }

}
console.log('Exercise 12 Results:');
console.log('  fizz:', fizz);
console.log('  buzz:', buzz);
console.log('  fizzbuzz:', fizzbuzz);

const numArrays = [
	[100, 5, 23],
	[15, 21, 72, 9],
	[45, 66],
	[7, 81, 90]
];
const numList = numArrays[numArrays.length -1]
console.log('Exercise 13 result:', numList);

const num = numArrays[2][1]
console.log('Exercise 14 result:', num);

let total = 0
for (let index = 0; index < numArrays.length; index++) {
    for (let join = 0; join < numArrays[index].length; join++) {
        total += numArrays[index][join]
    }
}
console.log('Exercise 15 result:\n', total);