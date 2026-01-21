/*
@class VisualObject
@description Base class for all visual elements. Provides basic properties for position 
and a default display method which draws a point (can be overridden by subclasses).
@property {number} x - The x-coordinate of the object on the canvas.
@property {number} y - The y-coordinate of the object on the canvas.
*/
class VisualObject {
    constructor(x, y) {
        this.x = x;
        this.y = y;
    }

    display() {
        // something that will be overridden
        stroke(0);
        point(this.x, this.y); // dot to recognize any object (especiially useful when numbers are too small and the object seems to not appear?)
    }
}

/*
@class Bubble
@extends VisualObject
@description Adds a size property and a simple circular display. Can be extended for more complex bubbles.
@property {number} r - Radius of the bubble.
*/
class Bubble extends VisualObject {
    constructor(x, y, r){
        super(x, y);
        this.r = r;
    }

    display() {
        super.display(); // inheritance
        // base bubble display
        stroke(0);
        circle(this.x, this.y, this.r * 2);
    }

    getColor() {
        return [180, 180, 180];
    }
}

/** 
@class JobBubble
@extends Bubble
@description Class representing a job-specific bubble, inherits from Bubble.
@property {string} jobTitle - Title of the job.
@property {number} avgSalary - Average salary for the job.
@property {string} dominantCountry - Most common country for the job.
@property {string} dominantSize - Most common company size for the job ('S', 'M', 'L').
@property {string} dominantExp - Experience level ('EN', 'MI', 'SE', 'EX').
@property {string} dominantType - Employment type ('FT', 'PT', etc.).
@property {number} count - Number of entries for the job.
@property {number} dominantRemote - Most common remote ratio (0, 50, 100).
@property {boolean} highlight - Whether the bubble is highlighted (for search).
*/
class JobBubble extends Bubble {
    constructor(data) {
      super(0, 0, 20);
  
      this.jobTitle = data.jobTitle;
      this.avgSalary = data.avgSalary;
      this.dominantCountry = data.dominantCountry;
      this.dominantSize = data.dominantSize; // S, M, L
      this.dominantExp = data.dominantExp;   // EN, MI, SE, EX
      this.dominantType = data.dominantType; // FT, PT, etc
      this.count = data.count;
      this.dominantRemote = data.dominantRemote; // 0,50,100
  
      // Bubble size based on company size
      this.r = this.getRadius();
      this.color = this.getColor();
  
      // Highlight when searching
      this.highlight = false;
    }
  
    // Map company size to radius
    getRadius() {
        if (this.dominantSize === "S") return 15;
        else if (this.dominantSize === "M") return 25;
        else if (this.dominantSize === "L") return 35;
        else return 20;
    }
  
    // Map experience to a color
    getColor() {
        if (this.dominantExp === "EN") return [255, 100, 150]; // pink
        else if (this.dominantExp === "MI") return [150, 100, 255]; // purple
        else if (this.dominantExp === "SE") return [100, 200, 255]; // blue
        else if (this.dominantExp === "EX") return [255, 200, 0]; // gold
        else return [200, 200, 200]; // fallback gray
    }
  
    setRandomPosition(sections) {
        let section = sections.find(s => this.avgSalary >= s.min && this.avgSalary <= s.max);
        if (!section) section = sections[sections.length - 1]; // fallback

        this.x = random(section.minX + this.r, section.maxX - this.r);
        this.y = random(50 + this.r, height - 250 - this.r); // leave top/bottom margin
    }
   
    // Display bubble
    display() {
        let [r, g, b] = this.getColor();
  
        // Set opacity based on remote ratio
        let alpha;
        if (this.dominantRemote === 0) alpha = 80;      // translucent
        else if (this.dominantRemote === 50) alpha = 150;
        else alpha = 255;                               // fully opaque
    
        stroke(0);
        strokeWeight(1);
    
        // Highlight override
        if (this.highlight) {
            fill(255, 125, 74, 255); // bright highlight
            strokeWeight(2);
        } else {
            fill(r, g, b, alpha);
        }
    
        circle(this.x, this.y, this.r * 2);
    }
  
    // Hover info tooltip
    hoverInfo() {
      if (dist(mouseX, mouseY, this.x, this.y) < this.r) {
        noStroke();
        fill(50, 50, 50, 220);
        rect(mouseX + 10, mouseY - 35, 175, 110, 5);
  
        fill(255);
        textSize(12);
        textAlign(LEFT);
        text(
          `Job: ${this.jobTitle}\nCount: ${this.count}\nSalary: $${Math.round(this.avgSalary)}\nCountry: ${this.dominantCountry}\nSize: ${this.dominantSize}\nRemote: ${this.dominantRemote}%`,
          mouseX + 15,
          mouseY - 25
        );
      }
    }
}