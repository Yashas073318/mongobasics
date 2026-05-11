import { MongoClient } from 'mongodb'

async function RunGetStarted(){
    const uri = 'mongodb+srv://yashas:yashas_123@cluster0.ghbhs59.mongodb.net/';
    const client = new MongoClient(uri);

    try{
        const database = client.db('sample_mflix');
        const movies = database.collection('movies');

        const query = { title: 'Back to the Future'};
        const movie = await movies.findOne(query);

        const newmovie = {
            _id: 1,
            title: 'Rosa parks',
            year: 1990,
            plot: 'good movie',
            review: 'high'
        }
        
        const result = await movies.insertOne(newmovie);
        console.log(movie, result);
    } finally {
        await client.close();
    }
}

async function insertPizza(){
    const uri = 'mongodb+srv://yashas:yashas_123@cluster0.ghbhs59.mongodb.net/';
    const client = new MongoClient(uri);

    try{
        const database = client.db('pizza_store');
        const pizzas = database.collection('pizzas');
        
        const pizza = { name: 'pepperoni', size: 'large'}
        const result = await pizzas.insertOne(pizza);
        console.log('inserted pizza: ', result);
    } finally {
        await client.close();
    }

}

async function insertMultiplePizzas(){
    const uri = 'mongodb+srv://yashas:yashas_123@cluster0.ghbhs59.mongodb.net/';
    const client = new MongoClient(uri);

    try {
        const database = client.db('pizza_store');
        const pizzas = database.collection('pizzas');

        const pizza1 = { name: 'pepperoni', size: 'large'};
        const pizza2 = { name: 'veggie', size: 'medium'};
        // const pizza3 = { _id: 1, name: 'paneer', size: 'small'};
        const pizza3 = { name: 'paneer', size: 'small'};
        const pizza4 = { name: 'chicken', size: 'large'};

        const result = await pizzas.insertMany([pizza1, pizza2, pizza3, pizza4]);
        let ids = result.insertedIds;
        for ( let id of Object.values(ids)){
            console.log(`inserted document with id: ${id}`);
        }
    } catch(e){
        console.log('writeopertaion error: ', e);
        let ids = e.result.result.insertedIds;
        for (let id of Object.values(ids)) {
            console.log(`processed document with id: ${id}`);
        }
    } finally{
        await client.close();
    }
}

async function getPizzas(){
    const uri = 'mongodb+srv://yashas:yashas_123@cluster0.ghbhs59.mongodb.net/';
    const client = new MongoClient(uri);
    try {
        const database = client.db('pizza_store');
        const pizzas = database.collection('pizzas');

        const query = ({});

        const pizza = await pizzas.findOne(query);
        console.log('pizza: ', pizza);
        const multiplepizzas = await pizzas.find({}).toArray();
        console.log('multiple pizzas: ', multiplepizzas);

        const projectfields = { _id:1 };
        const projectedpizza = await pizzas.findOne().project(projectfields);
        console.log('projected pizza: ', projectedpizza);

} finally {
        await client.close();
}
}

async function insertBooks(){
    const uri = 'mongodb+srv://yashas:yashas_123@cluster0.ghbhs59.mongodb.net/';
    const client = new MongoClient(uri);

    try {
        const database = client.db('library');
        const books = database.collection('books');

        await books.insertMany([
        { "_id": 1, "name": "The Brothers Karamazov", "author": "Dostoyevsky", "length": 824 },
        { "_id": 2, "name": "Les Misérables", "author": "Hugo", "length": 1462 },
        { "_id": 3, "name": "Atlas Shrugged", "author": "Rand", "length": 1088 },
        { "_id": 4, "name": "Infinite Jest", "author": "Wallace", "length": 1104 },
        { "_id": 5, "name": "Cryptonomicon", "author": "Stephenson", "length": 918 },
        { "_id": 6, "name": "A Dance With Dragons", "author": "Martin", "length": 1104 },
        ]);
} finally {
        await client.close();   
}
}

async function sortBooks(){
    const uri = 'mongodb+srv://yashas:yashas_123@cluster0.ghbhs59.mongodb.net/';
    const client = new MongoClient(uri);

    try{
        const database = client.db('library');
        const books = database.collection('books');

        const sortFields = { length: -1}
        const sortedBooks = await books.find({}).sort(sortFields);

        for await (const book of sortedBooks){
            console.dir(book);
        }

        console.log('================================');

        const tieSortFields = { length: 1, name: 1};
        const tieSortedBooks = await books.find({}).sort(tieSortFields);
        for await( const book of tieSortedBooks){
            console.dir(book);
        }

         console.log('================================');

         const limitNum = 3;
         const FirstThreeBooks = await books.find({}).limit(limitNum).sort(sortFields);
         for await(const book of FirstThreeBooks){
            console.dir(book);
         }

         console.log('================================');

         const skipNum = 3;
         const skipFirstThreeBooks = await books.find({}).skip(skipNum).limit(limitNum).sort(sortFields);
            for await(const book of skipFirstThreeBooks){
                console.dir(book);
            }
    } finally {
        await client.close();
}
}

