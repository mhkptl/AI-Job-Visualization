
/*
@function keyPressed
@description Handles the Enter key press to perform a linear search on all bubbles. 
Highlights any JobBubble whose dominantCountry matches the user's input.
@returns {void}
@algorithm Linear Search
*/
// linear search - highlight
function keyPressed() {
    if (keyCode === ENTER) {
      let query = countryInput.value().toLowerCase();
      for (let b of bubbles) {
        b.highlight = false; // reset all
        if (b.dominantCountry.toLowerCase() === query && query !== "") {
          b.highlight = true;
          //console.log("MATCH:", b.jobTitle, b.dominantCountry);
        }
      }
    }
  }

// binary search - job count threshold (only displays jobs with counts over the threshold)
/*
@function binarySearchCount
@description finds where the job count is greater than or equal to the target.
@param {Array<object>} arr - Array of objects with a numeric "count" property, sorted in decending order.
@param {number} target - The job count threshold to search for.
@returns {number} the index of the first object in "arr" with count >= target.
@algorithm Binary Search
*/
function binarySearchCount(arr, target) {
    let low = 0;
    let high = arr.length - 1;
    let result = arr.length;

    while (low <= high) {
        let mid = Math.floor((low + high)/2);
        if (arr[mid].count >= target) {
        result = mid;
        high = mid - 1;
        } else {
        low = mid + 1;
        }
    }
    return result;
}

// bubble sort
/*
@function bubbleSort
@description Sorts an array of objects in decending order based on their "count" property
@param {Array<object>} arr - Array of objects with a numeric "count" property.
@returns {void}
@algorithm Bubble Sort
*/
function bubbleSort(arr) {
    let n = arr.length;
    for (let i = 0; i < n; i++) {
      for (let j = 0; j < n - i - 1; j++) {
        if (arr[j].count < arr[j + 1].count) {
          let temp = arr[j];
          arr[j] = arr[j + 1];
          arr[j + 1] = temp;
        }
      }
    }
}

// merge sort
/*
@function mergeSort
@description Sorts an array of objects in decending order based on their "avgSalary" property
@param {Array<object>} arr - array of objects with with a numeric "avgSalary" property.
@returns {Array<objects} new array sorted in decending order by "avgSalary"
@algorithm Merge Sort
*/
function mergeSort(arr) {
    if (arr.length <= 1) return arr;

    let mid = Math.floor(arr.length / 2);
    let left = mergeSort(arr.slice(0, mid));
    let right = mergeSort(arr.slice(mid));

    return merge(left, right);
}

/*
@function merge
@description merges two sorted arrays of objects into one array in descending order.
@param {Array<object>} left - first sorted array of objects
@param {Array<object>} right - second sorted array of objects
@returns {Array<objects} new array containing all elements from "left" and "right"
@algorithm Merge Sort
*/
function merge(left, right) {
    let result = [];
    let i = 0, j = 0;

    while (i < left.length && j < right.length) {
        if (left[i].avgSalary > right[j].avgSalary) result.push(left[i++]);
        else result.push(right[j++]);
    }

    return result.concat(left.slice(i)).concat(right.slice(j));
}

//recursion
/*
@function placeBubblesVertically
@description Recursively positions bubbles vertically within a fixed X coordinate.
@param {Array<JobBubble>} bubbleList - Array of JobBubble objects to position.
@param {number} index - Current index in the array to position (initial call should use 0).
@param {number} minY - Top boundary for vertical placement.
@param {number} maxY - Bottom boundary for vertical placement.
@param {number} fixedX - X coordinate where all bubbles will be aligned vertically.
*/
function placeBubblesVertically(bubbleList, index, minY, maxY, fixedX) {
    if (index >= bubbleList.length) return;
    
    let spacing = (maxY - minY) / (bubbleList.length + 1);
    bubbleList[index].x = fixedX;
    bubbleList[index].y = minY + spacing * (index + 1);
  
    placeBubblesVertically(bubbleList, index + 1, minY, maxY, fixedX);
}

/*
@function sortAndPlace
@description Sorts bubbles within each salary section and vertically aligns them at a fixed X position.
@param {string} type - determines sorting critiria (count or salary) 
@param {number} fixedX - X coordinate where all bubbles will be aligned vertically.
*/
function sortAndPlace(type) {
    // Group bubbles by salary section
    for (let s of salaryRanges) {
      let sectionBubbles = bubbles.filter(b => b.x >= s.minX && b.x <= s.maxX);
  
      let fixedX = (s.minX + s.maxX) / 2;
      // Sort section
      if (type === "count") {
        bubbleSort(sectionBubbles);
        placeBubblesVertically(sectionBubbles, 0, 20, height - 200, fixedX);
      } else if (type === "salary") {
        sectionBubbles = mergeSort(sectionBubbles);
        placeBubblesVertically(sectionBubbles, 0, 20, height - 200, fixedX);
      }
    }
  }