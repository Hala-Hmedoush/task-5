// 1. Reverse a String
// Problem: Write a function that takes a string as an argument and returns the string reversed.

// Example:
// Input: "javascript"
// Output: "tpircsavaj"
function ReverseString(str) {
    let text= ""
    for(let i=str.length-1 ; i >= 0 ; i--){
        text+=str[i];
    }
    return text;
}
let testStr1 = "javascript";
console.log(testStr1);
console.log(ReverseString(testStr1));



















// 2. Palindrome Check
// Problem: Write a function that checks if a given string is a palindrome (reads the same forwards and backward). It should return true if it is a palindrome and false if it is not.

// Example:
// Input: "madam"
// Output: true
// Input: "hello"
// Output: false
function palindromeCheck(str){
    for(let i=0 ; i<str.length/2 ; i++){
        if (str[i] !== str[str.length-1-i]){
            return false;
        }
    }
    return true;
}

let testStr2 = "madam"
console.log(testStr2);
console.log(palindromeCheck(testStr2));
let testStr3 = "hello"
console.log(testStr3);
console.log(palindromeCheck(testStr3));



















// 3. Find the Maximum Number in an Array
// Problem: Write a function that takes an array of numbers and returns the largest number in it.

// Example:
// Input: [1, 5, 3, 9, 2]
// Output: 9
function maximumNum(arr){
    let max = arr[0];
    for(let i=1; i<arr.length; i++){
        if (arr[i] > max){
            max = arr[i];
        }
    }
    return max;
}
const testARR = [1, 5, 3, 9, 2];
console.log(testARR);
console.log(maximumNum(testARR));



















// 4. Factorial Calculation
// Problem: Write a function that calculates the factorial of a given number. (The factorial of 5 is 5 * 4 * 3 * 2 * 1).

// Example:
// Input: 5
// Output: 120
function  calculateFactorial(n){
    if (n<0){
        return null;
    }
    if (n==0 || n==1){
        return 1;
    }
    let result = 1;
    for(let i=2; i<=n; i++){
    result*=i;
    }
    return result;
}
const Val=5;
console.log(Val);
console.log(calculateFactorial(Val));



















// 5. Prime Number Check
// Problem: Write a function that takes an integer num and checks if it is a prime number. A prime number is a natural number greater than 1 that has no positive divisors other than 1 and itself. The function should return true if the number is prime and false otherwise.

// Example:
// Input: 7
// Output: true
// Input: 10
// Output: false (because it's divisible by 2 and 5)
function primeNumber(num){
    if (num % 2 === 0){
        return false;
    }
    for(let i=3; i*i <=num; i+=2){
        if (num % i === 0){
            return false;
        }
    }
    return true;
}
const num1=7;
console.log(num1);
console.log(primeNumber(num1));
const num2=10;
console.log(num2);
console.log(primeNumber(num2));



















// 6. Remove Duplicates from an Array
// Problem: Write a function that takes an array and returns a new array containing only the unique elements (no duplicates).

// Example:
// Input: [1, 2, 2, 3, 4, 4, 5]
// Output: [1, 2, 3, 4, 5]
function RemoveDuplicates(arr){
    let newArray=[];
    for(let i=0; i<arr.length; i++){
        let currentElement= arr[i];
        let isDuplicate=false;
        for(let j=0; j<newArray.length; j++){
            if(newArray[j]===currentElement){
                isDuplicate=true;
                break;
            }
        }
        if (!isDuplicate){
            newArray[newArray.length]=currentElement;
        }
    }
       return newArray;
}
let InputArray = [1, 2, 2, 3, 4, 4, 5];
console.log(InputArray);
console.log(RemoveDuplicates(InputArray));



















// 7. Find the Missing Number in a Sequence
// Problem: You are given an array containing 99 unique numbers whose values range from 1 to 100. Write a function to find the missing number.

