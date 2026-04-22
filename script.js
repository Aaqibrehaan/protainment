// At the top of script.js
const socket = io("http://localhost:5000");

socket.on("newStory", (story) => {
  addStoryToUI(story);
});

let selectedFile = null;

const previewImage = document.getElementById("imagePreview");
const previewContainer = document.getElementById("imagePreviewContainer");
const uploadBtn = document.querySelector(".upload-btn");

//sidebar
const menuItems = document.querySelectorAll(".menu-item");

//messages
const messagesNotification = document.querySelector("#messages-notification");
const messages = document.querySelector(".messages");

const messageSearch = document.querySelector("#message-search");

//theme
const theme = document.querySelector("#theme");
const themeModel = document.querySelector(".customize-theme");
const fontSizes = document.querySelectorAll(".choose-size span");
var root = document.querySelector(":root");
const colorPalette = document.querySelectorAll(".choose-color span");
const Bg1 = document.querySelector(".bg-1");
const Bg2 = document.querySelector(".bg-2");
const Bg3 = document.querySelector(".bg-3");

// 🔐 PROTECT PAGE
if (!localStorage.getItem("loggedIn")) {
  window.location.href = "login.html";
}

// ====================SIDEBAR=======================

//remove active class from all menu items

const changeActiveItem = () => {
  menuItems.forEach((item) => {
    item.classList.remove("active");
  });
};

menuItems.forEach((item) => {
  item.addEventListener("click", () => {
    changeActiveItem();
    item.classList.add("active");
    if (item.id != "notifications") {
      document.querySelector(".notifications-popup").style.display = "none";
    } else {
      document.querySelector(".notifications-popup").style.display = "block";
      document.querySelector(
        "#notifications .notification-count",
      ).style.display = "none";
    }
  });
});

//=================messages===================

//searches chats
const searchMessage = () => {
  const val = messageSearch.value.toLowerCase();
  message.forEach((chat) => {
    let name = chat.querySelector("h5").textContent.toLowerCase();
    if (name.indexOf(val) != -1) {
      chat.style.display = "flex";
    } else {
      chat.style.display = "none";
    }
  });
};

//search chat
messageSearch.addEventListener("keyup", searchMessage);

//highlight messages card when messages menu item is clicked
messagesNotification.addEventListener("click", () => {
  messages.style.boxShadow = "0 0 1rem var(--color-primary)";
  messagesNotification.querySelector(".notification-count").style.display =
    "none";
  setTimeout(() => {
    messages.style.boxShadow = "none";
  }, 2000);
});

//==================theme / display customization===================

//opens model
const openThemeModel = () => {
  themeModel.style.display = "grid";
};

//closes model
const closeThemeModel = (e) => {
  if (e.target.classList.contains("customize-theme")) {
    themeModel.style.display = "none";
  }
};

//close model
themeModel.addEventListener("click", closeThemeModel);

theme.addEventListener("click", openThemeModel);

//=======================fonts========================

//remove active class from spans or font size selectors
const removeSizeSelector = () => {
  fontSizes.forEach((size) => {
    size.classList.remove("active");
  });
};

fontSizes.forEach((size) => {
  size.addEventListener("click", () => {
    removeSizeSelector();
    let fontSize;
    size.classList.toggle("active");

    if (size.classList.contains("font-size-1")) {
      fontSize = "10px";
      root.style.setProperty("----sticky-top-left", "5.4rem");
      root.style.setProperty("----sticky-top-right", "5.4rem");
    } else if (size.classList.contains("font-size-2")) {
      fontSize = "13px";
      root.style.setProperty("----sticky-top-left", "5.4rem");
      root.style.setProperty("----sticky-top-right", "-7rem");
    } else if (size.classList.contains("font-size-3")) {
      fontSize = "16px";
      root.style.setProperty("----sticky-top-left", "-2rem");
      root.style.setProperty("----sticky-top-right", "-17rem");
    } else if (size.classList.contains("font-size-4")) {
      fontSize = "19px";
      root.style.setProperty("----sticky-top-left", "-5rem");
      root.style.setProperty("----sticky-top-right", "-25rem");
    } else if (size.classList.contains("font-size-5")) {
      fontSize = "22px";
      root.style.setProperty("----sticky-top-left", "-12rem");
      root.style.setProperty("----sticky-top-right", "-35rem");
    }

    //change font size of the root html element
    document.querySelector("html").style.fontSize = fontSize;
  });
});

