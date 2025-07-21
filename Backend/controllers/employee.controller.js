import employeeModel from "../models/employee.model.js";
export async function createEmployee(req, res) {
  try {
    //1. Extract the data
    const { name, email, designation, department, salary, password, userType } =
      req.body;

    //2. Check if data is correct/validate the data such as email, password, name and all
    if (
      !name ||
      !email ||
      !designation ||
      !department ||
      !salary ||
      !password ||
      !userType
    ) {
      return res.status(400).json({ message: "All the fields are required!" });
    }

    //3. Check if email already exist in db
    const isEmailExist = await employeeModel.findOne({email});
    if (isEmailExist) {
      return res.status(400).json({ message: "This email already exists." });
    }

    //4. Store the data in database
    const employeeData = await employeeModel.create({
      name,
      email,
      designation,
      department,
      salary,
      password,
      userType,
    });

    //5. Send successful message
    return res.status(201).json({message:"User created successfully."});

  } catch (error) {
    // IF any error occurs send response of error
    console.log("Error:", error);
    res.status(500).json({message:"Internal Server Error."});
  }
}
