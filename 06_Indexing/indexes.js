
db = db.getSiblingDB("EmployeeDB");

// Create index
db.employees.createIndex({ empId: 1 });

// Unique index
db.employees.createIndex(
    { email: 1 },
    { unique: true }
);

// Compound index
db.employees.createIndex({
    department: 1,
    salary: -1
});

// View indexes
db.employees.getIndexes();

// Explain query performance
db.employees.find({
    empId: 101
}).explain("executionStats");