//remove active class from colors
const changeActiveColorClass = () => {
  colorPalette.forEach((colorPicker) => {
    colorPicker.classList.remove("active");
  });
};

//change primmary colors
colorPalette.forEach((color) => {
  color.addEventListener("click", () => {
    let primary;
    changeActiveColorClass();

    if (color.classList.contains("color-1")) {
      primaryHue = 252;
    } else if (color.classList.contains("color-2")) {
      primaryHue = 52;
    } else if (color.classList.contains("color-3")) {
      primaryHue = 352;
    } else if (color.classList.contains("color-4")) {
      primaryHue = 152;
    } else if (color.classList.contains("color-5")) {
      primaryHue = 202;
    }
    color.classList.add("active");
    root.style.setProperty("--primary-color-hue", primaryHue);
  });
});

//theme BACKGROUND values
let lightColorLightness;
let whiteColorLightness;
let darkColorLightness;

//change background colors
const changeBG = () => {
  root.style.setProperty("--light-color-lightness", lightColorLightness);
  root.style.setProperty("--white-color-lightness", whiteColorLightness);
  root.style.setProperty("--dark-color-lightness", darkColorLightness);
};

Bg1.addEventListener("click", () => {
  //add active class
  Bg3.classList.add("active");
  //remove active class from the others
  Bg2.classList.remove("active");
  Bg3.classList.remove("active");
  //remove customized changes from local storage
  window.location.reload();
});

Bg2.addEventListener("click", () => {
  darkColorLightness = "95%";
  whiteColorLightness = "20%";
  lightColorLightness = "15%";

  root.style.setProperty("--color-dark", "white");
  root.style.setProperty("--color-gray", "#ccc");

  //add active class
  Bg2.classList.add("active");
  //remove active class from the others
  Bg1.classList.remove("active");
  Bg3.classList.remove("active");
  changeBG();
});

Bg3.addEventListener("click", () => {
  darkColorLightness = "95%";
  whiteColorLightness = "10%";
  lightColorLightness = "0%";

  root.style.setProperty("--color-dark", "white");
  root.style.setProperty("--color-gray", "#aaa");

  //add active class
  Bg3.classList.add("active");
  //remove active class from the others
  Bg1.classList.remove("active");
  Bg2.classList.remove("active");
  changeBG();
});

//changing pages using button

// ================= TOGGLE BUTTON WITH ICON + COLOR =================

const toggleBtn = document.getElementById("toggleBtn");
const toggleIcon = document.getElementById("toggleIcon");

if (toggleBtn && toggleIcon) {
  // Detect current page
  let isProfessional = window.location.pathname.includes("professional.html");

  // Initial state
  if (isProfessional) {
    toggleBtn.classList.add("active");
    toggleIcon.classList.add("fa-briefcase");
  } else {
    toggleIcon.classList.add("fa-play");
  }

  // Click event
  toggleBtn.addEventListener("click", () => {
    toggleBtn.classList.toggle("active");

    // Change icon
    if (toggleBtn.classList.contains("active")) {
      toggleIcon.classList.remove("fa-play");
      toggleIcon.classList.add("fa-briefcase");
    } else {
      toggleIcon.classList.remove("fa-briefcase");
      toggleIcon.classList.add("fa-play");
    }

    // Redirect after animation
    setTimeout(() => {
      if (toggleBtn.classList.contains("active")) {
        window.location.href = "professional.html";
      } else {
        window.location.href = "index.html";
      }
    }, 300);
  });
}

// ================= COMMENT SYSTEM =================

const commentBtns = document.querySelectorAll(".comment-btn");
const commentPopup = document.querySelector(".comment-popup");
const commentInput = document.getElementById("commentInput");
const sendComment = document.getElementById("sendComment");
const commentsList = document.querySelector(".comments-list");

let currentFeed = null;

// OPEN POPUP
commentBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    commentPopup.style.display = "grid";
    currentFeed = btn.closest(".feed");
    loadComments();
  });
});

// CLOSE POPUP (click outside)
commentPopup.addEventListener("click", (e) => {
  if (e.target.classList.contains("comment-popup")) {
    commentPopup.style.display = "none";
  }
});

