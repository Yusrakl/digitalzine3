const posterLayer = document.getElementById('poster-bg-layer');

new p5((p) => {
  const circles = [];

  p.setup = () => {
    const canvas = p.createCanvas(window.innerWidth, window.innerHeight); 
    canvas.parent(posterLayer);

    for (let i = 0; i < 20; i++) {
      circles.push({
        x: p.random(p.width),
        y: p.random(p.height),
        size: p.random(30, 100),
        speedX: p.random(-0.3, 0.3),
        speedY: p.random(0.1, 0.6),
        color: p.random([
          [180, 200, 160],
          [255, 200, 220],
          [200, 220, 255]
        ])
      });
    }
  };

  p.windowResized = () => {
    p.resizeCanvas(window.innerWidth, window.innerHeight);
  };

  p.draw = () => {
    p.clear();
    p.noStroke();

    circles.forEach((c) => {
      c.x += c.speedX;
      c.y += c.speedY;

      if (c.y > p.height + 100) c.y = -100;

      p.fill(c.color[0], c.color[1], c.color[2], 60);
      p.circle(c.x, c.y, c.size);
    });
  };
});

const spotlightHost = document.getElementById('spotlight-section');
const spotlightLayer = document.getElementById('spotlight-layer');

let spotlightMouse = { x: -200, y: -200, inside: false };

spotlightHost.addEventListener('mouseenter', () => {
  spotlightMouse.inside = true;
});

spotlightHost.addEventListener('mouseleave', () => {
  spotlightMouse.inside = false;
});

spotlightHost.addEventListener('mousemove', (e) => {
  const box = spotlightHost.getBoundingClientRect();
  spotlightMouse.x = e.clientX - box.left;
  spotlightMouse.y = e.clientY - box.top;
});

new p5((p) => {
  p.setup = () => {
    const canvas = p.createCanvas(spotlightHost.offsetWidth, spotlightHost.offsetHeight);
    canvas.parent(spotlightLayer);
  };

  p.windowResized = () => {
    p.resizeCanvas(spotlightHost.offsetWidth, spotlightHost.offsetHeight);
  };

  p.draw = () => {
    p.clear();
    if (!spotlightMouse.inside) return;

    p.noStroke();
    p.fill(255, 245, 120, 40);
    p.circle(spotlightMouse.x, spotlightMouse.y, 140);

    p.stroke(255, 255, 255, 90);
    p.strokeWeight(1.5);
    p.noFill();
    p.circle(spotlightMouse.x, spotlightMouse.y, 170);
  };
});

const scribbleHost = document.getElementById('scribble-links-section');
const scribbleLayer = document.getElementById('scribble-links-layer');
const scribbleLinks = [...scribbleHost.querySelectorAll('.scribble-link')];
let activeLinkBox = null;

scribbleLinks.forEach((link) => {
  link.addEventListener('mouseenter', () => {
    const hostBox = scribbleHost.getBoundingClientRect();
    const linkBox = link.getBoundingClientRect();

    activeLinkBox = {
      x: linkBox.left - hostBox.left,
      y: linkBox.top - hostBox.top,
      w: linkBox.width,
      h: linkBox.height
    };
  });

  link.addEventListener('mouseleave', () => {
    activeLinkBox = null;
  });
});

new p5((p) => {
  p.setup = () => {
    const canvas = p.createCanvas(scribbleHost.offsetWidth, scribbleHost.offsetHeight);
    canvas.parent(scribbleLayer);
  };

  p.windowResized = () => {
    p.resizeCanvas(scribbleHost.offsetWidth, scribbleHost.offsetHeight);
  };

  p.draw = () => {
    p.clear();
    if (!activeLinkBox) return;

    p.noFill();
    p.stroke(255, 255, 255, 200);
    p.strokeWeight(2);

    const y = activeLinkBox.y + activeLinkBox.h + 4;
    p.beginShape();
    for (let x = activeLinkBox.x; x <= activeLinkBox.x + activeLinkBox.w; x += 8) {
      p.vertex(x, y + p.random(-2, 2));
    }
    p.endShape();
  };
});