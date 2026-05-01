use('products')

// db.products.updateOne(
//     {name:"Wireless Mouse"},
//     {$set: {price:8990}}
// )

// db.products.updateOne(
//     {name: "Wireless Mouse"},
//     {$inc:{stock: 20}}
// )

db.contacts.deleteOne(
    {name: "Alice"}
)