// LOAD COMMENTS (per post)
function loadComments() {
  commentsList.innerHTML = "";

  let comments = JSON.parse(currentFeed.getAttribute("data-comments") || "[]");

  comments.forEach((text, index) => {
    const div = document.createElement("div");
    div.classList.add("comment");

    div.innerHTML = `
      <span>${text}</span>
      <div class="comment-actions">
        <button onclick="editComment(${index})">Edit</button>
        <button onclick="deleteComment(${index})">Delete</button>
      </div>
    `;

    commentsList.appendChild(div);
  });
}

// ADD COMMENT
sendComment.addEventListener("click", () => {
  const text = commentInput.value.trim();
  if (!text) return;

  let comments = JSON.parse(currentFeed.getAttribute("data-comments") || "[]");

  comments.push(text);
  currentFeed.setAttribute("data-comments", JSON.stringify(comments));

  commentInput.value = "";
  loadComments();
});

// DELETE COMMENT
function deleteComment(index) {
  let comments = JSON.parse(currentFeed.getAttribute("data-comments") || "[]");

  comments.splice(index, 1);
  currentFeed.setAttribute("data-comments", JSON.stringify(comments));

  loadComments();
}

// EDIT COMMENT
function editComment(index) {
  let comments = JSON.parse(currentFeed.getAttribute("data-comments") || "[]");

  let newText = prompt("Edit your comment:", comments[index]);
  if (newText !== null && newText.trim() !== "") {
    comments[index] = newText;
    currentFeed.setAttribute("data-comments", JSON.stringify(comments));
    loadComments();
  }
}

// ================= SHARE SYSTEM =================

const shareBtns = document.querySelectorAll(".share-btn");
const sharePopup = document.querySelector(".share-popup");

const copyLinkBtn = document.getElementById("copyLink");
const whatsappBtn = document.getElementById("whatsappShare");
const viewPostBtn = document.getElementById("viewPost");

let currentFeedId = "";

// OPEN POPUP
shareBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    sharePopup.style.display = "grid";

    const feed = btn.closest(".feed");
    currentFeedId = feed.id;
  });
});

// CLOSE POPUP
sharePopup.addEventListener("click", (e) => {
  if (e.target.classList.contains("share-popup")) {
    sharePopup.style.display = "none";
  }
});

// COPY LINK
copyLinkBtn.addEventListener("click", () => {
  const link = `${window.location.origin}/index.html#${currentFeedId}`;
  navigator.clipboard.writeText(link);
  alert("Link copied!");
});

// WHATSAPP SHARE
whatsappBtn.addEventListener("click", () => {
  const link = `${window.location.origin}/index.html#${currentFeedId}`;
  const url = `https://wa.me/?text=${encodeURIComponent(link)}`;
  window.open(url, "_blank");
});

// VIEW ORIGINAL POST (SMART REDIRECT)
// VIEW ORIGINAL POST (SMART REDIRECT)
viewPostBtn.addEventListener("click", () => {
  // Check if we are on the professional page by checking the body class
  const isProfessional = document.body.classList.contains("professional");

  if (isProfessional) {
    const proLinks = {
      "feed-8":
        "https://www.linkedin.com/posts/microsoft_axis-bank-is-empowering-teams-with-low-code-activity-7439905981234552832-Er9s?utm_source=share&utm_medium=member_desktop&rcm=ACoAAFBm5YEB5ap9Iey1eE5TyuJ5JGeoDrGeFv4",
      "feed-9":
        "https://www.linkedin.com/posts/deloitte_deloitteusi-deloitteusicareers-productengineering-activity-7444360304261521408-MpQN?utm_source=share&utm_medium=member_desktop&rcm=ACoAAFBm5YEB5ap9Iey1eE5TyuJ5JGeoDrGeFv4 ",
      "feed-10":
        "https://www.linkedin.com/posts/infosys_fcmostinnovative-innovationatinfosys-infosysbusinessincubator-activity-7444304560111697920-H-Pc?utm_source=share&utm_medium=member_desktop&rcm=ACoAAFBm5YEB5ap9Iey1eE5TyuJ5JGeoDrGeFv4",
    };

    const url = proLinks[currentFeedId] || "https://www.linkedin.com/";
    window.open(url, "_blank");
  } else {
    const entLinks = {
      "feed-1":
        "https://www.instagram.com/reel/C4FnJi9pRfl/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==",
      "feed-2":
        "https://www.instagram.com/reel/DVbVfT0E3Ny/?igsh=MjNxMm0wbDQwcmN2",
      "feed-3":
        "https://www.instagram.com/p/DVTkZS8CXhE/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==",
    };

    const url = entLinks[currentFeedId] || "https://www.instagram.com/";
    window.open(url, "_blank");
  }
});

