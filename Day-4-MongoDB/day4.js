// DAY 4 - MONGODB QUERIES
db = db.getSiblingDB("EmployeeDB");

// 1. Find all employees
db.employees.find();

// 2. Find IT department employees
db.employees.find({ department: "IT" });

// 3. Find employees with salary greater than 40000
db.employees.find({ salary: { $gt: 40000 } });

// 4. Find employees between age 25 and 30
db.employees.find({
    age: { $gte: 25, $lte: 30 }
});

// 5. Find employees from Delhi or Mumbai
db.employees.find({
    city: { $in: ["Delhi", "Mumbai"] }
});

// 6. Sort employees by salary
db.employees.find().sort({ salary: -1 });

// 7. Display only name and salary
db.employees.find(
    {},
    { name: 1, salary: 1, _id: 0 }
);

// 8. Display first 3 employees
db.employees.find().limit(3);

// 9. Count total employees
db.employees.countDocuments();

// 10. Find distinct departments
db.employees.distinct("department");
