// 1. Reverse a String
// Problem: Write a function that takes a string as an argument and returns the string reversed.

// Example:
// Input: "javascript"
// Output: "tpircsavaj"

function reverseString(string) {
if (typeof string !== "string") {
    return "";
}
let reversed = "";
for (let i = string.length - 1; i >= 0; i--) {
    reversed += string[i];
}
    return reversed;
}

console.log(reverseString("javascript"));


















// 2. Palindrome Check
// Problem: Write a function that checks if a given string is a palindrome (reads the same forwards and backward). It should return true if it is a palindrome and false if it is not.

// Example:
// Input: "madam"
// Output: true
// Input: "hello"
// Output: false

function isPalindrome(str) {
if (typeof str !== "string") {
    return false;
}

let left = 0;
let right = str.length - 1;

while (left < right) {
    if (str[left] !== str[right]) {
    return false;
    }
    left++;
    right--;
}
    return true;
}
console.log(isPalindrome("madam"));
console.log(isPalindrome("hello"));


















// 3. Find the Maximum Number in an Array
// Problem: Write a function that takes an array of numbers and returns the largest number in it.

// Example:
// Input: [1, 5, 3, 9, 2]
// Output: 9

function findMaxNumber(arr) {
if (typeof arr !== "object" || arr === null ||  arr.length === undefined) {
    return null;
}
if (arr.length === 0) {
    return null;
}
let max = arr[0];
for (let i = 1; i < arr.length; i++) {
    if (arr[i] > max) {
    max = arr[i];
    }
}
    return max;
}
console.log(findMaxNumber([1, 5, 3, 9, 2]));

















// 4. Factorial Calculation
// Problem: Write a function that calculates the factorial of a given number. (The factorial of 5 is 5 * 4 * 3 * 2 * 1).

// Example:
// Input: 5
// Output: 120

function factorial(num) {
if (typeof num !== "number" || num < 0) {
    return null;
}
let result = 1;
for (let i = 2; i <= num; i++) {
    result *= i;
}
return result;
}
console.log(factorial(5)); 




















// 5. Prime Number Check
// Problem: Write a function that takes an integer num and checks if it is a prime number. A prime number is a natural number greater than 1 that has no positive divisors other than 1 and itself. The function should return true if the number is prime and false otherwise.

// Example:
// Input: 7
// Output: true
// Input: 10
// Output: false (because it's divisible by 2 and 5)

function isPrime(num) {
if (typeof num !== "number" || num <= 1) {
    return false;
}
  for (let i = 2; i * i <= num; i++) {
    if (num % i === 0) {
    return false;
    }
}
return true;
}
console.log(isPrime(7));
console.log(isPrime(10)); 


















// 6. Remove Duplicates from an Array
// Problem: Write a function that takes an array and returns a new array containing only the unique elements (no duplicates).

// Example:
// Input: [1, 2, 2, 3, 4, 4, 5]
// Output: [1, 2, 3, 4, 5]

function removeDuplicates(arr) {
let unique = [];
for (let i = 0; i < arr.length; i++) {
    let found = false;
    for (let j = 0; j < unique.length; j++) {
    if (arr[i] === unique[j]) {
        found = true;
        break;
    }
    }
    if (!found) {
    unique[unique.length] = arr[i];
    }
}
    return unique;
}

let nums = [1, 2, 2, 3, 4, 4, 5];
console.log(removeDuplicates(nums));



















// 7. Find the Missing Number in a Sequence
// Problem: You are given an array containing 99 unique numbers whose values range from 1 to 100. Write a function to find the missing number.

// Example:
// Input: An array containing all numbers from 1 to 100 except for the number 55.
// Output: 55


function findMissingNumber(arr) {
    let total = (100 * 101) / 2;
    let sum = 0;

for (let i = 0; i < arr.length; i++) {
    sum += arr[i];
}

    return total - sum;
}
let arr = [];
let num = 55;

for (let i = 1; i <= 100; i++) {
if (i !== num) {
    arr[arr.length] = i;
}
}
console.log(findMissingNumber(arr));
















// 8. Capitalize the First Letter of Each Word
// Problem: Write a function that takes a sentence and returns a new sentence with the first letter of each word capitalized.

// Example:
// Input: "hello world from javascript"
// Output: "Hello World From Javascript"

function capitalizeWords(text) {
    let out = "";
    let start = true;
for (let i = 0; i < text.length; i++) {
    let ch = text[i];
    if (ch === " ") {
    out += ch;
    start = true;
    } else if (start) {
    out += ch.toUpperCase();
    start = false;
    } else {
    out += ch;
    }
}

    return out;
}

console.log(capitalizeWords("hello world from javascript"));

















// 9. Anagram Check
// Problem: Write a function to check if two strings are anagrams of each other (contain the same characters with the same frequency).

// Example:
// Input: "listen", "silent"
// Output: true
// Input: "hello", "world"
// Output: false

