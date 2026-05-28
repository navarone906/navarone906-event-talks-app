const fs = require('fs');
const path = require('path');

const talksDataPath = path.join(__dirname, 'src', 'talksData.js');
const scheduleLogicPath = path.join(__dirname, 'src', 'schedule.js');
const stylePath = path.join(__dirname, 'src', 'style.css');
const scriptPath = path.join(__dirname, 'src', 'script.js');
const outputPath = path.join(__dirname, 'index.html');

const talksData = fs.readFileSync(talksDataPath, 'utf8');
const scheduleLogic = fs.readFileSync(scheduleLogicPath, 'utf8');
const styles = fs.readFileSync(stylePath, 'utf8');
const script = fs.readFileSync(scriptPath, 'utf8');

const htmlContent = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Technical Talks Event Schedule</title>
    <style>
        ${styles}
    </style>
</head>
<body>
    <div class="container">
        <h1>Technical Talks Event Schedule</h1>

        <div class="search-container">
            <input type="text" id="category-search" placeholder="Search by category (e.g., Web Development, Backend)">
        </div>

        <ul id="schedule-list" class="schedule-list">
            <!-- Schedule items will be rendered here by JavaScript -->
        </ul>
    </div>

    <script>
        ${talksData}
        ${scheduleLogic}
        ${script}
    </script>
</body>
</html>
`;

fs.writeFileSync(outputPath, htmlContent, 'utf8');
console.log(`Successfully generated ${outputPath}`);

// Clean up src folder after generating the website
fs.unlinkSync(talksDataPath);
fs.unlinkSync(scheduleLogicPath);
fs.unlinkSync(stylePath);
fs.unlinkSync(scriptPath);
fs.rmdirSync(path.join(__dirname, 'src'));

console.log('Cleaned up src folder.');
