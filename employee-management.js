const readline = require('readline');

class EmployeeManagementSystem {
    constructor() {
        this.employees = [];
        this.rl = readline.createInterface({
            input: process.stdin,
            output: process.stdout
        });
    }

    // Display the main menu
    displayMenu() {
        console.log('\n=== Employee Management System ===');
        console.log('1. Add a new employee');
        console.log('2. List all employees');
        console.log('3. Remove an employee by ID');
        console.log('4. Search for an employee');
        console.log('5. Exit');
        console.log('===================================');
    }

    // Start the application
    start() {
        console.log('Welcome to the Employee Management System!');
        this.displayMenu();
        this.rl.question('Please choose an option (1-5): ', (answer) => {
            this.handleMenuSelection(answer);
        });
    }

    // Handle menu selection
    handleMenuSelection(option) {
        switch (option) {
            case '1':
                this.addEmployee();
                break;
            case '2':
                this.listEmployees();
                break;
            case '3':
                this.removeEmployee();
                break;
            case '4':
                this.searchEmployee();
                break;
            case '5':
                console.log('Thank you for using the Employee Management System. Goodbye!');
                this.rl.close();
                return;
            default:
                console.log('Invalid option. Please try again.');
                this.displayMenu();
                this.rl.question('Please choose an option (1-5): ', (answer) => {
                    this.handleMenuSelection(answer);
                });
        }
    }

    // Add a new employee
    addEmployee() {
        this.rl.question('Enter employee name: ', (name) => {
            this.rl.question('Enter employee ID: ', (id) => {
                // Check if ID already exists
                if (this.employees.some(emp => emp.id === id)) {
                    console.log('An employee with this ID already exists. Please use a unique ID.');
                    this.returnToMenu();
                    return;
                }

                const employee = { name, id };
                this.employees.push(employee);
                console.log(`Employee ${name} with ID ${id} has been added successfully.`);
                this.returnToMenu();
            });
        });
    }

    // List all employees
    listEmployees() {
        if (this.employees.length === 0) {
            console.log('No employees found.');
        } else {
            console.log('\n=== Employee List ===');
            this.employees.forEach((employee, index) => {
                console.log(`${index + 1}. Name: ${employee.name}, ID: ${employee.id}`);
            });
        }
        this.returnToMenu();
    }

    // Remove an employee by ID
    removeEmployee() {
        this.rl.question('Enter the employee ID to remove: ', (id) => {
            const index = this.employees.findIndex(emp => emp.id === id);
            if (index === -1) {
                console.log(`No employee found with ID: ${id}`);
            } else {
                const removedEmployee = this.employees.splice(index, 1)[0];
                console.log(`Employee ${removedEmployee.name} with ID ${id} has been removed successfully.`);
            }
            this.returnToMenu();
        });
    }

    // Search for an employee by name or ID
    searchEmployee() {
        this.rl.question('Enter name or ID to search: ', (query) => {
            const results = this.employees.filter(emp => 
                emp.name.toLowerCase().includes(query.toLowerCase()) || 
                emp.id.includes(query)
            );
            
            if (results.length === 0) {
                console.log('No employees found matching your search.');
            } else {
                console.log('\n=== Search Results ===');
                results.forEach((employee, index) => {
                    console.log(`${index + 1}. Name: ${employee.name}, ID: ${employee.id}`);
                });
            }
            this.returnToMenu();
        });
    }

    // Return to the main menu
    returnToMenu() {
        setTimeout(() => {
            this.displayMenu();
            this.rl.question('Please choose an option (1-5): ', (answer) => {
                this.handleMenuSelection(answer);
            });
        }, 1000);
    }
}

// Create and start the application
const ems = new EmployeeManagementSystem();
ems.start();