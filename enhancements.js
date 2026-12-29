print("\n=== 1. Pagination: skip(3) + limit(3) ===")
printjson(db.person.find().sort({id: 1}).skip(3).limit(3).toArray())

print("\n=== 2. Top 3 account balances ===")
printjson(db.person.find({}, {_id: 0, StudentName: 1, AccBal: 1}).sort({AccBal: -1}).limit(3).toArray())

print("\n=== 3. Unique students count ===")
print(db.person.distinct("StudentName").length)

print("\n=== 4. Hockey statistics (match + group) ===")
printjson(db.person.aggregate([
  {$match: {Hobbies: "hockey"}},
  {$group: {_id: "$Hobbies", count: {$sum: 1}, total: {$sum: "$AccBal"},
            avg: {$avg: "$AccBal"}, max: {$max: "$AccBal"}, min: {$min: "$AccBal"}}}
]).toArray())

print("\n=== 5. Hobby summary (group + sort) ===")
printjson(db.person.aggregate([
  {$group: {_id: "$Hobbies", count: {$sum: 1}, total: {$sum: "$AccBal"}, avg: {$avg: "$AccBal"}}},
  {$sort: {total: -1}}
]).toArray())

print("\n=== 6. Unique index on id ===")
print(db.person.createIndex({id: 1}, {unique: true}))
printjson(db.person.getIndexes())