// Example:
// Input: An array containing all numbers from 1 to 100 except for the number 55.
// Output: 55
function MissingNumber(arr){
    let n= arr.length+1;
    let expectedsum = (n*(n+1))/2;
    let actualSum= 0;
    for (let i=0; i<arr.length; i++){
        actualSum+= arr[i];
    }
    return expectedsum - actualSum;
}
let testArray=[];
index=0;
for(let i=1; i<=100; i++){
    if (i !== 55){
     testArray[index]=i;
     index=index+1;
    }
}
console.log(MissingNumber(testArray));



















// 8. Capitalize the First Letter of Each Word
// Problem: Write a function that takes a sentence and returns a new sentence with the first letter of each word capitalized.

// Example:
// Input: "hello world from javascript"
// Output: "Hello World From Javascript"
function  CapitalizeFirstLetter(sentence){
    let result="";
    for(let i=0; i<sentence.length; i++){
        if(i===0 || sentence[i-1]===" "){
            result+=sentence[i].toUpperCase();
        }
        else{
            result+=sentence[i];
        }
    }
    return result;
}
const InputSentence="hello world from javascript";
console.log(InputSentence);
console.log(CapitalizeFirstLetter(InputSentence));



















// 9. Anagram Check
// Problem: Write a function to check if two strings are anagrams of each other (contain the same characters with the same frequency).

// Example:
// Input: "listen", "silent"
// Output: true
// Input: "hello", "world"
// Output: false
function AnagramCheck(str1,str2){
    if(str1.length !== str2.length){
        return false;
    }
    let keys=[];
    let counts=[];
    let size=0;
    for(let i=0; i<str1.length; i++){
        let char=str1.charAt(i);
        let FoundIndex=-1;
        for (let j=0; j<size; j++){
            if (keys[j]===char){
                FoundIndex=j;
                break;
            }
        }
        if (FoundIndex!==-1){
            counts[FoundIndex]=counts[FoundIndex]+1;
        }
        else{
            keys[size]=char;
            counts[size]=1;
            size=size+1;
        }
}
for (let i=0; i<str2.length; i++){
   let char=str2.charAt(i);
        let FoundIndex=-1;
        for (let j=0; j<size; j++){
            if (keys[j]===char){
                FoundIndex=j;
                break;
            } 
}
if (FoundIndex===-1 || counts[FoundIndex]===0){
    return false;
}
counts[FoundIndex]=counts[FoundIndex]-1;
}
return true;
}
const Input1="listen";
const Input2="silent";
console.log(Input1, Input2);
console.log(AnagramCheck(Input1, Input2));
const input3="hello";
const input4="world";
console.log(input3, input4);
console.log(AnagramCheck(input3, input4));



















// 10. Chunk an Array
// Problem: Write a function that takes an array and a size number, and splits the array into subarrays of the specified size.

// Example:
// Input: [1, 2, 3, 4, 5, 6, 7], 3
// Output: [[1, 2, 3], [4, 5, 6], [7]]
function ChunkArray(array, size){
    const Chunked=[];
    let currentChunk=[];
    for(let i=0; i<array.length; i++){
        currentChunk[currentChunk.length]=array[i];
        if(currentChunk.length===size){
           Chunked[Chunked.length] = currentChunk;
           currentChunk=[];
        }
    }
    if(currentChunk.length>0){
        Chunked[Chunked.length]=currentChunk;
    }
    return Chunked;
}
const arrayToInput= [1, 2, 3, 4, 5, 6, 7];
const ChunkSize=3;
console.log(arrayToInput, ChunkSize);
console.log(ChunkArray(arrayToInput, ChunkSize));



















// 11. Find a Pair of Numbers that Sum to a Target Value
// Problem: Write a function that takes an array of numbers and a target number, and returns the first pair of numbers from the array that sum up to the target.

