// // pages/api/graphql.js (example with Pages Router)
// import { ApolloServer } from "@apollo/server";
// import { startServerAndCreateNextHandler } from "@as-integrations/next";
// import { buildSchema } from "graphql";

// const schema = buildSchema(`
//       type Query {
//         getAuthor(id: ID!): User
//       }

//       type Author {
//         id: ID!
//         name: String
//         email: String
//       }
//     `);

// const users = [
//   { id: "1", name: "Alice", email: "alice@example.com" },
//   { id: "2", name: "Bob", email: "bob@example.com" },
// ];

// const resolvers = {
//   getAuthor: ({ id }) => users.find((user) => user.id === id),
// };

// const server = new ApolloServer({
//   schema,
//   rootValue: resolvers,
// });

// export default startServerAndCreateNextHandler(server);