async function insertFruits(){
    const uri = 'mongodb+srv://yashas:yashas_123@cluster0.ghbhs59.mongodb.net/';
    const client = new MongoClient(uri);

    try{
        const database = client.db('fruit_basket');
        const fruits = database.collection('fruits');

        await fruits.insertMany([
  { "_id": 1, "name": "apples", "qty": 5, "rating": 3 },
  { "_id": 2, "name": "bananas", "qty": 7, "rating": 1 },
  { "_id": 3, "name": "oranges", "qty": 6, "rating": 2 },
  { "_id": 4, "name": "avocados", "qty": 3, "rating": 5 },
])
    } finally {
        await client.close();
    }
}

async function getFruiuts(){
    const uri = 'mongodb+srv://yashas:yashas_123@cluster0.ghbhs59.mongodb.net/';
    const client = new MongoClient(uri);

    try{
        const database = client.db('fruit_basket');
        const fruits = database.collection('fruits');
        // const projectFields = { name:1 };
        // const projectFields = { name:1, _id: 0 };
        // const projectFields = { name:1, rating: 1, _id: 0 };
        const projectFields = { name:1, rating: 0 };
        const cursor = fruits.find().project(projectFields);
        for await ( const fruit of cursor){
            console.dir(fruit);
        }
    } finally {
        await client.close();
    }
}

async function insertManyFruits(){
    const uri = 'mongodb+srv://yashas:yashas_123@cluster0.ghbhs59.mongodb.net/';
    const client = new MongoClient(uri);

    try{
        const database = client.db("fruit_bag");
        const fruits = database.collection("fruits");

await fruits.insertMany([
  { "_id": 1, "name": "apples", "qty": 5, "rating": 3 },
  { "_id": 2, "name": "bananas", "qty": 7, "rating": 1, "color": "yellow" },
  { "_id": 3, "name": "oranges", "qty": 6, "rating": 2 },
  { "_id": 4, "name": "avocados", "qty": 3, "rating": 5 },
]);
    } finally {
        await client.close();
    }
}

async function getManyFruits(){
    const uri = 'mongodb+srv://yashas:yashas_123@cluster0.ghbhs59.mongodb.net/';
    const client = new MongoClient(uri);

    try{
        const database = client.db("fruit_bag");
        const fruits = database.collection("fruits");

    const bananas = await fruits.find({ "name": "bananas" });
    for await ( const banana of bananas){
        console.dir(banana);
    }
    const averageRating = await fruits.find({ "rating": { $eq: 3}});
    for await ( const fruit of averageRating){
        console.log('avg',fruit); 
    }

    const lowestRating = await fruits.find({ "rating": { $lt: 3}});
    for await ( const fruit of lowestRating){
        console.log('low',fruit);
    }

    const lowRating = await fruits.find({ "rating": { $lte: 3}});
    for await ( const fruit of lowRating){
        console.log('low and equal',fruit);
    }

    const highestRating = await fruits.find({"rating": {$gt: 3}});
    for await ( const fruit of highestRating){
        console.log('high',fruit);
    }

    const highRating = await fruits.find({"rating": {$gte: 3}});
    for await ( const fruit of highRating){
        console.log('high and equal',fruit);
    }

    const nonApples = await fruits.find({ "name" : { $ne: "apples"}});
    for await ( const fruit of nonApples){
        console.log('non-apples', fruit);
    }

    const negation = await fruits.find({ "rating": { $not : { $ne: 3}}});
    for await ( const fruit of negation){
        console.log('negation', fruit);
    }

    const orFruits = await fruits.find({ $or: [{ name: "apples"} , { name: "oranges"}]});
    for await ( const fruit of orFruits){
        console.log('or', fruit);
    }

    const andFruits = await fruits.find({ $and: [ { "qty" : { $lt : 6}}, { "qty" : { $gt: 4}}]});
    for await ( const fruit of andFruits){
        console.log('and', fruit);
    }

    const inOperator = await fruits.find({ "name" : { $in : ["apples", "oranges"]}});
    for await ( const fruit of inOperator){
        console.log('in', fruit);
    }

    const ninOperator = await fruits.find({"name" : {$nin: ["bananas"]}});
    for await(const fruit of ninOperator){
        console.dir('fruits not bananas', fruit);
    }

} finally {
        await client.close();
    }
}

// RunGetStarted().catch(console.dir);
// insertPizza().catch(console.dir);
// insertMultiplePizzas().catch(console.dir);
// getPizzas().catch(console.dir);
// insertBooks().catch(console.dir);
// sortBooks().catch(console.dir);
// insertFruits().catch(console.dir);
// getFruiuts().catch(console.dir);
// insertManyFruits().catch(console.dir);
getManyFruits().catch(console.dir);