// AUTO SCROLL TO SHARED POST
window.addEventListener("load", () => {
  if (window.location.hash) {
    const el = document.querySelector(window.location.hash);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  }
});

// ================= CREATE POST =================

const postForm = document.getElementById("postForm");
const postText = document.getElementById("postText");
const postImage = document.getElementById("postImage");
const feedsContainer = document.querySelector(".feeds");

postImage.addEventListener("click", () => {
  postImage.value = null;
});

postImage.addEventListener("change", () => {
  const file = postImage.files[0];
  if (!file) return;

  selectedFile = file;

  previewImage.src = URL.createObjectURL(file);
  previewContainer.style.display = "block";

  const shortName =
    file.name.length > 15 ? file.name.substring(0, 15) + "..." : file.name;
  uploadBtn.innerHTML = `<i class="fa-solid fa-image"></i> ${shortName}`;

  // Change this to ensure the buttons show every time
  document.getElementById("uploadChoice").classList.add("active");
  document.getElementById("uploadChoice").style.display = "flex"; // Force display
});

// remove button after uploading
const removeBtn = document.getElementById("removeImage");

removeBtn.addEventListener("click", () => {
  postImage.value = "";
  selectedFile = null; // Reset the selected file variable

  document.getElementById("imagePreviewContainer").style.display = "none";

  // Hide the story/post buttons
  const choiceDiv = document.getElementById("uploadChoice");
  choiceDiv.classList.remove("active");
  choiceDiv.style.display = "none";

  const uploadBtn = document.querySelector(".upload-btn");
  uploadBtn.innerHTML = `<i class="fa-solid fa-image"></i> Upload`;
});

// Load saved posts on page load
window.addEventListener("DOMContentLoaded", () => {
  loadPosts();
  setupExistingPosts(); // ✅ ADD THIS
  loadStories(); // ✅ ADD THIS LINE
});

// Submit post (UPDATED FOR MONGODB)
postForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const text = postText.value.trim();
  const file = postImage.files[0];

  if (!text && !file) return;

  const reader = new FileReader();

  // 👇 THIS ENTIRE SECTION HAS BEEN REPLACED
  reader.onload = async function () {
    const imageData = file ? reader.result : null;

    const postData = {
      text,
      image: imageData,
      authorName: localStorage.getItem("username") || "User",
      authorPic:
        localStorage.getItem("userProfilePic") || "./images/profile-1.jpg",
      authorEmail: localStorage.getItem("userEmail"),
    };

    try {
      // 1. Send it to MongoDB
      const res = await fetch("http://localhost:5000/create-post", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(postData),
      });

      const savedPost = await res.json();

      // 2. Draw it on your screen
      addPostToUI(savedPost);

      // 3. Broadcast it to everyone else in real-time
      socket.emit("send_new_post", savedPost);
    } catch (err) {
      alert("Error saving post to the database!");
    }

    // --- RESET SECTION ---
    postText.value = "";
    postImage.value = "";
    postImage.type = "text";
    postImage.type = "file";

    const uploadBtn = document.querySelector(".upload-btn");
    if (uploadBtn)
      uploadBtn.innerHTML = '<i class="fa-solid fa-image"></i> Upload';

    const previewContainer = document.getElementById("imagePreviewContainer");
    const previewImg = document.getElementById("imagePreview");
    if (previewContainer) previewContainer.style.display = "none";
    if (previewImg) previewImg.src = "";
  };

  if (file) {
    reader.readAsDataURL(file);
  } else {
    reader.onload();
  }
});

