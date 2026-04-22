const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const http = require("http"); // Built into Node.js, no need to install
const { Server } = require("socket.io");
const { log } = require("console");

const app = express();
const server = http.createServer(app);

// 🔌 Initialize Socket.io
const io = new Server(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"],
  },
  maxHttpBufferSize: 1e8, // 👈 ADD THIS LINE: Increases the size limit to 100MB
});

app.use(express.json({ limit: "10mb" }));
app.use(cors());

// 🔗 CONNECT DATABASE
mongoose
  .connect("mongodb://127.0.0.1:27017/socialApp")
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));

// 📦 USER SCHEMA
const UserSchema = new mongoose.Schema({
  name: String,
  username: String,
  email: String,
  password: String,
  profilePicture: { type: String, default: "./images/profile-1.jpg" },
});

const User = mongoose.model("User", UserSchema);

// 📦 POST SCHEMA
const PostSchema = new mongoose.Schema({
  text: String,
  image: String, // We still save the Base64 image string here
  likes: { type: Number, default: 0 },
  authorName: String,
  authorPic: String,
  authorEmail: String,
  createdAt: { type: Date, default: Date.now }, // Automatically records when the post was made
});

const Post = mongoose.model("Post", PostSchema);

// 📦 STORY SCHEMA
const StorySchema = new mongoose.Schema({
  image: String,
  authorEmail: String,
  authorName: String,
  authorPic: String,
  createdAt: { type: Date, default: Date.now },
});

const Story = mongoose.model("Story", StorySchema);

// --- YOUR DATABASE ROUTES ---

app.post("/signup", async (req, res) => {
  const { name, username, email, password } = req.body;
  try {
    const user = new User({ name, username, email, password });
    await user.save();
    res.json({ message: "User Registered Successfully" });
  } catch (err) {
    res.status(500).json({ error: "Signup Failed" });
  }
});

app.post("/login", async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await User.findOne({ email, password });
    if (user) {
      res.json({ message: "Login Successful" });
    } else {
      res.status(401).json({ message: "Invalid Credentials" });
    }
  } catch (err) {
    res.status(500).json({ error: "Login Failed" });
  }
});

// 🚀 CREATE A NEW POST
app.post("/create-post", async (req, res) => {
  try {
    const newPost = new Post(req.body);
    await newPost.save(); // Saves it to MongoDB permanently!
    res.status(201).json(newPost);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to save post to database" });
  }
});

// 📥 GET ALL POSTS
app.get("/posts", async (req, res) => {
  try {
    // Fetch all posts and sort them so the newest ones are at the top (-1)
    const posts = await Post.find().sort({ createdAt: -1 });
    res.json(posts);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch posts" });
  }
});

app.get("/user/:email", async (req, res) => {
  try {
    const user = await User.findOne({ email: req.params.email });
    if (user) {
      res.json(user);
    } else {
      res.status(404).json({ message: "User not found" });
    }
  } catch (err) {
    res.status(500).json({ error: "Error fetching user" });
  }
});

app.post("/update-profile-picture", async (req, res) => {
  const { email, profilePicture } = req.body;
  try {
    await User.findOneAndUpdate({ email }, { profilePicture });
    res.json({ message: "Profile picture updated successfully!" });
  } catch (err) {
    res.status(500).json({ error: "Failed to update picture" });
  }
});

// 🗑️ DELETE POST FROM DATABASE
app.delete("/delete-post/:id", async (req, res) => {
  try {
    const postId = req.params.id;
    console.log("delete-post route : ", typeof postId);
    if (!postId || postId === "undefined") {
      console.log("Invalid post id:", postId);
      return res.status(400).json({ error: "post Id not specified" });
    }
    console.log("the post id that is to be deleted is :", postId);

    // Handle both new MongoDB posts (24 characters) and old local storage posts
    if (postId.length === 24) {
      await Post.findByIdAndDelete(postId);
    } else {
      await Post.findOneAndDelete({ id: postId });
    }
    return res.json({ message: "Post permanently deleted" });
  } catch (err) {
    return res
      .status(500)
      .json({ error: "Failed to delete post from database" });
  }
});



// 🚀 CREATE STORY
app.post("/create-story", async (req, res) => {
  try {
    const story = new Story(req.body);
    await story.save();

    io.emit("newStory", story); // 🔥 real-time
    res.status(201).json(story);
  } catch (err) {
    res.status(500).json({ error: "Failed to create story" });
  }
});

// 📥 GET STORIES
app.get("/stories", async (req, res) => {
  try {
    const stories = await Story.find().sort({ createdAt: -1 });
    res.json(stories);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch stories" });
  }
});

// ❌ DELETE STORY
app.delete("/delete-story/:id", async (req, res) => {
  try {
    await Story.findByIdAndDelete(req.params.id);
    res.json({ message: "Story deleted" });
  } catch (err) {
    res.status(500).json({ error: "Delete failed" });
  }
});

// --- 📡 REAL-TIME SOCKET CONNECTION ---
io.on("connection", (socket) => {
  console.log("A user connected:", socket.id);

  // When someone creates a post, broadcast it to everyone else
  socket.on("send_new_post", (postData) => {
    socket.broadcast.emit("receive_new_post", postData);
  });

  // 👇 STEP 4: ADD THIS EXACTLY HERE 👇
  socket.on("delete_post", (postId) => {
    socket.broadcast.emit("receive_delete_post", postId);
  });

  socket.on("disconnect", () => {
    console.log("User disconnected:", socket.id);
  });
});

// Start the server using 'server.listen', not 'app.listen'
server.listen(5000, () => {
  console.log("Server running on port 5000 with WebSockets enabled 🚀");
});
