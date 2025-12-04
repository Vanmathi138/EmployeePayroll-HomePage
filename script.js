document.querySelector(".submit-btn").addEventListener("click", function (event) {
    event.preventDefault();

    try {
        let employee = new EmployeePayrollData();

        employee.name = document.getElementById("name").value;

        let profilePicValue = document.querySelector("input[name='profile']:checked");
        if (profilePicValue) employee.profilePic = profilePicValue.value;

        let genderValue = document.querySelector("input[name='gender']:checked");
        if (genderValue) employee.gender = genderValue.value;

        let departmentValues = [];
        document.querySelectorAll("input[type='checkbox']:checked").forEach(item => {
            departmentValues.push(item.value);
        });
        employee.department = departmentValues;

        employee.salary = document.getElementById("salary").value;

        employee.notes = document.getElementById("notes").value;

        let day = parseInt(document.getElementById("day").value);
        let month = document.getElementById("month").value;
        let year = parseInt(document.getElementById("year").value);

        let monthIndex = new Date(Date.parse(month + " 1, 2020")).getMonth();

        let startDate = new Date(year, monthIndex, day);
        employee.startDate = startDate;


        alert("Employee Data Added Successfully!\n\n" + employee.toString());
        console.log(employee);

    } catch (error) {
        alert("Error : " + error);
    }
});