function isAnagram(str1, str2) {
    if (str1.length !== str2.length) {
    return false;
}
let check = [];
for (let i = 0; i < str2.length; i++) {
    check[i] = false;
}

for (let i = 0; i < str1.length; i++) {
    let match = false;
    for (let j = 0; j < str2.length; j++) {
    if (!check[j] && str1[i] === str2[j]) {
        check[j] = true;
        match = true;
        break;
    }
    }
    if (!match) {
    return false;
    }
}
    return true;
}
console.log(isAnagram("listen", "silent"));
console.log(isAnagram("hello", "world"));


















// 10. Chunk an Array
// Problem: Write a function that takes an array and a size number, and splits the array into subarrays of the specified size.

// Example:
// Input: [1, 2, 3, 4, 5, 6, 7], 3
// Output: [[1, 2, 3], [4, 5, 6], [7]]


function chunkArray(arr, size) {
    let result = [];
for (let i = 0; i < arr.length; i += size) {
    let group = [];
    for (let j = i; j < i + size; j++) {
    if (j < arr.length) {
        group[group.length] = arr[j];
    }
    }
    result[result.length] = group;
}
    return result;
}
console.log(chunkArray([1, 2, 3, 4, 5, 6, 7], 3));

















// 11. Find a Pair of Numbers that Sum to a Target Value
// Problem: Write a function that takes an array of numbers and a target number, and returns the first pair of numbers from the array that sum up to the target.

// Example:
// Input: [10, 5, 2, 7, 8, 3], 10
// Output: [2, 8]

function findPairWithSum(arr, target) {
for (let i = 0; i < arr.length; i++) {
    for (let j = i + 1; j < arr.length; j++) {
        if (arr[i] + arr[j] === target) {
        return [arr[i], arr[j]];
    }
    }  }
    return null;
}

let numbers = ([10, 5, 2, 7, 8, 3], 10);
let target= 10;
console.log("Test 1:", findPairWithSum(numbers, target)); 




















// 12. Rotate an Array to the Left
// Problem: Write a function that takes an array and a number n, and rotates the array elements to the left by n positions.

// Example:
// Input: [1, 2, 3, 4, 5], 2
// Output: [3, 4, 5, 1, 2]

function rotateArrayLeft(arr, n) {
    let len = arr.length;
    let out = [];
    if (len === 0) {
    return out;
}
    let k = n % len;
    if (k < 0) {
    k = k + len;
}
    let idx = 0;
    for (let i = k; i < len; i++) {
    out[idx] = arr[i];
    idx++;
}
    for (let i = 0; i < k; i++) {
    out[idx] = arr[i];
    idx++;
}
    return out;
}
console.log(rotateArrayLeft([1, 2, 3, 4, 5], 2));



















// 13. Find the Intersection of Two Arrays
// Problem: Write a function that takes two arrays and returns a new array containing only the elements that are common to both arrays (the intersection).

// Example:
// Input: [1, 2, 3, 4], [3, 4, 5, 6]
// Output: [3, 4]

function arrayIntersection(arr1, arr2) {
    let out = [];
    let idx = 0;
for (let i = 0; i < arr1.length; i++) {
    let val = arr1[i];
    let inSecond = false;
    for (let j = 0; j < arr2.length; j++) {
    if (val === arr2[j]) {
        inSecond = true;
        break;
    }
    }
    let exists = false;
    for (let m = 0; m < out.length; m++) {
    if (out[m] === val) {
        exists = true;
        break;
    }
    }
    if (inSecond && !exists) {
    out[idx] = val;
    idx++;
    }
}
    return out;
}
console.log(arrayIntersection([1, 2, 3, 4], [3, 4, 5, 6]));


















// 14. Count Character Frequency in a String
// Problem: Write a function that takes a string and returns an object representing a frequency map, where each key is a character and its value is the number of times it appears.

// Example:
// Input: "hello"
// Output: { h: 1, e: 1, l: 2, o: 1 }


function countCharFrequency(str) {
    let counts = {};
    for (let i = 0; i < str.length; i++) {
    let ch = str[i];
    if (counts[ch] !== undefined) {
        counts[ch] = counts[ch] + 1;
    } else {
        counts[ch] = 1;
    }
}
    return counts;
}

console.log(countCharFrequency("hello"));
















// 15. Flatten a Nested Array
// Problem: Write a function that flattens a nested array (an array containing elements that may themselves be arrays) into a single, flat array.

// Example:
// Input: [1, [2, 3], [4, [5, 6]]]
// Output: [1, 2, 3, 4, 5, 6]

function flattenArray(arr) {
let result = [];

for (let i = 0; i < arr.length; i++) {
    let item = arr[i];
    if (item && typeof item === "object" && typeof item.length === "number") {
    let inner = flattenArray(item);
    for (let j = 0; j < inner.length; j++) {
        result[result.length] = inner[j];
    }
    } else {
    result[result.length] = item;
    }
}
    return result;
}
console.log(flattenArray([1, [2, 3], [4, [5, 6]]]));

















