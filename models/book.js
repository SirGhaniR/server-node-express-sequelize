import { Model } from "sequelize";

export default (sequelize, DataTypes) => {
  class Book extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }

  Book.init(
    {
      book_name: DataTypes.STRING,
      category_name: DataTypes.STRING,
      quantity: DataTypes.INTEGER,
      author: DataTypes.STRING,
      year: DataTypes.INTEGER,
    },
    {
      sequelize,
      modelName: "Book",
    },
  );

  return Book;
};
