//Employees
class Employee {
    constructor(name, department) {
        this.name = name;
        this.department = department;
    }

    describe() {
        return `Employee: ${this.name} works in the ${this.department} department.`;
    }
}

//Manager
class Manager extends Employee {
    constructor(name, department, teamSize) {
        super(name, department);
        this.teamSize = teamSize;
    }
    
    describe() {
        return `Manager: ${this.name} leads the ${this.department} department and manages a team of ${this.teamSize} employees.`;
    }
}    

//Company
class Company {
    constructor() {
        this.employees = [];
    }

    addEmployee(employee) {
        this.employees.push(employee);
    }

    listEmployees() {
        console.log("--- Employee List ---");

        this.employees.forEach(employee => {
            console.log(employee.describe());
        });
    }
}

//EmployeeObjects
const employee1 = new Employee("John Smith", "Sales");
const employee2 = new Employee("Layton Luke", "Marketing");

//ManagerObjects
const manager1 = new Manager("Lain Oran", "Information Technology", 8);

//CreateCompany
const company = new Company();

//Adding
company.addEmployee(employee1);
company.addEmployee(employee2);
company.addEmployee(manager1);

//Each info
company.listEmployees();