function createPost(images) {
  const text = postText.value.trim();

  const post = {
    id: Date.now().toString(), // 🔥 MAKE STRING (IMPORTANT)
    text: postText.value,
    image: imageData,
    authorEmail: localStorage.getItem("userEmail"),
    likes: 0,
  };

  savePost(post);
  addPostToUI(post);

  postText.value = "";
  postImage.value = "";

  // FORCE RESET (important trick)
  postImage.type = "text";
  postImage.type = "file";

  const uploadBtn = document.querySelector(".upload-btn");
  uploadBtn.innerHTML = '<i class="fa-solid fa-image"></i> Upload';

  const previewContainer = document.getElementById("imagePreviewContainer");
  const previewImg = document.getElementById("imagePreview");

  previewContainer.style.display = "none";
  previewImg.src = "";
}

// Save to localStorage
function savePost(post) {
  let posts = JSON.parse(localStorage.getItem("posts")) || [];
  posts.unshift(post);
  localStorage.setItem("posts", JSON.stringify(posts));
}

// Load posts
// 📥 LOAD POSTS FROM DATABASE
async function loadPosts() {
  try {
    const res = await fetch("http://localhost:5000/posts");
    const posts = await res.json();

    // Clear any old HTML before drawing the fresh posts
    feedsContainer.innerHTML = "";

    // Because the server sends them newest-first, we use appendChild instead of prepend
    // to keep them in the correct order on the screen.
    posts.forEach((post) => {
      // We do this small trick because your old addPostToUI uses prepend
      const tempDiv = document.createElement("div");
      console.log("POST OBJECT:", post);
      addPostToUI(post);
    });
  } catch (err) {
    console.log("Error loading posts from database:", err);
  }
}

function addPostToUI(post) {
  const div = document.createElement("div");
  div.classList.add("feed");
  // div.id = post.id; // 👈 NEW: Give the HTML element the exact same ID as the post object
  div.id = "post-" + (post._id || post.id);

  // Read from the post object, not the currently logged-in user
  // (We keep local storage as a fallback just in case old posts don't have this data)
  const postAuthorPic =
    post.authorPic ||
    localStorage.getItem("userProfilePic") ||
    "./images/profile-1.jpg";
  const postAuthorName =
    post.authorName || localStorage.getItem("username") || "User";

  // Check if the currently logged-in user is the one who wrote this post
  const isMyPost = post.authorEmail === localStorage.getItem("userEmail");

  div.innerHTML = `
    <div class="head">
      <div class="user">
        <div class="profile-photo">
          <img src="${postAuthorPic}" />
        </div>
        <div class="info">
          <h3>${postAuthorName}</h3>
          <small>Just now</small>
        </div>
      </div>
      
      ${
        isMyPost
          ? `
      <div class="post-menu">
        <i class="fa-solid fa-ellipsis menu-toggle"></i>
        <div class="menu-dropdown">
          <button class="delete-post">Delete</button>
        </div>
      </div>
      `
          : ""
      }
    </div>

    ${post.image ? `<div class="photo"><img src="${post.image}" /></div>` : ""}

    <div class="action-buttons">
      <div class="interaction-buttons">
        <span><i class="fa-regular fa-heart like-btn"></i></span>
        <span><i class="fa-regular fa-comment comment-btn"></i></span>
        <span><i class="fa-solid fa-share-nodes share-btn"></i></span>
      </div>
      <div class="bookmark">
        <span><i class="fa-regular fa-bookmark"></i></span>
      </div>
    </div>

    <div class="liked-by">
      <span><img src="./images/profile-2.jpg" /></span>
      <span><img src="./images/profile-3.jpg" /></span>
      <span><img src="./images/profile-4.jpg" /></span>
      <p>
        Liked by <b>Someone</b> and 
        <b class="like-count">${post.likes || 0}</b> others
      </p>
    </div>

    <div class="caption">
      <p><b>${postAuthorName}</b> ${post.text}</p>
    </div>

    <div class="comments text-muted">
      View comments
    </div>
  `;

  feedsContainer.prepend(div);

  const postId = post._id || post.id;

  attachMenuEvents(div, post._id || post.id);
  attachLikeEvent(div, postId);
  if (isMyPost) attachMenuEvents(div, postId);
  attachCommentEvent(div, postId);
}