// 16. Find the Longest Word in a Sentence
// Problem: Write a function that takes a sentence and returns the longest word in it. If there are multiple words with the same maximum length, return the first one that appears.

// Example:
// Input: "The quick brown fox jumped over the lazy dog"
// Output: "jumped"



function findLongestWord(sentence) {
    let longest = "";
    let word = "";

for (let i = 0; i <= sentence.length; i++) {
    let ch = i < sentence.length ? sentence[i] : " ";
    if (ch !== " ") {
    word = word + ch;
    } else {
    if (word.length > longest.length) {
        longest = word;
    }
    word = "";
    }
}

    return longest;
}
console.log(findLongestWord("The quick brown fox jumped over the lazy dog"));

















// 17. Find the Most Frequent Element in an Array
// Problem: Write a function that takes an array of numbers or strings and returns the most frequently occurring element.

// Example:
// Input: [1, 2, 3, 2, 2, 4, 5, 2]
// Output: 2
// Input: ['a', 'b', 'c', 'a', 'b', 'a']
// Output: 'a'


function mostFrequentElement(arr) {
if (arr.length === 0) {
    return null;
}
    let maxCount = 0;
    let best = arr[0];

for (let i = 0; i < arr.length; i++) {
    let count = 0;
    for (let j = 0; j < arr.length; j++) {
    if (arr[j] === arr[i]) {
        count++;
    }
    }
    if (count > maxCount) {
    maxCount = count;
    best = arr[i];
    }
}
    return best;
}

console.log(mostFrequentElement([1, 2, 3, 2, 2, 4, 5, 2]));
console.log(mostFrequentElement(["a", "b", "c", "a", "b", "a"]));



















// 18. Sort an Array of Objects by a Property
// Problem: You have an array of objects, where each object represents a person with a name and age. Write a function to sort the array by age in ascending order (from youngest to oldest) without using Array.prototype.sort.

// Example:
// Input: [{ name: "Alice", age: 30 }, { name: "Bob", age: 25 }, { name: "Charlie", age: 35 }]
// Output: [{ name: "Bob", age: 25 }, { name: "Alice", age: 30 }, { name: "Charlie", age: 35 }]
// Solution: (Using Bubble Sort algorithm)

function sortPeopleByAge(people) {
    let n = people.length;

for (let i = 0; i < n - 1; i++) {
    let swapped = false;
    for (let j = 0; j < n - 1 - i; j++) {
    if (people[j].age > people[j + 1].age) {
        let temp = people[j];
        people[j] = people[j + 1];
        people[j + 1] = temp;
        swapped = true;
    }
    }
    if (!swapped) {
    break;
    }
}

    return people;
}

let people = [
    { name: "Alice", age: 30 },
    { name: "Bob", age: 25 },
    { name: "Charlie", age: 35 }
];
console.log(sortPeopleByAge(people));


















// 19. Find the First Non-Repeating Character
// Problem: Write a function that takes a string and finds the first character that does not repeat.

// Example:
// Input: "swiss"
// Output: "w"
// Input: "aabbcc"
// Output: null (or a suitable message)


function firstNonRepeatingChar(str) {
for (let i = 0; i < str.length; i++) {
    let count = 0;
    for (let j = 0; j < str.length; j++) {
    if (str[j] === str[i]) {
        count++;
    }
    }
    if (count === 1) {
    return str[i];
    }
}
    return null;
}
console.log(firstNonRepeatingChar("swiss"));
console.log(firstNonRepeatingChar("aabbcc"));















// 20. Symmetric Difference of Two Arrays
// Problem: Write a function that takes two arrays and returns a new array containing the elements that are present in one of the arrays, but not in both.

// Example:
// Input: [1, 2, 3], [3, 4, 5]
// Output: [1, 2, 4, 5]

function symmetricDifference(arr1, arr2) {
    let out = [];
    let index = 0;
for (let i = 0; i < arr1.length; i++) {
    let inSecond = false;
    for (let j = 0; j < arr2.length; j++) {
    if (arr1[i] === arr2[j]) {
        inSecond = true;
        break;
    }
    }

    let exists = false;
    for (let m = 0; m < out.length; m++) {
    if (out[m] === arr1[i]) {
        exists = true;
        break;
    }
    }

    if (!inSecond && !exists) {
    out[index] = arr1[i];
    index++;
    }
}
for (let i = 0; i < arr2.length; i++) {
    let inFirst = false;
    for (let j = 0; j < arr1.length; j++) {
    if (arr2[i] === arr1[j]) {
        inFirst = true;
        break;
    }
    }
    let exists = false;
    for (let m = 0; m < out.length; m++) {
    if (out[m] === arr2[i]) {
        exists = true;
        break;
    }
    }
    if (!inFirst && !exists) {
    out[index] = arr2[i];
    index++;
    }
}
    return out;
}
console.log(symmetricDifference([1, 2, 3], [3, 4, 5]));
