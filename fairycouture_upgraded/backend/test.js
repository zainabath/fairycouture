const { MongoClient } = require("mongodb");

const uri =
"mongodb://fairyadmin:fairy123@ac-tcyvtkd-shard-00-00.frmeizq.mongodb.net:27017,ac-tcyvtkd-shard-00-01.frmeizq.mongodb.net:27017,ac-tcyvtkd-shard-00-02.frmeizq.mongodb.net:27017/fairycouture?replicaSet=atlas-xxxxx-shard-0&authSource=admin&tls=true";

const client = new MongoClient(uri);

async function run() {
    try {
        await client.connect();
        console.log("CONNECTED");
    } catch (err) {
        console.log(err);
    }
}

run();