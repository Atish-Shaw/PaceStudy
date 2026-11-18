import bcrypt from "bcrypt";
import pool from "../config/db.js";

export async function register(req, res) {
  try {
    const { username, email, password } = req.body;

    if (!username || !email || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }
    if (password.length < 8) {
      return res
        .status(400)
        .json({ message: "Password must be at least 8 characters" });
    }

    const cleanEmail = email.trim().toLowerCase();
    const hashedPassword = await bcrypt.hash(password, 10);

    const result = await pool.query(
      `INSERT INTO users (username, email, password_hash)
       VALUES ($1, $2, $3)
       RETURNING id, username, email, created_at`,
      [username, cleanEmail, hashedPassword]
    );

    const user = result.rows[0];
    return res.status(201).json(user);
  } catch (err) {
    if (err.code === "23505") {
      if (err.constraint === "users_email_key") {
        return res.status(409).json({ message: "Email already registered" });
      }
      if (err.constraint === "users_username_key") {
        return res.status(409).json({ message: "Username already taken" });
      }
    }
    console.error(err);
    return res.status(500).json({ message: "Something went wrong" });
  }
};

export async function login(req,res){
  try{
    const{email,password} = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "Email and password are required" });
    }

    const cleanEmail=email.trim().toLowerCase();

    const userDetails = await pool.query(`
      SELECT id,username,email,password_hash FROM users WHERE email=$1 
      `,[cleanEmail]);

    const user= userDetails.rows[0];

    if(!user){
      return res.status(401).json({message:"Invalid email or password"});
    }
    const isPasswordCorrec =await bcrypt.compare(password,user.password_hash);

    if(!isPasswordCorrec){
      return res.status(401).json({message:"Invalid email or password"})
    }
    
    req.session.userId = user.id;

    return res.status(200).json({
      id:user.id,
      username:user.username,
      email:user.email
    });
  }
  catch(err){
    console.log(err);
    return res.status(500).json({ message: "Something went wrong" });
  }
}

export async function getMe(req, res) {
  try {
    if (!req.session.userId) {
      return res.status(401).json({ message: "Not logged in" });
    }

    const result = await pool.query(
      "SELECT id, username, email, created_at FROM users WHERE id = $1",
      [req.session.userId]
    );
    const user = result.rows[0];

    if (!user) {
      return res.status(401).json({ message: "Not logged in" });
    }

    return res.status(200).json(user);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Something went wrong" });
  }
}

export async function logOut(req,res){
  req.session.destroy((err)=>{
    if(err){
      console.error(err);
      return res.status(500).json({message:"Something went wrong"});
    }
    res.clearCookie('connect.sid');
    return res.status(200).json({ message: "Logged out" });
  })
}