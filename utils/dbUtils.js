const mongo = require("mongodb");
const MongoClient = mongo.MongoClient;

const MongoUrl = "mongodb+srv://stayFinder:stayFinder%4095@stayfinder.kcusyqa.mongodb.net/?appName=stayFinder";

let _db;

const mongoConnect = (callback)=>{
  MongoClient.connect(MongoUrl).then(client=>{
    _db = client.db("airbnb");
    callback();
  })
}

const getDb = ()=>{
  if(!_db){
    throw new Error("Database not connected");
  }
  return _db;
}

exports.mongoConnect = mongoConnect;
exports.getDb = getDb;