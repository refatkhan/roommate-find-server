require("dotenv").config();
const express = require("express");
const cors = require("cors");
const { MongoClient, ServerApiVersion, ObjectId } = require("mongodb");
const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
const uri = `mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASS}@cluster0.6clk9e4.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0`;

// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  },
});

async function run() {
  const roomCollection = client.db("roommate-finder").collection("room");
  try {
    //all room api
    app.get("/all-rooms", async (req, res) => {
      const result = await roomCollection.find().toArray();
      res.send(result);
    });
    //featured room only 6 room
    app.get("/room-featured", async (req, res) => {
      const result = await roomCollection.find().limit(6).toArray();
      res.send(result);
    });
    //details
    app.get("/room/:id", async (req, res) => {
      const params = req.params.id;
      const id = { _id: new ObjectId(params) };
      const result = await roomCollection.findOne(id);
      res.send(result);
    });
    // add data from client to database
    app.post("/add-room", async (req, res) => {
      const body = req.body;
      const result = await roomCollection.insertOne(body);
      res.send(result);
    });

    //only available room
    app.get("/featured", async (req, res) => {
      const query = {
        $or: [{ availability: "Available" }, { availability: true }],
      };
      const result = await roomCollection.find(query).toArray();
      res.send(result);
    });
    //delete data from database
    app.delete("/room/:id", async (req, res) => {
      const id = req.params.id;
      const query = { _id: new ObjectId(id) };
      const result = await roomCollection.deleteOne(query);
      res.send(result);
    });
//find room by user email
    app.get("/my-room/:email", async (req, res) => {
      const email = req.params.email;
      const query = { email: email };
      const result = await roomCollection.find(query).toArray();
      res.send(result);
    });
//eidt room details
    app.put("/edit-room/:id", async (req, res) => {
      const id = req.params.id;
      const data = req.body;
      const query = { _id: new ObjectId(id) };
      const updatedDoc = {
        $set: data,
      };
      const result = await roomCollection.updateOne(query, updatedDoc);
      res.send(result);
    });
    // Send a ping to confirm a successful connection
    //await client.db("admin").command({ ping: 1 });
    console.log(
      "Pinged your deployment. You successfully connected to MongoDB!"
    );
  } finally {
  }
}
run().catch(console.dir);

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
