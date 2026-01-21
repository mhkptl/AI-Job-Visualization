/**
@function processData
@description Processes a CSV table of job data and organizes it into a structured job map.
@param {p5.Table} table - The loaded CSV table containing job data with headers
@returns {Array<Object>} An array of job objects created by buildJobs().
*/
function processData(table) {
    let jobMap = {};
  
    for (let r = 0; r < table.getRowCount(); r++) {
      let job = table.getString(r, "job_title");
      let salary = Number(table.getString(r, "salary_usd"));
      let country = table.getString(r, "company_location");
      let size = table.getString(r, "company_size");
      let exp = table.getString(r, "experience_level");
      let remote = table.getNum(r, "remote_ratio");
      let type = table.getString(r, "employment_type");
  
      if (!jobMap[job]) {
        jobMap[job] = {
          jobTitle: job,
          salaries: [],
          countries: {},
          sizes: {},
          exps: {},
          remotes: [],
          types: {},
        };
      }
  
      jobMap[job].salaries.push(salary);
      jobMap[job].remotes.push(remote);
  
      jobMap[job].countries[country] = (jobMap[job].countries[country] || 0) + 1;
      jobMap[job].sizes[size] = (jobMap[job].sizes[size] || 0) + 1;
      jobMap[job].exps[exp] = (jobMap[job].exps[exp] || 0) + 1;
      jobMap[job].types[type] = (jobMap[job].types[type] || 0) + 1;
    }
  
    return buildJobs(jobMap);
}

/**
@function buildJobs
@description Converts a job map into an array of job summary objects.
@param {Object} jobMap - An object mapping job titles to aggregated job data.
@returns {Array<Object>} An array of job summary objects.
*/
function buildJobs(jobMap) {
    let jobs = [];

    for (let job in jobMap) {
        let data = jobMap[job];

        jobs.push({
        jobTitle: job,
        avgSalary: average(data.salaries),
        dominantRemote: mostCommonValue(data.remotes),
        dominantCountry: mostCommon(data.countries),
        dominantSize: mostCommon(data.sizes),
        dominantExp: mostCommon(data.exps),
        dominantType: mostCommon(data.types),
        count: data.salaries.length
        });
    }

    return jobs;
}
  
function average(arr) {
    let sum = 0;
    for (let v of arr) sum += v;
    return sum / arr.length;
}

function mostCommon(obj) {
    let max = -1;
    let best = null;

    for (let key in obj) {
        if (obj[key] > max) {
        max = obj[key];
        best = key;
        }
    }

    return best;
}

function mostCommonValue(arr) {
    let counts = {};
    for (let val of arr) {
        counts[val] = (counts[val] || 0) + 1;
    }
    let max = -1;
    let mode = null;
    for (let val in counts) {
        if (counts[val] > max) {
        max = counts[val];
        mode = val;
        }
    }
    return Number(mode); // convert back to number if needed
}