// Example:
// Input: [10, 5, 2, 7, 8, 3], 10
// Output: [2, 8]
function FindPair(Numbers, target){
  let visitedNum=[];
  let visitedLength=0;
    for (let i=0; i<Numbers.length; i++){
        let num=Numbers[i];
        let complementNum=target - num;
        let found=false;
        for(let j=0; j<visitedLength; j++){
            if (visitedNum[j]===complementNum){
                found=true;
                break;
            }
        }
        if(found){
            return [complementNum, num];
        }
        visitedNum[visitedLength]=num;
        visitedLength++;
    }
    return[];
}
const numberList=[10, 5, 2, 7, 8, 3];
const targetList=10;
console.log(numberList, targetList);
console.log(FindPair(numberList, targetList));





















// 12. Rotate an Array to the Left
// Problem: Write a function that takes an array and a number n, and rotates the array elements to the left by n positions.

// Example:
// Input: [1, 2, 3, 4, 5], 2
// Output: [3, 4, 5, 1, 2]
function RotateLeft(array, n){
    const len=array.length;
    if (len===0){
        return [];
    }
    const steps= n % len;
    const Rotate= [];
    for(let i=steps; i<len; i++){
        Rotate[Rotate.length]=array[i];
    }
    for(let i=0; i<steps; i++){
        Rotate[Rotate.length]=array[i];
    }
    return Rotate
}
const inputArr= [1, 2, 3, 4, 5];
const RotateSteps=2;
console.log(inputArr,RotateSteps);
console.log(RotateLeft(inputArr, RotateSteps));



















// 13. Find the Intersection of Two Arrays
// Problem: Write a function that takes two arrays and returns a new array containing only the elements that are common to both arrays (the intersection).

// Example:
// Input: [1, 2, 3, 4], [3, 4, 5, 6]
// Output: [3, 4]
function FindIntersection(arr1, arr2){
    const intersection=[];
    for(let i=0; i<arr1.length; i++){
        const currentNum=arr1[i];
        let FoundInArr2=false;
    for(let j=0; j<arr2.length; j++){
        /* const currentNum=arr2[j]; */
        if(arr2[j]===currentNum){
            FoundInArr2=true;
            break;
        }
    }
    if(FoundInArr2){
        let elementExists=false;
        for(let k=0; k<intersection.length; k++){
            if(intersection[k]===currentNum){
                elementExists=true;
                break;
            }
        }
        if (!elementExists){
            intersection[intersection.length]=currentNum
        }
    }
    }
    return intersection;
}
const array1=[1, 2, 3, 4];
const array2=[3, 4, 5, 6];
console.log(array1, array2);
console.log(FindIntersection(array1, array2));



















// 14. Count Character Frequency in a String
// Problem: Write a function that takes a string and returns an object representing a frequency map, where each key is a character and its value is the number of times it appears.

// Example:
// Input: "hello"
// Output: { h: 1, e: 1, l: 2, o: 1 }




















// 15. Flatten a Nested Array
// Problem: Write a function that flattens a nested array (an array containing elements that may themselves be arrays) into a single, flat array.

// Example:
// Input: [1, [2, 3], [4, [5, 6]]]
// Output: [1, 2, 3, 4, 5, 6]
function  FlattenArray(arr){
    let result=[];
    function extractElements(element){
        if(element.length===undefined || typeof element === 'string'){
            result[result.length]=element;
        }
        else{
                 for(let i=0; i<element.length; i++){
                    extractElements(element[i]);
                 }
                }
        }
        extractElements(arr)
        return result;
} 
const nestedInput= [1, [2, 3], [4, [5, 6]]];
console.log(nestedInput);
console.log(FlattenArray(nestedInput));



















// 16. Find the Longest Word in a Sentence
// Problem: Write a function that takes a sentence and returns the longest word in it. If there are multiple words with the same maximum length, return the first one that appears.

// Example:
// Input: "The quick brown fox jumped over the lazy dog"
// Output: "jumped"
function FindLongestWord(sentence){
    let longestWord="";
    let currentWord="";
    for (let i=0; i<sentence.length; i++){
        let char=sentence[i];
        if(char!==" "){
            currentWord+=char;
        }
        else{
            if(currentWord.length>longestWord.length){
                longestWord=currentWord;
            }
            currentWord="";
        }
    }
    if (currentWord.length>longestWord.length){
        longestWord=currentWord;
    }
    return longestWord;
} 
const sentenceInput= "The quick brown fox jumped over the lazy dog";
console.log(sentenceInput);
console.log(FindLongestWord(sentenceInput));




















