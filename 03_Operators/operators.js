
db = db.getSiblingDB("EmployeeDB");

// Comparison operators
db.employees.find({ salary: { $gt: 40000 } });
db.employees.find({ salary: { $lt: 50000 } });
db.employees.find({ salary: { $gte: 45000 } });
db.employees.find({ salary: { $lte: 50000 } });
db.employees.find({ salary: { $ne: 45000 } });
db.employees.find({ department: { $in: ["IT", "HR"] } });
db.employees.find({ department: { $nin: ["HR"] } });

// Logical operators
db.employees.find({
    $and: [
        { age: { $gt: 24 } },
        { salary: { $gt: 40000 } }
    ]
});

db.employees.find({
    $or: [
        { city: "Delhi" },
        { city: "Mumbai" }
    ]
});

db.employees.find({
    $nor: [
        { department: "HR" },
        { salary: { $lt: 40000 } }
    ]
});

// Element operators
db.employees.find({ skills: { $exists: true } });

// Array operators
db.employees.find({ skills: { $in: ["Python"] } });
db.employees.find({ skills: { $all: ["Python", "MongoDB"] } });

// Update operators
db.employees.updateOne(
    { empId: 101 },
    { $set: { city: "Ghaziabad" } }
);

db.employees.updateOne(
    { empId: 101 },
    { $inc: { salary: 2000 } }
);
