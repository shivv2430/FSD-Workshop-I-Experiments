
import express from 'express';
import { buildSchema } from 'graphql';
import { graphqlHTTP } from 'express-graphql';

// 1. Create Express application
const app = express();

// 2. Sample student records
const students = [
    { id: "1", name: "Aarav", age: 20, branch: "CSE" },
    { id: "2", name: "Diya", age: 21, branch: "IT" }
];

// 3. Define GraphQL schema
const schema = buildSchema(`
    type Student {
        id: ID!
        name: String!
        age: Int!
        branch: String!
    }

    type Query {
        students: [Student]
        student(id: ID!): Student
    }
`);

// 4. Define resolver functions
const root = {
    students: () => students,
    student: ({ id }) => students.find(student => student.id === id)
};

// 5. Create GraphQL endpoint
app.use('/graphql', graphqlHTTP({
    schema: schema,
    rootValue: root,
    graphiql: true
}));

// 6. Start server
app.listen(4000, () => {
    console.log('GraphQL server running at http://localhost:4000/graphql');
});
