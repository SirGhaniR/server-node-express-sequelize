import db from "../models/index.js";

const { Student } = db;

export const generateToken = (req, res) => {
  try {
    // generate token

    res.status(200).json({
      message: "Token generated successfully",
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

export const show = async (req, res) => {
  try {
    const idParam = req.params.id;

    const data = await Student.findAll({ where: { id: idParam } });

    if (data.length > 0) {
      return res.status(200).json({
        message: "Student found",
        data: data,
      });
    }

    return res.status(404).json({
      message: "Student not found",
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
    const data = await Student.findAll();

    if (data.length > 0) {
      return res.status(200).json({
        message: "Students list found",
        data: data,
      });
    }

    return res.status(404).json({
      message: "Students not found",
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
    const { name, classroom, major } = req.body;

    const data = await Student.create({
      name: name,
      classroom: classroom,
      major: major,
    });

    res.status(201).json({
      message: "Student created successfully",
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

    const { name, classroom, major } = req.body;

    const data = await Student.update(
      {
        name: name,
        classroom: classroom,
        major: major,
      },
      {
        where: {
          id: idParam,
        },
      },
    );

    if (data.length > 0) {
      return res.status(200).json({
        message: "Student updated successfully",
        data: { id: idParam, name, classroom, major },
      });
    }

    return res.status(404).json({
      message: "Student not found",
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

    const data = await Student.findByPk(idParam);

    if (data) {
      await Student.destroy({ where: { id: idParam } });
      return res.status(200).json({
        message: "Student destroyed successfully",
        data: data,
      });
    }

    return res.status(404).json({
      message: "Student not found",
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
