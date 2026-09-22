document.getElementById("gradeForm").addEventListener("submit", function(e){

    e.preventDefault();

    let name = document.getElementById("name").value.trim();

    let js = document.getElementById("js").value.trim();
    let cc = document.getElementById("cc").value.trim();
    let cn = document.getElementById("cn").value.trim();
    let uied = document.getElementById("uied").value.trim();

    let result = document.getElementById("result");

    if(name===""){
        result.innerHTML="<p class='error'>Please enter student name.</p>";
        return;
    }

    if(js==="" || cc==="" || cn==="" || uied===""){
        result.innerHTML="<p class='error'>Please enter marks for all subjects.</p>";
        return;
    }

    js=Number(js);
    cc=Number(cc);
    cn=Number(cn);
    uied=Number(uied);

    if(js<0 || js>100 || cc<0 || cc>100 || cn<0 || cn>100 || uied<0 || uied>100){
        result.innerHTML="<p class='error'>Marks must be between 0 and 100.</p>";
        return;
    }

    let total = js + cc + cn + uied;
    let percentage = total / 4;

    let grade;

    if(percentage>=90)
        grade="A+";
    else if(percentage>=80)
        grade="A";
    else if(percentage>=70)
        grade="B";
    else if(percentage>=60)
        grade="C";
    else if(percentage>=50)
        grade="D";
    else
        grade="F";

    let status;
    let statusClass;

    if(js>=35 && cc>=35 && cn>=35 && uied>=35){
        status="PASS";
        statusClass="success";
    }
    else{
        status="FAIL";
        statusClass="fail";
    }

    result.innerHTML=`
        <h3>Result</h3>
        <hr><br>

        <strong>Student Name:</strong> ${name}<br>
        <strong>JavaScript:</strong> ${js}<br>
        <strong>Compiler Construction:</strong> ${cc}<br>
        <strong>Computer Networks:</strong> ${cn}<br>
        <strong>UIED:</strong> ${uied}<br><br>

        <strong>Total Marks:</strong> ${total} / 400<br>
        <strong>Percentage:</strong> ${percentage.toFixed(2)}%<br>
        <strong>Grade:</strong> ${grade}<br>
        <strong>Status:</strong> <span class="${statusClass}">${status}</span>
    `;
});