//three dots dropdown
function attachMenuEvents(postElement, postId) {
  const toggle = postElement.querySelector(".menu-toggle");
  const dropdown = postElement.querySelector(".menu-dropdown");
  const deleteBtn = postElement.querySelector(".delete-post");

  if (!toggle || !dropdown || !deleteBtn) return; // safety

  toggle.addEventListener("click", (e) => {
    console.log("3-dot clicked");
    e.stopPropagation();

    console.log(
      "Dropdown computed style before click:",
      window.getComputedStyle(dropdown).display,
    );
    dropdown.style.display = "block"; // force for testing
    console.log("Dropdown style after click:", dropdown.style.display);

    document.querySelectorAll(".menu-dropdown").forEach((menu) => {
      // console.log(menu)
      if (menu !== dropdown) menu.style.display = "none";
    });

    // console.log(dropdown);

    // dropdown.style.display =
    //   dropdown.style.display === "block" ? "none" : "block";
    // dropdown.style.display = "block";

    // dropdown.classList.toggle("show");
    console.log(dropdown);
  });

  deleteBtn.addEventListener("click", () => {
    // 1. Instantly remove it from YOUR screen
    postElement.remove();

    // 2. Remove it from your local storage
    let posts = JSON.parse(localStorage.getItem("posts")) || [];
    posts = posts.filter(
      (p) =>
        String(p.id) !== String(postId) && String(p._id) !== String(postId),
    );
    localStorage.setItem("posts", JSON.stringify(posts));
    console.log("post to be deleted is : ", postId, posts);

    // 3. 📡 Tell Socket.io to make it vanish from everyone else's screen!
    if (typeof socket !== "undefined") {
      socket.emit("delete_post", postId);
    }

    // 4. 🗑️ Tell MongoDB to permanently erase it so it doesn't return on refresh
    fetch(`http://localhost:5000/delete-post/${postId}`, {
      method: "DELETE",
    }).catch((err) => console.log("Failed to delete from DB", err));
  });

  document.addEventListener("click", () => {
    dropdown.style.display = "none";
  });
}

//making inteeractive dropdown for old posts
function setupExistingPosts() {
  const allFeeds = document.querySelectorAll(".feed");

  allFeeds.forEach((feed, index) => {
    const ellipsis = feed.querySelector(".edit i");

    if (!ellipsis) return;
    if (!ellipsis) {
      console.log("No ellipsis found in:", feed.id);
    }

    // Wrap inside post-menu if not already
    if (!ellipsis.classList.contains("menu-toggle")) {
      ellipsis.classList.add("menu-toggle");

      const wrapper = document.createElement("div");
      wrapper.classList.add("post-menu");

      ellipsis.parentNode.insertBefore(wrapper, ellipsis);
      wrapper.appendChild(ellipsis);

      // Create dropdown
      const dropdown = document.createElement("div");
      dropdown.classList.add("menu-dropdown");

      dropdown.innerHTML = `
        <button class="delete-post">Delete</button>
      `;

      wrapper.appendChild(dropdown);
    }

    // FIX LIKE COUNT FOR OLD POSTS
    const likeText = feed.querySelector(".liked-by p");

    if (likeText && !feed.querySelector(".like-count")) {
      const match = likeText.innerText.match(/(\d[\d,]*)/);

      let count = match ? match[0].replace(/,/g, "") : "0";

      likeText.innerHTML = `
    Liked by <b>Someone</b> and 
    <b class="like-count">${count}</b> others
  `;
    }

    // Give each post an ID if missing
    if (!feed.id) {
      feed.id = "old-post-" + Date.now() + "-" + index;
    }

    attachMenuEvents(feed, feed.id);
    attachLikeEvent(feed, feed.id); // 🔥 THIS IS THE FIXf
    console.log("Processing feed:", feed.id);
  });
}

//upload button show file name

//image prewiew when uploading
// const previewContainer = document.getElementById("imagePreviewContainer");
// const previewImage = document.getElementById("imagePreview");
// const removeBtn = document.getElementById("removeImage");

removeBtn.addEventListener("click", () => {
  postImage.value = "";
  postImage.type = "text";
  postImage.type = "file";

  previewImage.src = "";
  previewContainer.style.display = "none";

  uploadBtn.innerHTML = '<i class="fa-solid fa-image"></i> Upload';
});

// FULL RESET
postText.value = "";

// FULL RESET
postImage.value = "";
postImage.type = "text";
postImage.type = "file";

// RESET BUTTON TEXT
// const uploadBtn = document.querySelector(".upload-btn");
uploadBtn.innerHTML = '<i class="fa-solid fa-image"></i> Upload';

