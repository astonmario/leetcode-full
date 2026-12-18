// 860. 柠檬水找零 — reference solution
var lemonadeChange = function (bills) {
  let five = 0, ten = 0;
  for (const b of bills) {
    if (b === 5) five++;
    else if (b === 10) {
      if (five === 0) return false;
      five--; ten++;
    } else {                              // 20
      if (ten > 0 && five > 0) { ten--; five--; }
      else if (five >= 3) { five -= 3; }
      else return false;
    }
  }
  return true;
}
