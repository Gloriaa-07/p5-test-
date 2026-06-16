let baseWidth = 1920;
let baseHeight = 1080;

function setup() {

  const container = document.getElementById("p5-container");

  const canvas = createCanvas(
    container.offsetWidth,
    container.offsetHeight
  );

  canvas.parent("p5-container");

  pixelDensity(1);
  noLoop();
}

function windowResized() {

  const container = document.getElementById("p5-container");

  resizeCanvas(
    container.offsetWidth,
    container.offsetHeight
  );

  redraw();
}

function draw() {

  randomSeed(12);
  noiseSeed(12);

  background("#ffffff");

  const cols = 10;
  const rows = 2;

  const cw = width / cols;
  const rh = height / rows;

  const red = "#e5232a";
  const deepRed = "#a90034";
  const darkRed = "#78001f";
  const orange = "#fb8624";
  const yellow = "#f6bd22";
  const brown = "#9a6740";
  const clay = "#b06f3f";

  function poly(col, pts) {
    fill(col);
    noStroke();

    beginShape();

    for (const p of pts) {
      vertex(p[0], p[1]);
    }

    endShape(CLOSE);
  }

  function cell(c, r, bg, layers) {

    const x = c * cw;
    const y = r * rh;

    poly(bg, [
      [x, y],
      [x + cw, y],
      [x + cw, y + rh],
      [x, y + rh]
    ]);

    for (const layer of layers) {

      poly(
        layer[0],
        layer[1].map(p => [
          x + p[0] * cw,
          y + p[1] * rh
        ])
      );

    }
  }

  // ----- JE CELLS HIER PLAKKEN -----
  // Gebruik exact dezelfde cell() calls
  // uit je originele code.
  // ----------------------------------

  cell(0, 0, red, [
    [yellow, [[0,0],[0,1],[1,1]]]
  ]);

  cell(0, 1, brown, [
    [deepRed, [[0,0],[1,0],[0.55,1]]],
    [clay, [[0,0],[0.55,1],[0,1]]]
  ]);

  // ...
  // PLAK HIER DE REST VAN JE CELL-CODE
  // ...

  stroke(0,35);
  strokeWeight(2);
  line(0,rh,width,rh);

  addPrintTexture();
}

function addPrintTexture() {

  loadPixels();

  for (let y = 0; y < height; y++) {

    for (let x = 0; x < width; x++) {

      const i = 4 * (x + y * width);

      const n = noise(
        x * 0.018,
        y * 0.018
      );

      const grain =
        random(-18,14) +
        map(n,0,1,-10,10);

      pixels[i] =
        constrain(pixels[i] + grain,0,255);

      pixels[i+1] =
        constrain(pixels[i+1] + grain,0,255);

      pixels[i+2] =
        constrain(pixels[i+2] + grain,0,255);
    }
  }

  updatePixels();

  noStroke();

  for(let i=0;i<12000;i++){
    fill(255, random(5,18));
    circle(
      random(width),
      random(height),
      random(0.4,1.6)
    );
  }

  for(let i=0;i<8000;i++){
    fill(0, random(3,10));
    circle(
      random(width),
      random(height),
      random(0.35,1.1)
    );
  }

  blendMode(MULTIPLY);

  for(let i=0;i<250;i++){
    fill(110,70,35,random(2,7));
    rect(
      random(width),
      random(height),
      random(30,180),
      random(1,4)
    );
  }

  blendMode(BLEND);
}