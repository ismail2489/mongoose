// mongooseCheck.js

// 1️⃣ Import dependencies
const mongoose = require('mongoose');
require('dotenv').config();

// 2️⃣ Connect to MongoDB using URI from .env file
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log("✅ MongoDB Connected"))
.catch(err => console.error("❌ Connection error:", err));

// 3️⃣ Create Person Schema
const personSchema = new mongoose.Schema({
  name: { type: String, required: true },       // name is required
  age: Number,                                  // optional number
  favoriteFoods: [String],                      // array of strings
});

// 4️⃣ Create Person Model
const Person = mongoose.model('Person', personSchema);

// ---------------------------------------------------------------------
// 🧱  Create and Save a Record of a Model
// ---------------------------------------------------------------------
const createAndSavePerson = (done) => {
  const person = new Person({
    name: "Ismail",
    age: 25,
    favoriteFoods: ["pizza", "tacos"]
  });

  person.save(function(err, data) {
    if (err) return console.error(err);
    console.log("✅ Person saved:", data);
    done(null, data);
  });
};

// ---------------------------------------------------------------------
// 🧩 Create Many Records with Model.create()
// ---------------------------------------------------------------------
const arrayOfPeople = [
  { name: "John", age: 30, favoriteFoods: ["burger", "salad"] },
  { name: "Mary", age: 22, favoriteFoods: ["pasta", "sushi"] },
  { name: "Ali", age: 28, favoriteFoods: ["burritos", "tacos"] },
];

const createManyPeople = (arrayOfPeople, done) => {
  Person.create(arrayOfPeople, (err, people) => {
    if (err) return console.error(err);
    console.log("✅ Many people created:", people);
    done(null, people);
  });
};

// ---------------------------------------------------------------------
// 🔍 Use model.find() to Search Your Database
// ---------------------------------------------------------------------
const findPeopleByName = (personName, done) => {
  Person.find({ name: personName }, (err, people) => {
    if (err) return console.error(err);
    console.log("✅ People found:", people);
    done(null, people);
  });
};

// ---------------------------------------------------------------------
// 🔎 Use model.findOne() to Return a Single Matching Document
// ---------------------------------------------------------------------
const findOneByFood = (food, done) => {
  Person.findOne({ favoriteFoods: food }, (err, person) => {
    if (err) return console.error(err);
    console.log("✅ Found one by food:", person);
    done(null, person);
  });
};

// ---------------------------------------------------------------------
// 🆔 Use model.findById() to Search By _id
// ---------------------------------------------------------------------
const findPersonById = (personId, done) => {
  Person.findById(personId, (err, person) => {
    if (err) return console.error(err);
    console.log("✅ Found by ID:", person);
    done(null, person);
  });
};

// ---------------------------------------------------------------------
// ✏️ Perform Classic Updates: Find, Edit, Save
// ---------------------------------------------------------------------
const findEditThenSave = (personId, done) => {
  const foodToAdd = "hamburger";

  Person.findById(personId, (err, person) => {
    if (err) return console.error(err);
    person.favoriteFoods.push(foodToAdd); // add new food
    person.save((err, updatedPerson) => {
      if (err) return console.error(err);
      console.log("✅ Updated favoriteFoods:", updatedPerson);
      done(null, updatedPerson);
    });
  });
};

// ---------------------------------------------------------------------
// 🔄 Perform New Updates Using findOneAndUpdate
// ---------------------------------------------------------------------
const findAndUpdate = (personName, done) => {
  const ageToSet = 20;
  Person.findOneAndUpdate(
    { name: personName },
    { age: ageToSet },
    { new: true }, // return updated doc
    (err, updatedDoc) => {
      if (err) return console.error(err);
      console.log("✅ Age updated:", updatedDoc);
      done(null, updatedDoc);
    }
  );
};

// ---------------------------------------------------------------------
// ❌ Delete One Document Using findByIdAndRemove
// ---------------------------------------------------------------------
const removeById = (personId, done) => {
  Person.findByIdAndRemove(personId, (err, removedDoc) => {
    if (err) return console.error(err);
    console.log("✅ Person removed:", removedDoc);
    done(null, removedDoc);
  });
};

// ---------------------------------------------------------------------
// 🗑️ Delete Many Documents Using Model.remove()
// ---------------------------------------------------------------------
const removeManyPeople = (done) => {
  Person.remove({ name: "Mary" }, (err, result) => {
    if (err) return console.error(err);
    console.log("✅ All Marys removed:", result);
    done(null, result);
  });
};

// ---------------------------------------------------------------------
// 🔗 Chain Search Query Helpers
// ---------------------------------------------------------------------
const queryChain = (done) => {
  const foodToSearch = "burritos";

  Person.find({ favoriteFoods: foodToSearch })
    .sort("name")         // sort alphabetically
    .limit(2)             // limit results to 2
    .select("-age")       // exclude age field
    .exec((err, data) => {
      if (err) return console.error(err);
      console.log("✅ Query chain result:", data);
      done(null, data);
    });
};