// RESET PREVIEW
document.getElementById("imagePreviewContainer").style.display = "none";
document.getElementById("imagePreview").src = "";

// SHOW PREVIEW

//comment section
function attachCommentEvent(postElement, postId) {
  const commentBtn = postElement.querySelector(".comment-btn");

  commentBtn.addEventListener("click", () => {
    const comment = prompt("Enter your comment:");

    if (!comment) return;

    let posts = JSON.parse(localStorage.getItem("posts")) || [];
    const post = posts.find((p) => p.id === postId);

    if (!post.comments) post.comments = [];

    post.comments.push(comment);

    localStorage.setItem("posts", JSON.stringify(posts));

    alert("Comment added!");
  });
}

//share section
function attachShareEvent(postElement, post) {
  const shareBtn = postElement.querySelector(".share-btn");

  shareBtn.addEventListener("click", () => {
    const shareText = `${post.text}`;

    navigator.clipboard.writeText(shareText);

    alert("Post copied! You can paste it 🚀");
  });
}

//like count
function attachLikeEvent(postElement, postId) {
  const likeBtn = postElement.querySelector(".like-btn");
  const likeCount = postElement.querySelector(".like-count");

  if (!likeBtn || !likeCount) return;

  likeBtn.addEventListener("click", () => {
    let count = parseInt(likeCount.textContent) || 0;

    if (likeBtn.classList.contains("liked")) {
      count--;
      likeBtn.classList.remove("liked", "fa-solid");
      likeBtn.classList.add("fa-regular");
    } else {
      count++;
      likeBtn.classList.add("liked", "fa-solid");
      likeBtn.classList.remove("fa-regular");
    }

    likeCount.textContent = count;

    // OPTIONAL: save only for new posts
    let posts = JSON.parse(localStorage.getItem("posts")) || [];
    const post = posts.find((p) => String(p.id) === String(postId));

    if (post) {
      post.likes = count;
      localStorage.setItem("posts", JSON.stringify(posts));
    }
  });
}

// full screen image
// IMAGE MODAL
const modal = document.getElementById("imageModal");
const modalImg = document.getElementById("modalImg");
const closeModal = document.querySelector(".close-modal");

// OPEN IMAGE
document.addEventListener("click", function (e) {
  if (e.target.closest(".photo img")) {
    modal.style.display = "flex";
    modalImg.src = e.target.src;
  }
});

// CLOSE IMAGE
closeModal.addEventListener("click", () => {
  modal.style.display = "none";
});

// CLOSE WHEN CLICK OUTSIDE
modal.addEventListener("click", (e) => {
  if (e.target === modal) {
    modal.style.display = "none";
  }
});

//logout button
// ✅ LOGOUT FUNCTION
function logout() {
  localStorage.removeItem("loggedIn");
  window.location.href = "login.html";
}

// ================= PROFILE LOAD =================

async function loadProfile() {
  const email = localStorage.getItem("userEmail");

  console.log("Email:", email);

  if (!email) {
    console.log("No email found");
    return;
  }

  try {
    const res = await fetch(`http://localhost:5000/user/${email}`);
    const user = await res.json();

    console.log("User Data:", user);

    if (!user || !user.username) {
      console.log("Username missing in DB");
      return;
    }

    const savedPic =
      localStorage.getItem("userProfilePic") || user.profilePicture;
    if (savedPic) {
      // Update Navbar image
      document.querySelector("nav .profile-photo img").src = savedPic;
      // Update Sidebar image
      document.querySelector(".left .profile .profile-photo img").src =
        savedPic;
      // Update Create Post image
      document.querySelector(".create-post .profile-photo img").src = savedPic;

      // Save it locally for snappy loading
      localStorage.setItem("userProfilePic", savedPic);
    }

    const nameEl = document.getElementById("profileName");
    const usernameEl = document.getElementById("profileUsername");

    if (nameEl) nameEl.innerText = user.name;
    if (usernameEl) usernameEl.innerText = "@" + user.username;

    // 🔥 STORE USERNAME FOR POSTS
    localStorage.setItem("username", user.username);
  } catch (err) {
    console.log("Error:", err);
  }
}

// RUN ON PAGE LOAD
window.addEventListener("DOMContentLoaded", loadProfile);

// 🔗 OPEN PROFILE PAGE
function openProfile() {
  window.location.href = "profile.html";
}

