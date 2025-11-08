require("dotenv").config();
const taskModel = require("../models/tasksModel");
const { sendTaskCompletedEmail } = require("../utils/sendEmail");

const resolvers = {
  Query: {
    getAllTasks: () => taskModel.getAllTasks(),
    getByID: (_, { id }) => taskModel.getByID(id),
  },
  Mutation: {
    createTask: (_, { name, description }) =>
      taskModel.createTask(name, description),

    updateTask: async (_, { id, name, description, completed, deleted }) => {
      const updatedTask = taskModel.updateTask(
        id,
        name,
        description,
        completed,
        deleted
      );

      if (updatedTask && completed === true) {
        await sendTaskCompletedEmail(updatedTask);
      }

      return updatedTask;
    },

    deleteTask: (_, { id }) => taskModel.deleteTask(id),
  },
};

module.exports = resolvers;
