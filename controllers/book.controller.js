import db from "../models/index.js";

const { Book } = db;

export const show = async (req, res) => {
  try {
    const idParam = req.params.id;

    const data = await Book.findAll({ where: { id: idParam } });

    if (data.length > 0) {
      return res.status(200).json({
        message: "Book found",
        data: data,
      });
    }

    return res.status(404).json({
      message: "Book not found",
      data: null,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "ERROR",
      error: error.message,
    });
  }
};

export const index = async (req, res) => {
  try {
    const data = await Book.findAll();

    if (data.length > 0) {
      return res.status(200).json({
        message: "Books list found",
        data: data,
      });
    }

    return res.status(404).json({
      message: "Books not found",
      data: null,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "ERROR",
      error: error.message,
    });
  }
};

export const store = async (req, res) => {
  try {
    const { book_name, category_name, quantity, author, year } = req.body;

    const data = await Student.create({
      book_name: book_name,
      category_name: category_name,
      quantity: quantity,
      author: author,
      year: year,
    });

    res.status(201).json({
      message: "Book created successfully",
      data: data,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "ERROR",
      error: error.message,
    });
  }
};

export const update = async (req, res) => {
  try {
    const idParam = req.params.id;

    const { book_name, category_name, quantity, author, year } = req.body;

    const data = await Book.update(
      {
        book_name: book_name,
        category_name: category_name,
        quantity: quantity,
        author: author,
        year: year,
      },
      {
        where: {
          id: idParam,
        },
      },
    );

    if (data.length > 0) {
      return res.status(200).json({
        message: "Book updated successfully",
        data: { id: idParam, book_name, category_name, quantity, author, year },
      });
    }

    return res.status(404).json({
      message: "Book not found",
      data: null,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "ERROR",
      error: error.message,
    });
  }
};

export const destroy = async (req, res) => {
  try {
    const idParam = req.params.id;

    const data = await Book.findByPk(idParam);

    if (data) {
      await Book.destroy({ where: { id: idParam } });
      return res.status(200).json({
        message: "Book destroyed successfully",
        data: data,
      });
    }

    return res.status(404).json({
      message: "Book not found",
      data: null,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "ERROR",
      error: error.message,
    });
  }
};
