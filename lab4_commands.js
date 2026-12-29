// Lab 4: MongoDB - Count, Sort, Limit, Skip, Aggregate
// Run in mongosh:  load("lab4_commands.js")
db.createCollection("person")
db.createCollection("emp")
printjson(db.getCollectionNames())

db.person.insertMany([
  {id: 1, StudentName: "shweta",   Hobbies: "badminton", AccBal: 100},
  {id: 2, StudentName: "shweta",   Hobbies: "badminton", AccBal: 900},
  {id: 3, StudentName: "shreya",   Hobbies: "hockey",    AccBal: 500},
  {id: 4, StudentName: "rakshita", Hobbies: "cricket",   AccBal: 300},
  {id: 5, StudentName: "soumya",   Hobbies: "kabbaddi",  AccBal: 700},
  {id: 6, StudentName: "sandeep",  Hobbies: "hockey",    AccBal: 200},
  {id: 7, StudentName: "ratna",    Hobbies: "hockey",    AccBal: 400},
  {id: 8, StudentName: "tana",     Hobbies: "hockey",    AccBal: 600},
  {id: 9, StudentName: "tana",     Hobbies: "hockey",    AccBal: 800}
])

db.person.find().pretty()

// Update
db.person.updateOne({id: 2}, {$set: {Hobbies: "volleyball"}})
db.person.updateOne({id: 3}, {$set: {location: "delhi"}})
db.person.find().pretty()

// Count  (expected: 9 and 5)
db.person.countDocuments()
db.person.countDocuments({Hobbies: "hockey"})

// Limit
db.person.find({Hobbies: "hockey"}).limit(5).pretty()

// Sort (descending by id)
db.person.find().sort({id: -1}).pretty()

// Skip (returns ids 6,7,8,9)
db.person.find().skip(5).pretty()

// Aggregate: total balance (expected 4500)
db.person.aggregate([{$group: {_id: null, TotAccBal: {$sum: "$AccBal"}}}])

// Aggregate: total balance per hobby
db.person.aggregate([{$group: {_id: "$Hobbies", TotAccBal: {$sum: "$AccBal"}}}])
