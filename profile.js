// 🔐 protect page
if (!localStorage.getItem("loggedIn")) {
  window.location.href = "login.html";
}

// 👤 LOAD USER DATA
// 👤 LOAD USER DATA (BULLETPROOF VERSION)
async function loadProfilePage() {
  const email = localStorage.getItem("userEmail");

  try {
    const res = await fetch(`http://localhost:5000/user/${email}`);
    const user = await res.json();

    document.getElementById("pName").innerText = user.name;
    document.getElementById("pUsername").innerText = "@" + user.username;

    // 🔥 BULLETPROOF IMAGE LOADING 🔥
    // Check local storage first (for instant load), then fallback to database
    const savedPic =
      localStorage.getItem("userProfilePic") || user.profilePicture;

    if (savedPic) {
      document.getElementById("mainProfilePic").src = savedPic;
      // Re-save to local storage just to ensure everything stays perfectly synced
      localStorage.setItem("userProfilePic", savedPic);
    }
  } catch (err) {
    console.log("Error loading profile");
  }
}

// 📝 LOAD USER POSTS
// 📝 LOAD USER POSTS
function loadUserPosts() {
  // 1. Get all posts and the currently logged-in user's email
  const allPosts = JSON.parse(localStorage.getItem("posts")) || [];
  const userEmail = localStorage.getItem("userEmail");

  // 2. FILTER: Only keep the posts that belong to this specific email
  const posts = allPosts.filter((post) => post.authorEmail === userEmail);

  const container = document.getElementById("userPosts");
  const count = document.getElementById("postCount");

  container.innerHTML = "";

  // 3. Update the post count on the profile to show ONLY their posts
  count.innerText = posts.length;

  posts.forEach((post) => {
    const div = document.createElement("div");

    div.innerHTML = `
      ${post.image ? `<img src="${post.image}" />` : ""}
    `;

    container.appendChild(div);
  });
}

// 🔙 BACK BUTTON
function goHome() {
  window.location.href = "index.html";
}

// RUN
loadProfilePage();
loadUserPosts();

// ================= IG TABS LOGIC =================
const igTabs = document.querySelectorAll(".ig-tab");
const postsGrid = document.getElementById("userPosts");

igTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    // 1. Remove 'active' class from all tabs
    igTabs.forEach((t) => t.classList.remove("active"));

    // 2. Add 'active' class to the clicked tab
    tab.classList.add("active");

    // 3. Get the name of the tab clicked (POSTS, REELS, SAVED, TAGGED)
    const tabName = tab.innerText.trim();

    // 4. Swap the content based on the tab
    if (tabName === "POSTS") {
      // Reload the actual user posts
      loadUserPosts();
    } else if (tabName === "REELS") {
      postsGrid.innerHTML = `
        <div style="grid-column: 1 / -1; text-align: center; padding: 4rem 1rem; color: #000;">
          <i class="fa-solid fa-clapperboard" style="font-size: 3.5rem; color: #000; margin-bottom: 1rem;"></i>
          <h2 style="font-size: 1.5rem; font-weight: 800; margin-bottom: 0.5rem;">Share a moment with the world</h2>
          <p style="color: #737373; font-weight: 600;">Create your first reel</p>
        </div>
      `;
    } else if (tabName === "SAVED") {
      postsGrid.innerHTML = `
        <div style="grid-column: 1 / -1; text-align: center; padding: 4rem 1rem; color: #000;">
          <i class="fa-regular fa-bookmark" style="font-size: 3.5rem; color: #000; margin-bottom: 1rem;"></i>
          <h2 style="font-size: 1.5rem; font-weight: 800; margin-bottom: 0.5rem;">Save</h2>
          <p style="color: #737373; font-weight: 600;">Save photos and videos that you want to see again.</p>
        </div>
      `;
    } else if (tabName === "TAGGED") {
      postsGrid.innerHTML = `
        <div style="grid-column: 1 / -1; text-align: center; padding: 4rem 1rem; color: #000;">
          <i class="fa-solid fa-user-tag" style="font-size: 3.5rem; color: #000; margin-bottom: 1rem;"></i>
          <h2 style="font-size: 1.5rem; font-weight: 800; margin-bottom: 0.5rem;">Photos of you</h2>
          <p style="color: #737373; font-weight: 600;">When people tag you in photos, they'll appear here.</p>
        </div>
      `;
    }
  });
});

// 📸 HANDLE PROFILE PICTURE UPLOAD
const profilePicInput = document.getElementById("profilePicInput");
const mainProfilePic = document.getElementById("mainProfilePic");

if (profilePicInput) {
  profilePicInput.addEventListener("change", function () {
    const file = this.files[0];
    if (!file) return;

    const reader = new FileReader();

    reader.onload = async function () {
      const base64Image = reader.result;

      // 1. Show preview instantly on the screen
      mainProfilePic.src = base64Image;

      // 2. Send to backend
      const email = localStorage.getItem("userEmail");

      try {
        const res = await fetch(
          "http://localhost:5000/update-profile-picture",
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email: email, profilePicture: base64Image }),
          },
        );

        const data = await res.json();
        console.log(data.message);

        // 3. Save to localStorage so index.html can use it instantly too
        localStorage.setItem("userProfilePic", base64Image);
      } catch (err) {
        alert("❌ Failed to save profile picture to server.");
      }
    };

    // This triggers the reader.onload function above
    reader.readAsDataURL(file);
  });
}
