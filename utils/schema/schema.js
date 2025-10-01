import graphql from 'graphql'
import {Book,Author} from '@model/schema';
//const _=require('lodash')
const {GraphQLObjectType,GraphQLString,
    GraphQLSchema,GraphQLID,GraphQLInt,
    GraphQLList}  =graphql;

// const Books = [
//       { name: "Name of the Wind", genre: "Fantasy", id: 1, authorId: 1 },
//       {name: "Alice in the Woods ",genre: "Fantasy",id: 2,authorId: 2},
//       { name: "Fantastic Beasts", genre: "Education", id: 3, authorId: 1 },
//       { name: "Tailwind", genre: "Education", id: 4, authorId: 2 },
//     ];
// const Authors = [
//       { name: "Patrick Roufass", age: 40, id: 1 },
//       { name: "Ming Jabe", age: 48, id: 2 },
//     ];

const BookType= new GraphQLObjectType({
    name:"BookType",
    fields:()=>({
        id:{type:GraphQLID},
        name:{type:GraphQLString},
        genre:{type:GraphQLString},
        author:{
            type:AuthorType,
            resolve(parent,args){
                //return _.find(Authors,{id:parent.authorId})
                return Author.findById(parent.authorId);
            }
        }
    })
})

const AuthorType= new GraphQLObjectType({
    name:"AuthorType",
    fields:()=>({
        id:{type:GraphQLID},
        name:{type:GraphQLString},
        age:{type:GraphQLInt},
        books:{
            type: new GraphQLList(BookType),
            resolve(parent,args){
                //return _.filter(Books,{authorId:parent.id})
                return Book.find({authorId:parent.id});
            }

        }
    })
});

const RootQuery = new GraphQLObjectType({
  name: "RootQueryType",
  fields: {
    book: {
      type: BookType,
      args: { id: { type: GraphQLID } },
      resolve(parent, args) {
        //return _.find(Books, { id: args.id });
        return Book.findById(args.id);
      },
    },

    author: {
      type: AuthorType,
      args: { id: { type: GraphQLID } },
      resolve(parent, args) {
        //return _.find(Authors, { id: args.id });
        return Author.findById(args.id);
      },
    },

    books: {
      type: new GraphQLList(BookType),
      resolve(parent, args) {
        //return Books;
        return Book.find({}); 
      },
    },
    authors: {
      type: new GraphQLList(AuthorType),
      resolve(parent, args) {
        //return Authors;
        return Author.find({});
      },
    },
  },
});
const Mutations= new GraphQLObjectType({
    name:"Mutations",
    fields:{
        addBook:{
            type:BookType,
            args:{authorId:{type:GraphQLID},name:{type:GraphQLString},genre:{type:GraphQLString}},
            resolve(parent,args){
                // const id= Books.length?Books[Books.length-1].id+1:1;
                // const newBook= {name: args.name,genre: args.genre,id,authorId: args.authorId}
                // Books.push(newBook)
                // console.log(Books);
                
                // return newBook;
                return Book.create({
                    name: args.name,
                    genre: args.genre,
                    authorId: args.authorId
                });
            }
        },
        addAuthor:{
            type:AuthorType,
            args:{name:{type:GraphQLString},age:{type:GraphQLInt}},
            resolve(parent,args){
                // const id = Books.length ? Books[Books.length - 1].id + 1 : 1;
                // const newAthor={name:args.name,age:args.age,id}
                // Authors.push(newAthor);
                // return newAthor;

                return Author.create({
                    name: args.name,
                    age: args.age
                });
            }
        }
    }
})

const SchemaObject = new GraphQLSchema({query:RootQuery,mutation:Mutations})
export default SchemaObject;