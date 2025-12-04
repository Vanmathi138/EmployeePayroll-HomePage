class EmployeePayrollData {

    get name() {
        return this._name;
    }

    set name(name) {
        let nameRegex = /^[A-Z][a-zA-Z]{2,}$/;
        if (!nameRegex.test(name)) {
            throw "Name is Incorrect! Must start with Capital & min 3 chars.";
        }
        this._name = name;
    }
    get profilePic() {
        return this._profilePic;
    }

    set profilePic(profilePic) {
        this._profilePic = profilePic;
    }

    get gender() {
        return this._gender;
    }

    set gender(gender) {
        this._gender = gender;
    }

    get department() {
        return this._department;
    }

    set department(department) {
        this._department = department;
    }
    get salary() {
        return this._salary;
    }

    set salary(salary) {
        this._salary = salary;
    }

    get notes() {
        return this._notes;
    }

    set notes(notes) {
        this._notes = notes;
    }

    get startDate() {
        return this._startDate;
    }

    set startDate(startDate) {

    if (Object.prototype.toString.call(startDate) !== "[object Date]" || isNaN(startDate)) {
        throw "Invalid Start Date!";
    }

    let now = new Date();
    now.setHours(0, 0, 0, 0);

    if (startDate > now) {
        throw "Start Date cannot be a future date!";
    }

    let diff = Math.floor((now - startDate) / (1000 * 60 * 60 * 24));

    if (diff > 30) {
        console.log(diff);
        throw "Start Date must be within 31 days!";
    }

    this._startDate = startDate;
}


    toString() {
        return `Name: ${this.name}, Gender: ${this.gender}, Department: ${this.department},
                Salary: ${this.salary}, Start Date: ${this.startDate}, Notes: ${this.notes}`;
    }
}
