import { shuffle } from '../src/Shuffle.js';
import { expect } from 'chai';

describe('shuffle', () => {

  it('should rearrange array indexes', () => {

    //original array
    const original = [1, 2, 3, 4];
    const shuffled = shuffle([...original]);
    
    // Check that the shuffled array has the same elements
    expect(shuffled).to.have.members(original);
    expect(shuffled).to.not.eql(original);

  });
  
});
