import { Router } from "express";
import User  from "../../models/User.js";
import { authMiddleware, signToken } from "../../utils/auth.js";
 
const router = Router();

// GET /api/users - Verify the token and send back user info
router.get('/', authMiddleware, async (req, res) => {
  try {
    const user = await User.find({ user: req.user._id });

    if (!user) {
    res.status(404).json({ message: "User not found" });
    return;
  }

  res.status(200).json(req.user)
  } catch (err) {
    res.status(400)
  }

})

// POST /api/users/register - Create a new user
router.post('/register', async (req, res) => {
  try {
    const user = await User.create(req.body);
    const token = signToken(user);
    res.status(201).json({ token, user });
  } catch (err) {
    res.status(400).json(err);
  }
});
 
// POST /api/users/login - Authenticate a user and return a token
router.post('/login', async (req, res) => {
  const user = await User.findOne({ email: req.body.email });
 
  if (!user) {
    return res.status(400).json({ message: "Can't find this user" });
  }
 
  const correctPw = await user.isCorrectPassword(req.body.password);
 
  if (!correctPw) {
    return res.status(400).json({ message: 'Wrong password!' });
  }
 
  const token = signToken(user);

  const data = {
      username: user.username,
      email: user.email
  }

  res.json({ token, user: data });
});
 
export default router;