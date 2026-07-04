import { Sequelize } from "sequelize";

export const sequelize = new Sequelize("blog_app_db", "root", "", {
  host: "localhost",
  dialect: "mysql",
});

export const connectDB = async () => {
  try {
    await sequelize.authenticate();
    console.log("Database Connected Successfully");
  } catch (error) {
    console.log("Unable to connect to Database ", error);
  }
};

export const syncDB = async () => {
  try {
    await sequelize.sync({ force: false, alter: false });
    console.log("Database Synchronized Successfully");
  } catch (error) {
    console.log("Unable to sync to Database", error);
  }
};
