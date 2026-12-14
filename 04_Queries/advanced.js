
db = db.getSiblingDB("EmployeeDB");

// SORT ASCENDING
db.employees.find().sort({ salary: 1 });

// SORT DESCENDING
db.employees.find().sort({ salary: -1 });

// LIMIT
db.employees.find().limit(3);

// SKIP
db.employees.find().skip(2);

// PROJECTION
db.employees.find(
    {},
    { name: 1, salary: 1, _id: 0 }
);

// REGEX
db.employees.find({
    name: { $regex: "^A", $options: "i" }
});

// COMBINED QUERY
db.employees.find({
    department: "IT",
    salary: { $gte: 45000 }
}).sort({ salary: -1 }).limit(5);

// ARRAY SEARCH
db.employees.find({
    skills: "Python"
});
