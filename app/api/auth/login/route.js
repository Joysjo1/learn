import { connectDB } from "@/lib/mongodb";
import User from "@/models/User";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

export async function POST(req) {
  try {
    await connectDB();

    const { email, password } = await req.json();

    const user = await User.findOne({ email });
    if (!user)
      return Response.json({ error: "User not found" }, { status: 400 });

    const isValid = await bcrypt.compare(password, user.password);
    if (!isValid)
      return Response.json({ error: "Invalid credentials" }, { status: 400 });

    // Create JWT token
    const token = jwt.sign(
      { id: user._id, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    return Response.json({ message: "Login successful", token });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}
