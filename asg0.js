// DrawTriangle.js (c) 2012 matsuda

var ctx
var input_v1_x
var input_v1_y
var input_v2_x
var input_v2_y
var input_draw
var select_operation
var input_scalar
var input_draw_math

function draw() {
  ctx.fillStyle = "black"
  ctx.fillRect(0, 0, 400, 400);
  var v1 = new Vector3([input_v1_x.value, input_v1_y.value, 0])
  var v2 = new Vector3([input_v2_x.value, input_v2_y.value, 0])
  drawVector(v1, "red");
  drawVector(v2, "blue");
}

function drawMath() {
  draw();
  var v1 = new Vector3([input_v1_x.value, input_v1_y.value, 0]);
  var v2 = new Vector3([input_v2_x.value, input_v2_y.value, 0]);
  switch (select_operation.value) {
    case "add": // Add
      v1.add(v2);
      drawVector(v1, "green");
      break;
    case "sub": // Subtract
      v1.sub(v2);
      drawVector(v1, "green");
      break;
    case "mul": // Multiply
      v1.mul(input_scalar.value);
      v2.mul(input_scalar.value);
      drawVector(v1, "green");
      drawVector(v2, "green");
      break;
    case "div": // Divide
      v1.div(input_scalar.value);
      v2.div(input_scalar.value);
      drawVector(v1, "green");
      drawVector(v2, "green");
      break;
    case "len": // Magnitude
      console.log("Magnitude v1: " + v1.magnitude());
      console.log("Magnitude v2: " + v2.magnitude());
      break;
    case "nrm": // Normalize
      v1.normalize();
      v2.normalize();
      drawVector(v1, "green");
      drawVector(v2, "green");
      break;
    case "ang": // Angle Between
      let r = Vector3.angleBetween(v1, v2);
      console.log("Angle: " + (r * 180.0 / Math.PI))
      break;
    case "area": // Area
      let area = areaTriangle(v1, v2);
      console.log("Area: " + area)
      break;
  }
}

function drawVector(v, color) {
  ctx.beginPath();
  ctx.moveTo(200, 200);
  ctx.lineTo(200 + v.elements[0] * 20, 200 - v.elements[1] * 20);
  ctx.strokeStyle = color;
  ctx.stroke();
}

function areaTriangle(v1, v2) {
  return Vector3.cross(v1, v2).magnitude()/2.0;
}

function main() {
  // Retrieve <canvas> element
  var canvas = document.getElementById('example');  
  
  if (!canvas) { 
    console.log('Failed to retrieve the <canvas> element');
    return false;
  }

  // Get the rendering context for 2DCG
  ctx = canvas.getContext('2d');

  // Fill the canvas with black
  ctx.fillStyle = "black"
  ctx.fillRect(0, 0, 400, 400);

  input_v1_x = document.getElementById('input_v1_x');  
  if (!input_v1_x) { 
    console.log('Failed to retrieve the <input> element \'input_v1_x\'');
    return false;
  }
  input_v1_y = document.getElementById('input_v1_y');  
  if (!input_v1_y) { 
    console.log('Failed to retrieve the <input> element \'input_v1_y\'');
    return false;
  }
  input_v2_x = document.getElementById('input_v2_x');  
  if (!input_v2_x) { 
    console.log('Failed to retrieve the <input> element \'input_v2_x\'');
    return false;
  }
  input_v2_y = document.getElementById('input_v2_y');  
  if (!input_v2_y) { 
    console.log('Failed to retrieve the <input> element \'input_v2_y\'');
    return false;
  }
  input_draw = document.getElementById('input_draw');  
  if (!input_draw) { 
    console.log('Failed to retrieve the <input> element \'input_draw\'');
    return false;
  }
  select_operation = document.getElementById('select_operation');  
  if (!select_operation) { 
    console.log('Failed to retrieve the <select> element \'select_operation\'');
    return false;
  }
  input_scalar = document.getElementById('input_scalar');  
  if (!input_scalar) { 
    console.log('Failed to retrieve the <input> element \'input_scalar\'');
    return false;
  }
  input_draw_math = document.getElementById('input_draw_math');  
  if (!input_draw_math) { 
    console.log('Failed to retrieve the <input> element \'input_draw_math\'');
    return false;
  }
}
