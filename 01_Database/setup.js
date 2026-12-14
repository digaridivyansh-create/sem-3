
// ========================================
// MONGODB DATABASE AND COLLECTION SETUP
// ========================================

db = db.getSiblingDB("EmployeeDB");

// Create sample employee records
db.employees.insertMany([
    {
        empId: 101,
        name: "Rahul",
        age: 25,
        department: "IT",
        salary: 45000,
        city: "Delhi",
        skills: ["JavaScript", "MongoDB"],
        experience: 2
    },
    {
        empId: 102,
        name: "Amit",
        age: 28,
        department: "HR",
        salary: 35000,
        city: "Mumbai",
        skills: ["Communication", "Management"],
        experience: 4
    },
    {
        empId: 103,
        name: "Priya",
        age: 24,
        department: "Finance",
        salary: 50000,
        city: "Noida",
        skills: ["Excel", "SQL"],
        experience: 2
    },
    {
        empId: 104,
        name: "Sneha",
        age: 27,
        department: "IT",
        salary: 60000,
        city: "Bangalore",
        skills: ["Python", "MongoDB"],
        experience: 5
    },
    {
        empId: 105,
        name: "Karan",
        age: 30,
        department: "Marketing",
        salary: 40000,
        city: "Delhi",
        skills: ["SEO", "Marketing"],
        experience: 6
    },
    {
        empId: 106,
        name: "Anjali",
        age: 26,
        department: "IT",
        salary: 55000,
        city: "Pune",
        skills: ["Python", "Java"],
        experience: 3
    },
    {
        empId: 107,
        name: "Vikas",
        age: 29,
        department: "Finance",
        salary: 48000,
        city: "Mumbai",
        skills: ["Accounting", "Excel"],
        experience: 5
    }
]);

print("Employee database created successfully!");
print("Total employees:");
print(db.employees.countDocuments());
