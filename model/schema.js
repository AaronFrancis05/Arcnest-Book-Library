const mongoose =require('mongoose')
const Schema = mongoose.Schema;

const BookSchema= new Schema({
    name: { type: String, required: true },
    //author: { type: String, required: true },
    genre: { type: String, required: true },
    authorId: { type: Schema.Types.ObjectId, ref: 'Author', required: true },
    // publishedDate: { type: Date, required: true }
});

const AuthorSchema = new Schema({
    name: { type: String, required: true },
    age: { type: Number, required: true },
    //books: [{ type: Schema.Types.ObjectId, ref: 'Book' }]
});

const Book = mongoose.model('Book', BookSchema);
const Author = mongoose.model('Author', AuthorSchema);

export { Book, Author };