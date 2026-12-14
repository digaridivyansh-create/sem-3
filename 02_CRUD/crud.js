
db = db.getSiblingDB("EmployeeDB");

// READ ALL
db.employees.find();

// READ ONE
db.employees.findOne({ empId: 101 });

// INSERT ONE
db.employees.insertOne({
    empId: 108,
    name: "Rohit",
    age: 23,
    department: "IT",
    salary: 30000,
    city: "Ghaziabad",
    skills: ["Python"],
    experience: 1
});

// UPDATE ONE
db.employees.updateOne(
    { empId: 108 },
    { $set: { salary: 35000 } }
);

// UPDATE MANY
db.employees.updateMany(
    { department: "IT" },
    { $inc: { salary: 1000 } }
);

// DELETE ONE
db.employees.deleteOne({ empId: 108 });

// DELETE MANY (example only)
// db.employees.deleteMany({ department: "Temporary" });

// COUNT DOCUMENTS
db.employees.countDocuments();

// DISTINCT DEPARTMENTS
db.employees.distinct("department");
