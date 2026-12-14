// DAY 5 - MONGODB QUERIES
db = db.getSiblingDB("EmployeeDB");

// 1. Insert a new employee
db.employees.insertOne({
    empId: 109,
    name: "Neha",
    age: 25,
    department: "IT",
    salary: 42000,
    city: "Ghaziabad",
    skills: ["Python", "MongoDB"],
    experience: 2
});

// 2. Update employee salary
db.employees.updateOne(
    { empId: 109 },
    { $set: { salary: 45000 } }
);

// 3. Increase salary
db.employees.updateOne(
    { empId: 109 },
    { $inc: { salary: 2000 } }
);

// 4. Update multiple employees
db.employees.updateMany(
    { department: "IT" },
    { $set: { status: "Active" } }
);

// 5. Find employees with Python skills
db.employees.find({
    skills: "Python"
});

// 6. Find employee using regular expression
db.employees.find({
    name: { $regex: "^N", $options: "i" }
});

// 7. Create employee ID index
db.employees.createIndex(
    { empId: 1 },
    { unique: true }
);

// 8. View indexes
db.employees.getIndexes();

// 9. Delete one employee
db.employees.deleteOne({
    empId: 109
});

// 10. Final employee count
db.employees.countDocuments();
