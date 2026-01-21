/*
Mahek Patel - ICS4U0 Culminating Data Visualization
Dataset: AI Job Market Trends: https://www.kaggle.com/datasets/bismasajjad/global-ai-job-market-and-salary-trends-2025
Impacts covered: Social and economic, career pathways and industry trends.
*/

let table;
let bubbles = []
let salaryRanges;

function preload() {
  table = loadTable('AI-job-dataset.csv', 'csv', 'header');
}

function setup() {
    createCanvas(1470, 1000);
    let jobs = processData(table);
    print(jobs); //debugging
    for (let job of jobs) { // jobs returned by processData
        bubbles.push(new JobBubble(job));
    }
    let minSalary = min(bubbles.map(b => b.avgSalary));
    let maxSalary = max(bubbles.map(b => b.avgSalary));

    salaryRanges = [
        {min: minSalary, max: minSalary + (maxSalary-minSalary)/3, minX: 0, maxX: width/3},
        {min: minSalary + (maxSalary-minSalary)/3, max: minSalary + 2*(maxSalary-minSalary)/3, minX: width/3, maxX: 2*width/3},
        {min: minSalary + 2*(maxSalary-minSalary)/3, max: maxSalary, minX: 2*width/3, maxX: width}
      ];
  
    for (let b of bubbles) {
        b.setRandomPosition(salaryRanges);
    }

    countryInput = createInput("");
    countryInput.position(20, height - 200);
    countryInput.size(150);

    //let maxCount = max(bubbles.map(b => b.count));
    jobCountSlider = createSlider(704, 808, 704, 1);
    jobCountSlider.position(200, height - 200);
    jobCountSlider.size(200);

    filteredBubbles = bubbles.slice();

    bubbleSortBtn = createButton("Sort by Job Count");
    bubbleSortBtn.position(430, height - 200);
    bubbleSortBtn.mousePressed(() => {
    sortAndPlace("count");
    });

    mergeSortBtn = createButton("Sort by Salary");
    mergeSortBtn.position(580, height - 200);
    mergeSortBtn.mousePressed(() => {
    sortAndPlace("salary");
    });
}

function draw() {
    background(220);
  
    textAlign(CENTER);
    text("AI Job Market Trends", width/2, 10);
    drawLegend();
    fill(0);
    textSize(14);
    text("Search by country:", 75, height - 230);
    text("Job count threshold: " + jobCountSlider.value(), 280, height - 230);
    // apply binary search
    
    //let sortedByCount = bubbles.slice().sort((a,b) => b.count - a.count); // descending
    let threshold = Math.round(jobCountSlider.value());
    //let index = binarySearchCount(sortedByCount, threshold);
    //filteredBubbles = sortedByCount.slice(index); // only bubbles with count >= threshold
    filteredBubbles = bubbles.filter(b => b.count >= threshold);
    for (let b of filteredBubbles) {
        b.display();
        b.hoverInfo();
    }
    stroke(0);
    strokeWeight(1);
    for (let s of salaryRanges) {
        line(s.minX, 0, s.minX, height);
    }
    noStroke();

    fill(0);
    noStroke();
    textAlign(CENTER, TOP);
    textSize(16);

    let titles = ["Low Salary", "Medium Salary", "High Salary"];

    for (let i = 0; i < salaryRanges.length; i++) {
    let s = salaryRanges[i];
    let centerX = (s.minX + s.maxX) / 2;

    text(titles[i], centerX, 40);

    text(`$${Math.round(s.min).toLocaleString()} - $${Math.round(s.max).toLocaleString()}`,centerX, 55);
    }
}