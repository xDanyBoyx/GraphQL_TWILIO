const { gql } = require("apollo-server");

const typeDefs = gql`
  """
  DEFINICIÓN DEL ESQUEMA PARA TAREAS
  """
  scalar Date

  type Task {
    id: ID!
    name: String!
    description: String!
    completed: Boolean!
    created: Date!
    deleted: Boolean!
  }

  type Query {
    getAllTasks: [Task]
    getByID(id: ID!): Task
  }

  type Mutation {
    createTask(name: String!, description: String!): Task
    updateTask(
      id: ID!
      name: String
      description: String
      completed: Boolean
      deleted: Boolean
    ): Task
    deleteTask(id: ID!): Task
  }
`;

module.exports = typeDefs;
