import mongoose from 'mongoose';

const bookSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, 'Title is required']
    },
    author:{
        type: String,
        required: [true, 'Author is required']
    },
    pages:{
        type: Number,
        required: [true, 'Pages is required'],
        min: [1, 'Pages must be atleast 1']
    },
    genre:{
        type: String,
        enum: (['Fiction', 'Non-Fiction', 'Science Fiction', 'Fantasy', 'Biography', 'History', 'Children', 'Other']),
        required: [true, 'Genre must be one of the following: Fiction, Non-Fiction, Science Fiction, Fantasy, Biography, History, Children, Other']
    },
    isRead: {
        type: Boolean,
        required: false,
    },
    rating:{
        type: Number,
        min: [1, 'Rating must be above 1'],
        max: [5, 'Rating must be below 5'],
        validate:{
            validator: function(v){
                if (!this.isRead ? v === undefined: true);
            }
        },
        message: 'Book must be read to provide a rating'
    },
},
{
timestamps: true
}
)

const Book = mongoose.model('Book', bookSchema);

export default Book;
