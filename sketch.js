let ship;
let angle = 0;
let rotationSpeed = 0.08;

function setup() {
  createCanvas(800, 600);
  ship = new Spaceship(width / 2, height / 2);
}

function draw() {
  background(0);

  // Desenha estrelas no fundo
  drawStars();

  // Atualiza e desenha a nave
  ship.update();
  ship.display();
}

function drawStars() {
  // Estrelas aleatórias (estilo Asteroids)
  stroke(255);
  strokeWeight(1);

  // Usa um seed fixo para manter as estrelas consistentes
  randomSeed(42);
  for (let i = 0; i < 50; i++) {
    let x = random(width);
    let y = random(height);
    let brightness = random(100, 255);
    stroke(brightness);
    point(x, y);
  }
}

class Spaceship {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.angle = -PI / 2; // Começa apontando para cima
    this.size = 20;
  }

  update() {
    // Rotação com as setas do teclado
    if (keyIsDown(LEFT_ARROW)) {
      this.angle -= rotationSpeed;
    }
    if (keyIsDown(RIGHT_ARROW)) {
      this.angle += rotationSpeed;
    }
  }

  display() {
    push();
    translate(this.x, this.y);
    rotate(this.angle);

    // Desenha a nave no estilo Asteroids
    stroke(255);
    strokeWeight(1.5);
    noFill();

    // Corpo principal da nave (triângulo)
    beginShape();
    vertex(0, -this.size);           // Ponta da nave
    vertex(-this.size * 0.7, this.size * 0.8);  // Esquerda
    vertex(0, this.size * 0.5);      // Centro traseiro
    vertex(this.size * 0.7, this.size * 0.8);   // Direita
    endShape(CLOSE);

    // Detalhes da nave (linhas internas no estilo original)
    // Linha central
    line(0, -this.size, 0, this.size * 0.5);

    // Linhas laterais (detalhes do design clássico)
    line(-this.size * 0.3, -this.size * 0.3, -this.size * 0.7, this.size * 0.8);
    line(this.size * 0.3, -this.size * 0.3, this.size * 0.7, this.size * 0.8);

    // Pequena linha na base
    line(-this.size * 0.4, this.size * 0.8, this.size * 0.4, this.size * 0.8);

    pop();
  }
}

function keyPressed() {
  // Previne que as setas rolem a página
  if (keyCode === LEFT_ARROW || keyCode === RIGHT_ARROW ||
    keyCode === UP_ARROW || keyCode === DOWN_ARROW) {
    return false;
  }
}