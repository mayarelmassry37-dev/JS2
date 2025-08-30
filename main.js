/*
//1.
function getLargestNumber(arr) {
  let max = arr[0]; 

  for (let i = 1; i < arr.length; i++) {
    if (arr[i] > max) {
      max = arr[i]; 
    }
  }

  return max;
}
console.log(getLargestNumber([5, 3, 8, 6, 4]));


//2.
let names = ["Mayar", "Saeed", "Ali", "Elmassry"];

console.log("first:" + names[0]);
console.log("last:" + names[names.length - 1]);


//3.
function Sum(arr) {
  let sum = 0;
  for (let i = 0; i < arr.length; i++) {
    sum += arr[i];
  }
  return sum;
}
console.log(Sum([5, 10, 8, 6, 4]));


//4.
function removeDuplicates(arr) {
  let arr1 = [];
  for (let i = 0; i < arr.length; i++) {
    if (!arr1.includes(arr[i])) {
      arr1.push(arr[i]);
    }
  }
  return arr1;
}
console.log(removeDuplicates([7, 8, 6, 5, 7, 4, 9, 8]));


//5.
let person = { name: "Mayar", age: 20, city: "Alex" };
console.log(Object.values(person));


//6.
function countOccurrences(arr, element) {
  let count = 0;
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === element) {
      count++;
    }
  }
  return count;
}
console.log(countOccurrences([1, 2, 3, 2, 4, 2, 5], 2));


//7.
function getStringsLength(arr) {
  let lengths = [];
  for (let i = 0; i < arr.length; i++) {
    lengths.push(arr[i].length);
  }
  return lengths;
}
console.log(getStringsLength(["Mayar", "Saeed", "Nayra"]));


//8.
function reverseArray(arr) {
  let reversed = [];
  for (let i = arr.length - 1; i >= 0; i--) {
    reversed.push(arr[i]);
  }
  return reversed;
}
console.log(reverseArray([1, 2, 3, 4, 5]));


//9.
function getEvenNumbers(arr) {
  let evens = [];
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] % 2 === 0) {
      evens.push(arr[i]);
    }
  }
  return evens;
}
console.log(getEvenNumbers([1, 2, 3, 4, 5, 6]));


//10.
function isPalindrome(str) {
  let reversed = "";
  for (let i = str.length - 1; i >= 0; i--) {
    reversed += str[i];
  }
  return str === reversed;
}
console.log(isPalindrome("madam"));
console.log(isPalindrome("hello"));


//11.
function getKeys(obj) {
  let keys = [];
  for (let key in obj) {
    keys.push(key);
  }
  return keys;
}
console.log(getKeys({ name: "Mayar", age: 20, city: "Alex" }));


//12.
function getTopStudents(students) {
  let topStudents = [];
  for (let i = 0; i < students.length; i++) {
    if (students[i].grade > 80) {
      topStudents.push(students[i].name);
    }
  }
  return topStudents;
}
let students = [
  { name: "Mayar", grade: 85 },
  { name: "Nayra", grade: 78 },
  { name: "Omar", grade: 90 },
  { name: "Nour", grade: 70 },
];
console.log(getTopStudents(students));


//13.
function flattenArray(arr) {
  let flat = [];
  for (let i = 0; i < arr.length; i++) {
    if (Array.isArray(arr[i])) {
      flat = flat.concat(flattenArray(arr[i]));
    } else {
      flat.push(arr[i]);
    }
  }
  return flat;
}
console.log(flattenArray([1, [2, [3, 4], 5], 6]));


//14.
function secondLargest(arr) {
  let largest = -Infinity;
  let second = -Infinity;
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] > largest) {
      second = largest;
      largest = arr[i];
    } else if (arr[i] > second && arr[i] !== largest) {
      second = arr[i];
    }
  }
  return second;
}
console.log(secondLargest([5, 3, 8, 6, 4]));


//15.

function groupByFirstLetter(words) {
  let grouped = {};
  for (let i = 0; i < words.length; i++) {
    let firstLetter = words[i][0];
    if (grouped[firstLetter]) {
      grouped[firstLetter].push(words[i]);
    } else {
      grouped[firstLetter] = [words[i]];
    }
  }
  return grouped;
}
console.log(groupByFirstLetter(["Mayar", "Sara", "Omar", "Nour", "Sami"]));


//16.
function commonElements(arr1, arr2) {
  let common = [];

  for (let i = 0; i < arr1.length; i++) {
    if (arr2.includes(arr1[i]) && !common.includes(arr1[i])) {
      common.push(arr1[i]);
    }
  }
  return common;
}
let array1 = [1, 2, 3, 4, 5];
let array2 = [3, 4, 5, 6, 7];
console.log(commonElements(array1, array2));


//17.
function frequencyCount(arr) {
  let freq = {};
  for (let i = 0; i < arr.length; i++) {
    let el = arr[i];
    if (freq[el]) {
      freq[el] += 1; 
    } else {
      freq[el] = 1;  
    }
  }
  return freq;
}
console.log(frequencyCount([1, 2, 2, 3, 1, 4, 2]));


//18.
function mergeObjects(obj1, obj2) {
  let merged = {};

  for (let key in obj1) {
    merged[key] = obj1[key];
  }
  for (let key in obj2) {
    merged[key] = obj2[key];
  }
  return merged;
}
let obj1 = { name: "Mayar", age: 20, city: "Alex" };
let obj2 = { age: 20, country: "Egypt" };

console.log(mergeObjects(obj1, obj2));


//19.
function rotateRight(arr, k) {
  for (let i = 0; i < k; i++) {
    let last = arr.pop();
    arr.unshift(last);
  }
  return arr;
}
console.log(rotateRight([1, 2, 3, 4, 5], 2));


//20.
function deepCopy(obj) {
  let copy = {};
  for (let key in obj) {
    if (typeof obj[key] === "object" && obj[key] !== null) {
      copy[key] = deepCopy(obj[key]);
    } else {
      copy[key] = obj[key];
    }
  }
  return copy;
}
let original = {
  name: "Mayar",
  age: 20,
  address: { city: "Alex", zip: 12345 },
};
let copyObj = deepCopy(original);
copyObj.address.city = "Cairo";
console.log(original.address.city);
console.log(copyObj.address.city);



//Bouns
function deepEqual(obj1, obj2) {
  if (
    typeof obj1 !== "object" ||
    obj1 === null ||
    typeof obj2 !== "object" ||
    obj2 === null
  ) {
    return obj1 === obj2;
  }
  let keys1 = Object.keys(obj1);
  let keys2 = Object.keys(obj2);
  if (keys1.length !== keys2.length) return false;
  for (let key of keys1) {
    if (!keys2.includes(key) || !deepEqual(obj1[key], obj2[key])) {
      return false;
    }
  }
  return true;
}
let objA = { name: "Mayar", age: 20, address: { city: "Alex", zip: 12345 } };
let objB = { name: "Mayar", age: 20, address: { city: "Alex", zip: 12345 } };
let objC = { name: "Mayar", age: 21, address: { city: "Alex", zip: 12345 } };

console.log(deepEqual(objA, objB));
console.log(deepEqual(objA, objC));


*/