// 17. Find the Most Frequent Element in an Array
// Problem: Write a function that takes an array of numbers or strings and returns the most frequently occurring element.

// Example:
// Input: [1, 2, 3, 2, 2, 4, 5, 2]
// Output: 2
// Input: ['a', 'b', 'c', 'a', 'b', 'a']
// Output: 'a'
function FindMostFrequent(arr){
    if(arr.length===0){
        return null;
    }
    let MostFrequentElement=arr[0];
    let maxCount=0;
    for(let i=0; i<arr.length; i++){
        let currentElement=arr[i];
        let currentCount=0;
        for(let j=0; j<arr.length; j++){
            if(arr[j]===currentElement){
                currentCount++;
            }
        }
        if(currentCount>maxCount){
            maxCount=currentCount;
            MostFrequentElement=currentElement;
        }
    }
    return MostFrequentElement;
}
const inputA= [1, 2, 3, 2, 2, 4, 5, 2];
console.log(inputA);
console.log(FindMostFrequent(inputA));
const inputB= ['a', 'b', 'c', 'a', 'b', 'a'];
console.log(inputB);
console.log(FindMostFrequent(inputB));




















// 18. Sort an Array of Objects by a Property
// Problem: You have an array of objects, where each object represents a person with a name and age. Write a function to sort the array by age in ascending order (from youngest to oldest) without using Array.prototype.sort.

// Example:
// Input: [{ name: "Alice", age: 30 }, { name: "Bob", age: 25 }, { name: "Charlie", age: 35 }]
// Output: [{ name: "Bob", age: 25 }, { name: "Alice", age: 30 }, { name: "Charlie", age: 35 }]
// Solution: (Using Bubble Sort algorithm)




















// 19. Find the First Non-Repeating Character
// Problem: Write a function that takes a string and finds the first character that does not repeat.

// Example:
// Input: "swiss"
// Output: "w"
// Input: "aabbcc"
// Output: null (or a suitable message)
function FirstNonRepeatingChar(str) {
    for(let i=0; i<str.length; i++){
        let CurrentChar=str[i];
        let repeat=false;
        for(let j=0; j<str.length; j++){
            if(i!==j && str[j]===CurrentChar){
                repeat=true;
                break;
            }
        }
        if (!repeat){
            return CurrentChar;
        }
    }
    return null;
}
const inputStr1="swiss";
console.log(inputStr1);
console.log(FirstNonRepeatingChar(inputStr1));
const inputStr2="aabbcc"
console.log(inputStr2);
console.log(FirstNonRepeatingChar(inputStr2));


















// 20. Symmetric Difference of Two Arrays
// Problem: Write a function that takes two arrays and returns a new array containing the elements that are present in one of the arrays, but not in both.

// Example:
// Input: [1, 2, 3], [3, 4, 5]
// Output: [1, 2, 4, 5]
function SymmetricDifference(arr1, arr2){
    let result=[];
    function isFounde(arr, element){
        for (let i=0; i<arr.length; i++){
            if (arr[i]===element){
                return true;
            }
        }
        return false;
    }
    for(let i=0; i<arr1.length; i++){
        let currentElement=arr1[i];
        if(!isFounde(arr2, currentElement)){
            if(!isFounde(result, currentElement)){
                result[result.length]=currentElement;
            }
        }
    }
    for(let i=0; i<arr2.length; i++){
       let currentElement=arr2[i];
        if(!isFounde(arr1, currentElement)){
            if(!isFounde(result, currentElement)){
                result[result.length]=currentElement; 
            }
        }
    }
    return result;
}
const arrayInput1=[1, 2, 3];
const arrayInput2= [3, 4, 5];
console.log(arrayInput1, arrayInput2);
console.log(SymmetricDifference(arrayInput1, arrayInput2));

