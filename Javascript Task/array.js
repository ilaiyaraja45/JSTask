const marks=new Array(10,45,20,50);
let max = marks[0];
  for (let i = 1; i < marks.length; i++) {
    if (marks[i] > max) {
      max = marks[i];
    }
}
console.log("Highest Number:"+max);

