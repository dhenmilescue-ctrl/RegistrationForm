function submitRegistration() {
  let studentId = document.getElementById("studentId").value.trim();
  let fullName = document.getElementById("fullName").value.trim();
  let course = document.getElementById("course").value.trim();

  let payment = document.getElementById("payment").value;

  let yearIds = ["year1", "year2", "year3", "year4"];
  let yearLevel = "";
  for (let i = 0; i < yearIds.length; i++) {
    let radio = document.getElementById(yearIds[i]);
    if (radio.checked) {
      yearLevel = radio.value;
    }
  }

  let enrollIds = ["regular", "irregular"];
  let enrollType = "";
  for (let i = 0; i < enrollIds.length; i++) {
    let radio = document.getElementById(enrollIds[i]);
    if (radio.checked) {
      enrollType = radio.value;
    }
  }

  let subjectIds = ["sub1", "sub2", "sub3", "sub4", "sub5"];
  let subjects = [];
  let unitsPerSubjects = 3;
  for (let i = 0; i < subjectIds.length; i++) {
    let box = document.getElementById(subjectIds[i]);
    if (box.checked) {
      subjects.push(box.value);
    }
  }

  let totalUnits = subjects.length * unitsPerSubjects;

  let summary = document.getElementById("summary");
  summary.hidden = false;

  if (
    studentId === "" ||
    fullName === "" ||
    course === "" ||
    yearLevel === "" ||
    enrollType === "" ||
    subjects.length === 0 ||
    payment === ""
  ) {
    summary.className = "error";
    summary.innerHTML =
      "Please complete all fields: enter your details, choose year level, choose enrollment type, choose subjects, and choose mode of payment";
    return;
  }

  summary.className = "";
  summary.innerHTML =
    "<strong>Registration Summary</strong><br>" +
    "1. Student ID: " +
    studentId +
    "<br>" +
    "2. Full Name: " +
    fullName +
    "<br>" +
    "3. Course: " +
    course +
    "<br>" +
    "4. Year Level: " +
    yearLevel +
    "<br>" +
    "5. Enrollment Type: " +
    enrollType +
    "<br>" +
    "6. Selected Subjects: " +
    subjects.join(", ") +
    "<br>" +
    "7. Total Number of Selected Subjects: " +
    subjects.length +
    "<br>" +
    "8. Total Number of Units: " +
    totalUnits +
    "<br>" +
    "9. Mode of Payment: " +
    payment;
}
