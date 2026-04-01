function checkEligibility() {
    let name = document.getElementById("name").value;
    let cgpa = parseFloat(document.getElementById("cgpa").value);
    let tenth = parseFloat(document.getElementById("tenth").value);
    let twelfth = parseFloat(document.getElementById("twelfth").value);
    let skills = document.getElementById("skills").value.toLowerCase();
    let backlogs = parseInt(document.getElementById("backlogs").value);

    let result = document.getElementById("result");
    let companies = document.getElementById("companies");
    let progress = document.getElementById("progress");
    let suggestions = document.getElementById("suggestions");

    let score = 0;
    let missingSkills = [];

    if (cgpa >= 7) score += 25;
    else missingSkills.push("Improve CGPA to 7+");

    if (tenth >= 70) score += 25;
    else missingSkills.push("Improve 10th percentage");

    if (twelfth >= 70) score += 25;
    else missingSkills.push("Improve 12th percentage");

    if (skills.includes("java") || skills.includes("python") || skills.includes("c") || skills.includes("javascript")) {
        score += 15;
    } else {
        missingSkills.push("Learn programming (Java/Python/C/JS)");
    }

    if (backlogs == 0) score += 10;
    else missingSkills.push("Clear all backlogs");

    // Progress Bar
    progress.style.width = score + "%";
    progress.innerHTML = score + "% Eligible";

    // Eligibility Result
    if (score >= 60) {
        result.innerHTML = name + " is Eligible for Placements";
        result.style.color = "green";
    } else {
        result.innerHTML = name + " is Not Eligible for Placements";
        result.style.color = "red";
    }

    // Company Predictor
    let companyList = "Eligible Companies: ";
    if (cgpa >= 6.5) companyList += "TCS ";
    if (cgpa >= 7) companyList += "Infosys ";
    if (cgpa >= 6) companyList += "Wipro ";
    if (cgpa >= 7.5) companyList += "Accenture ";

    companies.innerHTML = companyList;

    // Suggestions
    if (missingSkills.length > 0) {
        suggestions.innerHTML = "<b>Suggestions:<b><br>- " + missingSkills.join("<br>- ");
        suggestions.style.color = "orange";
    } else {
        suggestions.innerHTML = "Great! You meet all requirements 🎉";
        suggestions.style.color = "green";
    }
}