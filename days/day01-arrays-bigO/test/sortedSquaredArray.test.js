const { sortedSquaredArray } = require('../src/sortedSquaredArray');

describe('sortedSquaredArray', () => {
  test('mixed negatives and positives', () => {
    expect(sortedSquaredArray([-4,-1,0,3,10])).toEqual([0,1,9,16,100]);
  });

  test('all negatives', () => {
    expect(sortedSquaredArray([-7,-5,-3,-1])).toEqual([1,9,25,49]);
  });

  test('all positives', () => {
    expect(sortedSquaredArray([0,1,2,3])).toEqual([0,1,4,9]);
  });

  test('single element', () => {
    expect(sortedSquaredArray([-2])).toEqual([4]);
  });

  test('duplicates', () => {
    expect(sortedSquaredArray([-2,-2,0,2,2])).toEqual([0,4,4,4,4]);
  });
});
