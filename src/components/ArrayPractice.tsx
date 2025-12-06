import React from "react";

//basically these are all js method
const ArrayPractice = () => {
  const a1 = [1, 2, 3, 4, 5];
  const a2 = [6, 7, 8, 9, 10,11];
  function concatMethod(arr1: number[], arr2: number[]) {
    console.log("Merge Sort by concat method ", arr1.concat(arr2));
  }
  function spreadMethod(arr1: number[], arr2: number[]) {
    console.log(` this is by spread method ${[...arr1, ...arr2]} `);
  }
  function flatMethod(arr1: number[], arr2: number[]) {
    console.log(`This is flat method ${[arr1, arr2].flat()}`);
  }

  // Now how to do it in typescript specific

  function mergeSort(arr1: number[], arr2: number[]): number[] {
    const totalLength = arr1.length + arr2.length;
    const mergedArray = new Array(totalLength);
    let mergedIndex = 0;

    for (let i = 0; i < arr1.length; i++) {
      const currentElement = arr1[i];
      mergedArray[mergedIndex] = currentElement;
      mergedIndex++;
    }
    for (let j = 0; j < arr2.length; j++) {
      const currenElement = arr2[j];
      mergedArray[mergedIndex] = currenElement;
      mergedIndex++;
    }
    return mergedArray
    // console.log('Merged Array ', mergedArray)
  }

  concatMethod(a1, a2);
  spreadMethod(a1, a2);
  flatMethod(a1, a2);
  const merge : number[] =  mergeSort(a1, a2);
  console.log('Merged Sort', merge)


  return <div>ArrayPractice kk j nmm</div>;
};

export default ArrayPractice;
