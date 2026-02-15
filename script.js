const bezierAnimation = document.getElementById('animation-canvas');
const ctx = bezierAnimation.getContext('2d');

const picture = [
  [208,296,118,28,131,593,318,328,3.5,4],
  [30,75,148,275,297,30,370,11,3.5,6],
  [256,149,123,383,95,299,47,41,3.5,3],
  [275,264,285,402,335,2,186,449,3.5,5],
  [75,24,285,402,335,2,186,329,3.5,1]
];

const directions = new Array(5);

for (let i = 0; i < directions.length; i++) {
  directions[i] = new Array(10);
  for (let j = 0; j < directions[i].length; j++){
    directions[i][j] = 1;
  }
}

function drawSingleLine(array){
  const startX  = array[0];
  const startY  = array[1];
  const bezierCp1X = array[2];
  const bezierCp1Y = array[3];
  const bezierCp2X = array[4];
  const bezierCp2Y = array[5];
  const endX    = array[6];
  const endY    = array[7];
  const size    = array[8];
  const dash    = array[9];

  ctx.beginPath();
  ctx.strokeStyle = 'orange';
  ctx.lineWidth = size;
  ctx.setLineDash([size, dash, size, dash]);
  ctx.moveTo(startX, startY);
  ctx.bezierCurveTo(bezierCp1X, bezierCp1Y, bezierCp2X, bezierCp2Y, endX, endY);
  ctx.stroke();
}

function drawAllLines(arrOfArrs){
  ctx.clearRect(0, 0, bezierAnimation.width, bezierAnimation.height);
  arrOfArrs.forEach((el, i) => drawSingleLine(arrOfArrs[i]));
}

function modifyAllLines(pictureArray, directionsArray, arrayIndex, borderA, borderB){ 
  for (let i = 0; i < pictureArray.length; i++) {
    if (pictureArray[i][arrayIndex] > borderA) {
      directionsArray[i][arrayIndex] = -1;
    }

    if (pictureArray[i][arrayIndex] < borderB) {
      directionsArray[i][arrayIndex] = 1;
    }

    pictureArray[i][arrayIndex] += directionsArray[i][arrayIndex];
  }
}

function doTheAnimation() {
  modifyAllLines(picture,directions,0,375,1);    // bezier start point x
  // modifyAllLines(picture,directions,1,630,1); // bezier start point y
  modifyAllLines(picture,directions,2,200,100);  // bezier x-axis coordinate of the 1st control point.
  modifyAllLines(picture,directions,3,200,135);  // bezier y-axis coordinate of the 1st control point.
  modifyAllLines(picture,directions,4,200,1);    // bezier x-axis coordinate of the 2nd control point.
  modifyAllLines(picture,directions,5,200,1);    // bezier y-axis coordinate of the 2nd control point.
  modifyAllLines(picture,directions,6,375,1);    // bezier end point x
  // modifyAllLines(picture,directions,7,630,1); // bezier end point y
  // modifyAllLines(picture,directions,8,375,1); // line width
  // modifyAllLines(picture,directions,9,375,1); // dash size
  drawAllLines(picture);                         // draw picture frame
}

function animate() {
  doTheAnimation();
  requestAnimationFrame(animate);
}

requestAnimationFrame(animate);