// 📡 LISTEN FOR REAL-TIME POSTS FROM OTHERS
socket.on("receive_new_post", (newPost) => {
  const feedsContainer = document.querySelector(".feeds");
  if (feedsContainer) {
    addPostToUI(newPost);
  }
});

// 📡 LISTEN FOR REAL-TIME DELETIONS FROM OTHERS
// 📡 LISTEN FOR REAL-TIME DELETIONS FROM OTHERS
if (typeof socket !== "undefined") {
  socket.on("receive_delete_post", (postId) => {
    // 1. Find the post on the screen and make it vanish instantly
    const postToRemove = document.getElementById("post-" + postId);
    if (postToRemove) {
      postToRemove.remove();
    }

    // 2. Remove it from local storage so it doesn't come back on refresh
    let posts = JSON.parse(localStorage.getItem("posts")) || [];
    posts = posts.filter(
      (p) =>
        String(p.id) !== String(postId) && String(p._id) !== String(postId),
    );
    localStorage.setItem("posts", JSON.stringify(posts));
  });
}

// DELETE STORY
async function deleteStory(id) {
  await fetch(`http://localhost:5000/delete-story/${id}`, {
    method: "DELETE",
  });
}

// REALTIME
socket.on("newStory", loadStories);
socket.on("storyDeleted", loadStories);

function uploadAsPost() {
  document.getElementById("uploadChoice").style.display = "none";
}

// ================= STORY FUNCTIONS =================

async function uploadAsStory() {
  if (!selectedFile) return alert("Select image first");

  const email = localStorage.getItem("userEmail");

  const resUser = await fetch(`http://localhost:5000/user/${email}`);
  const user = await resUser.json();

  const reader = new FileReader();

  reader.onload = async () => {
    const base64Image = reader.result;

    await fetch("http://localhost:5000/create-story", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        image: base64Image,
        authorEmail: email,
        authorName: user.username,
        authorPic: user.profilePicture,
      }),
    });
  };

  reader.readAsDataURL(selectedFile);
  resetUploadUI();
}

function uploadAsPost() {
  document.getElementById("uploadChoice").style.display = "none";
}

function resetUploadUI() {
  // clear file
  document.getElementById("postImage").value = "";
  selectedFile = null;

  // hide preview
  document.getElementById("imagePreviewContainer").style.display = "none";

  // hide buttons
  const choiceDiv = document.getElementById("uploadChoice");
  choiceDiv.classList.remove("active");
  choiceDiv.style.display = "none";

  // reset upload button text
  document.querySelector(".upload-btn").innerHTML =
    `<i class="fa-solid fa-image"></i> Upload`;
}

// LOAD STORIES
async function loadStories() {
  const res = await fetch("http://localhost:5000/stories");
  const stories = await res.json();

  const container = document.getElementById("storiesContainer");
  container.innerHTML = "";

  stories.forEach((story) => {
    addStoryToUI(story);
  });
}

// ADD STORY TO UI
function addStoryToUI(story) {
  const container = document.getElementById("storiesContainer");

  const div = document.createElement("div");
  div.classList.add("story");

  div.style.backgroundImage = `url(${story.image})`;

  div.innerHTML = `
    <div class="profile-photo">
      <img src="${story.authorPic}" />
    </div>
    <p class="name">${story.authorName}</p>
  `;

  div.onclick = () => openStoryViewer(story);

  container.appendChild(div);
}

// OPEN STORY
function openStoryViewer(story) {
  const viewer = document.getElementById("storyViewer");
  const img = document.getElementById("storyImage");
  const deleteBtn = document.getElementById("deleteStoryBtn");

  viewer.style.display = "flex";
  img.src = story.image;

  const userEmail = localStorage.getItem("userEmail");

  if (story.authorEmail === userEmail) {
    deleteBtn.style.display = "block";

    deleteBtn.onclick = async () => {
      await fetch(`http://localhost:5000/delete-story/${story._id}`, {
        method: "DELETE",
      });

      viewer.style.display = "none";
      loadStories();
    };
  } else {
    deleteBtn.style.display = "none";
  }
}

// CLOSE STORY
document.getElementById("closeStory").onclick = () => {
  document.getElementById("storyViewer").style.display = "none";
};

// INITIAL LOAD
loadStories();
