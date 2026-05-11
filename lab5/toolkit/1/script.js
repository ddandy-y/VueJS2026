import * as PIXI from 'pixi.js';

const app = new PIXI.Application({
  width: 800,
  height: 800,
  backgroundColor: "white",
});

document.getElementById('pixi-container').appendChild(app.view);

const rectangle = new PIXI.Graphics();
rectangle.beginFill("blue");
rectangle.drawRect(-80, -40, 160, 80);
rectangle.endFill();
rectangle.x = app.screen.width / 2;
rectangle.y = app.screen.height / 2;
app.stage.addChild(rectangle);

app.ticker.add(() => {
  rectangle.rotation += 0.02;
});