function greet() {
    var name = document.getElementById("studentName").value;
    var roll = document.getElementById("studentRoll").value;
    var branch = document.getElementById("studentBranch").value;

    alert("Welcome to SIT, " + name + "!");

    document.getElementById("displayInfo").style.display = "block";

    document.getElementById("displayInfo").innerHTML =
        "<h3>Student Information</h3>" +
        "<p><b>Name:</b> " + name + "</p>" +
        "<p><b>Roll No:</b> " + roll + "</p>" +
        "<p><b>Branch:</b> " + branch + "</p>";
}