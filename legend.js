function drawLegend() {
    let y = height - 120; 
    let x = 50;            
  
    textSize(12);
    noStroke();
    fill(0);

    let exp = [
      { label: "ENTRY", color: [255, 100, 150] },
      { label: "MID", color: [150, 100, 255] },
      { label: "SENIOR", color: [100, 200, 255] },
      { label: "EXECUTIVE", color: [255, 200, 0] }
    ];
  
    text("Experience:", x, y-5);
    x += 70;
  
    for (let e of exp) {
      fill(...e.color);
      circle(x, y, 20);
      fill(0);
      text(e.label, x + 45, y-5);
      x += 90;
    }
  
    x += 70;
  
    text("Workplace:", x, y-5);
    x += 65;
  
    let remote = [
      { label: "On-Site%", a: 80 },
      { label: "Hybrid", a: 150 },
      { label: "Remote", a: 255 }
    ];
  
    for (let r of remote) {
      fill(120, 120, 120, r.a);
      circle(x, y - 3, 40);
      fill(0);
      text(r.label, x, y+22);
      x += 55;
    }
  
    x += 60;
  
    text("Company size:", x, y-5);
    x += 95;
  
    let sizes = [
      { label: "S", r: 15 },
      { label: "M", r: 25 },
      { label: "L", r: 35 }
    ];
  
    for (let s of sizes) {
      noFill();
      stroke(0);
      circle(x, y - 3, s.r * 2);
      noStroke();
      fill(0);
      text(s.label, x, y - 5);
      x += 75;
    }
}