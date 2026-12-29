const toast = document.querySelector(".toast");
let toastTimer;

function showToast(message) {
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("visible");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove("visible"), 2400);
}

const demoConversations = {
  "Sophie Turner": [
    { text: "Hey! Are we still on for coffee this weekend?", direction: "incoming" },
    { text: "Absolutely! I found a new little place downtown ☕", direction: "outgoing" },
    { text: "That sounds perfect!", direction: "incoming" }
  ],
  "Jordan Lee": [
    { text: "The trail from yesterday was amazing!", direction: "incoming" },
    { text: "I know—let's do it again soon.", direction: "outgoing" }
  ],
  "Maya Patel": [
    { text: "Are you free Saturday morning?", direction: "incoming" },
    { text: "Yes! Let's plan something fun.", direction: "outgoing" }
  ],
  "Chris Evans": [
    { text: "Thanks for sharing those photos!", direction: "outgoing" },
    { text: "Of course. I'll send you the rest later.", direction: "incoming" }
  ]
};

function renderConversation(name) {
  const messages = document.querySelector(".chat-messages");
  if (!messages) return;
  const history = getConversationHistory(name);
  messages.replaceChildren();
  const date = document.createElement("p");
  date.className = "chat-date";
  date.textContent = "TODAY";
  messages.append(date);
  history.forEach(({ text, direction }) => {
    const bubble = document.createElement("div");
    bubble.className = `message-bubble ${direction}`;
    bubble.textContent = text;
    messages.append(bubble);
  });
}

function updateNotificationView() {
  const filter = document.body.dataset.notificationFilter || "all";
  const notifications = document.querySelectorAll("[data-notification]");
  notifications.forEach((notification) => {
    notification.hidden = filter === "unread" && !notification.classList.contains("unread");
  });
  const count = document.querySelector("#unread-count");
  if (count) {
    count.textContent = String(document.querySelectorAll(".notification-card.unread").length);
  }
}

function addComment(form) {
  const input = form.elements.comment;
  const text = input.value.trim();
  if (!text) {
    input.focus();
    return;
  }

  const post = form.closest("[data-post]");
  const comment = document.createElement("div");
  comment.className = "comment";
  const avatar = document.createElement("span");
  avatar.className = "avatar avatar-small";
  avatar.setAttribute("aria-hidden", "true");
  avatar.style.setProperty("--avatar", "url('https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80')");
  const bubble = document.createElement("div");
  bubble.className = "comment-bubble";
  const name = document.createElement("strong");
  name.textContent = "Alex Morgan";
  const message = document.createElement("p");
  message.textContent = text;
  bubble.append(name, message);
  comment.append(avatar, bubble);

  const list = post.querySelector(".comment-list");
  if (list) {
    list.append(comment);
  } else {
    const quickComment = post.querySelector(".quick-comment");
    quickComment.before(comment);
    comment.classList.add("feed-comment");
  }
  const count = post.querySelector(".comment-count, .post-meta > a");
  if (count) {
    const current = count.textContent.match(/(\d+)\s+comments?(?:\s+·\s+(\d+)\s+shares?)?/i);
    const comments = Number(current?.[1] || 0) + 1;
    const shares = Number(current?.[2] || 0);
    count.textContent = `${comments} comments · ${shares} shares`;
  }
  input.value = "";
  input.focus();
}

function createPost(text, imageUrl) {
  const post = document.createElement("article");
  post.className = "post card";
  post.dataset.post = "";

  const header = document.createElement("div");
  header.className = "post-header";
  const avatarLink = document.createElement("a");
  avatarLink.className = "avatar";
  avatarLink.href = "profile.html";
  avatarLink.style.setProperty("--avatar", "url('https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80')");
  const author = document.createElement("div");
  author.className = "post-author";
  const authorLink = document.createElement("a");
  authorLink.href = "profile.html";
  const name = document.createElement("strong");
  name.textContent = "Alex Morgan";
  authorLink.append(name);
  const time = document.createElement("span");
  time.textContent = "Just now · ◎";
  author.append(authorLink, time);
  const menu = document.createElement("button");
  menu.className = "icon-button post-menu";
  menu.dataset.action = "post-menu";
  menu.setAttribute("aria-label", "Post options");
  menu.textContent = "···";
  header.append(avatarLink, author, menu);

  const copy = document.createElement("p");
  copy.className = "post-copy";
  copy.textContent = text;
  const meta = document.createElement("div");
  meta.className = "post-meta";
  const reaction = document.createElement("span");
  reaction.className = "reaction-stack";
  const like = document.createElement("span");
  like.className = "reaction-like";
  like.textContent = "♥";
  reaction.append(like);
  const count = document.createElement("span");
  count.className = "reaction-count";
  count.textContent = "0";
  const commentCount = document.createElement("a");
  commentCount.href = "post.html";
  commentCount.textContent = "0 comments · 0 shares";
  meta.append(reaction, count, commentCount);

  const divider = document.createElement("div");
  divider.className = "card-divider";
  const actions = document.createElement("div");
  actions.className = "post-actions";
  const likeButton = document.createElement("button");
  likeButton.className = "like-button";
  likeButton.dataset.action = "like";
  likeButton.innerHTML = "<span>♡</span> Like";
  const commentLink = document.createElement("a");
  commentLink.href = "post.html";
  commentLink.innerHTML = "<span>▢</span> Comment";
  const shareButton = document.createElement("button");
  shareButton.dataset.action = "share";
  shareButton.innerHTML = "<span>↗</span> Share";
  actions.append(likeButton, commentLink, shareButton);

  const quickComment = document.createElement("div");
  quickComment.className = "quick-comment";
  const commentAvatar = avatarLink.cloneNode();
  commentAvatar.className = "avatar avatar-tiny";
  const commentForm = document.createElement("form");
  commentForm.dataset.commentForm = "";
  const commentInput = document.createElement("input");
  commentInput.name = "comment";
  commentInput.placeholder = "Write a comment...";
  commentInput.setAttribute("aria-label", "Write a comment");
  const send = document.createElement("button");
  send.setAttribute("aria-label", "Send comment");
  send.textContent = "➤";
  commentForm.append(commentInput, send);
  quickComment.append(commentAvatar, commentForm);

  post.append(header, copy);
  if (imageUrl) {
    const image = document.createElement("img");
    image.className = "post-image";
    image.src = imageUrl;
    image.alt = "Photo shared by Alex Morgan";
    post.append(image);
  }
  post.append(meta, divider, actions, quickComment);
  return post;
}

document.addEventListener("click", (event) => {
  const target = event.target.closest("[data-action]");
  if (!target) return;

  switch (target.dataset.action) {
    case "like": {
      const liked = target.classList.toggle("liked");
      target.querySelector("span").textContent = liked ? "♥" : "♡";
      const post = target.closest("[data-post]");
      const count = post.querySelector(".reaction-count");
      if (count) {
        const amount = Number(count.textContent) + (liked ? 1 : -1);
        count.textContent = String(Math.max(0, amount));
      }
      break;
    }
    case "share":
      showToast("Your post is ready to share.");
      break;
    case "compose":
      document.querySelector(".composer-dialog")?.showModal();
      document.querySelector("#post-message")?.focus();
      break;
    case "photo":
      document.querySelector("#post-photo")?.click();
      break;
    case "feeling":
      showToast("Add a feeling to your post.");
      break;
    case "notify":
      showToast("You're all caught up!");
      break;
    case "menu":
      document.body.classList.toggle("menu-open");
      showToast(document.body.classList.contains("menu-open") ? "Menu opened." : "Menu closed.");
      break;
    case "more":
    case "post-menu":
      showToast("More options are coming soon.");
      break;
    case "stories":
      showToast("You've seen all recent stories.");
      break;
    case "search-contacts":
      showToast("Start typing in search to find people.");
      document.querySelector("#site-search")?.focus();
      break;
    case "focus-comment":
      document.querySelector("[data-comment-form] input")?.focus();
      break;
    case "close-composer":
      target.closest("dialog")?.close();
      break;
    case "toggle-password": {
      const password = document.querySelector(`#${target.dataset.target}`);
      if (!password) break;
      const visible = password.type === "text";
      password.type = visible ? "password" : "text";
      target.textContent = visible ? "Show" : "Hide";
      target.setAttribute("aria-label", visible ? "Show password" : "Hide password");
      target.setAttribute("aria-pressed", String(!visible));
      break;
    }
    case "edit-profile":
      showToast("Profile editing is coming soon.");
      break;
    case "add-friend":
      if (target.textContent.trim() === "Confirm") {
        target.textContent = "Friends";
        target.classList.remove("button-primary");
        target.classList.add("button-secondary");
        target.disabled = true;
        showToast("Friend request confirmed.");
      } else if (target.textContent.trim() === "Add friend") {
        target.textContent = "Request sent";
        target.disabled = true;
        showToast("Friend request sent.");
      }
      break;
    case "add-story":
      target.textContent = target.dataset.added === "true" ? "＋ Add to story" : "✓ Added to story";
      target.dataset.added = target.dataset.added === "true" ? "false" : "true";
      break;
    case "dismiss":
      target.closest(".person-card")?.remove();
      showToast("Suggestion removed.");
      break;
    case "watch": {
      const playing = target.classList.toggle("playing");
      const playButton = target.querySelector(".play-button");
      if (playButton) playButton.textContent = playing ? "Ⅱ" : "▶";
      showToast(playing ? "Video preview playing." : "Video preview paused.");
      break;
    }
    case "listing":
      showToast("Listing details are available from the seller.");
      break;
    case "save-listing": {
      const saved = target.classList.toggle("is-saved");
      target.textContent = saved ? "♥" : "♡";
      target.setAttribute("aria-pressed", String(saved));
      target.setAttribute("aria-label", saved ? "Remove from saved listings" : "Save listing");
      updateMarketplaceListings();
      showToast(saved ? "Listing saved." : "Listing removed from saved.");
      break;
    }
    case "filter-listings":
      document.querySelectorAll(".marketplace-filter").forEach((filter) => filter.classList.remove("selected"));
      target.classList.add("selected");
      document.body.dataset.listingFilter = target.dataset.filter;
      updateMarketplaceListings();
      break;
    case "clear-marketplace":
      document.querySelector("#market-search").value = "";
      document.querySelector("#site-search").value = "";
      document.querySelector("#listing-sort").value = "featured";
      document.body.dataset.listingFilter = "all";
      document.querySelectorAll(".marketplace-filter").forEach((filter) => filter.classList.toggle("selected", filter.dataset.filter === "all"));
      updateMarketplaceListings();
      break;
    case "sell":
      showToast("Create listing is ready.");
      break;
    case "join-group":
      target.textContent = "Joined";
      target.disabled = true;
      showToast("You joined the group.");
      break;
    case "create-group":
      document.querySelector(".group-dialog")?.showModal();
      document.querySelector("#group-name")?.focus();
      break;
    case "close-group-dialog":
      target.closest("dialog")?.close();
      break;
    case "mark-read":
      document.querySelectorAll(".notification-card.unread").forEach((notification) => notification.classList.remove("unread"));
      document.querySelectorAll(".notification-unread").forEach((dot) => dot.remove());
      updateNotificationView();
      showToast("Notifications marked as read.");
      break;
    case "filter-notifications":
      document.querySelectorAll("[data-filter]").forEach((filter) => filter.classList.remove("selected"));
      target.classList.add("selected");
      document.body.dataset.notificationFilter = target.dataset.filter;
      updateNotificationView();
      break;
    case "read-notification": {
      const notification = target.closest("[data-notification]");
      notification.classList.remove("unread");
      notification.querySelector(".notification-unread")?.remove();
      updateNotificationView();
      break;
    }
    case "dismiss-notification":
      target.closest("[data-notification]")?.remove();
      updateNotificationView();
      break;
    case "notification-settings":
      showToast("Notification settings are coming soon.");
      break;
    case "new-message":
      document.querySelector("#chat-search")?.focus();
      showToast("Choose someone to start a conversation.");
      break;
    case "select-chat":
      document.querySelectorAll(".conversation").forEach((conversation) => conversation.classList.remove("selected"));
      target.classList.add("selected");
      target.querySelector(".unread-dot")?.remove();
      document.querySelector(".chat-header strong").textContent = target.dataset.chatName;
      document.querySelector(".chat-header .avatar").style.setProperty("--avatar", target.querySelector(".avatar").style.getPropertyValue("--avatar"));
      renderConversation(target.dataset.chatName);
      break;
  }
});

document.addEventListener("submit", (event) => {
  const groupForm = event.target.closest("[data-group-form]");
  if (groupForm) {
    event.preventDefault();
    const name = groupForm.elements.name.value.trim();
    const description = groupForm.elements.description.value.trim();
    const privacy = groupForm.elements.privacy.value;
    const groupList = document.querySelector("[data-group-list]");
    if (!name || !groupList) return;

    const row = document.createElement("a");
    row.className = "group-row";
    row.href = "#your-groups";
    row.title = description;
    const avatar = document.createElement("span");
    avatar.className = "group-avatar";
    avatar.textContent = name.charAt(0).toUpperCase();
    const details = document.createElement("span");
    const groupName = document.createElement("strong");
    groupName.textContent = name;
    const meta = document.createElement("small");
    meta.textContent = `${privacy} group · Created just now`;
    details.append(groupName, meta);
    const arrow = document.createElement("span");
    arrow.className = "group-chevron";
    arrow.textContent = "›";
    row.append(avatar, details, arrow);
    groupList.prepend(row);

    const shortcut = document.createElement("a");
    shortcut.className = "sidebar-choice";
    shortcut.href = "#your-groups";
    const shortcutAvatar = avatar.cloneNode();
    const shortcutName = document.createElement("strong");
    shortcutName.textContent = name;
    shortcut.append(shortcutAvatar, shortcutName);
    document.querySelector(".page-sidebar").append(shortcut);

    groupForm.reset();
    groupForm.closest("dialog").close();
    showToast("Your group was created.");
    return;
  }

  const messageForm = event.target.closest("[data-message-form]");
  if (messageForm) {
    event.preventDefault();
    const input = messageForm.elements.message;
    const text = input.value.trim();
    if (!text) return;
    const activeConversation = document.querySelector(".chat-header strong").textContent;
    const storageKey = `friendspace.chat.${activeConversation}`;
    const history = getConversationHistory(activeConversation);
    history.push({ text, direction: "outgoing" });
    sessionStorage.setItem(storageKey, JSON.stringify(history));
    const bubble = document.createElement("div");
    bubble.className = "message-bubble outgoing";
    bubble.textContent = text;
    const messages = document.querySelector(".chat-messages");
    messages.append(bubble);
    messages.scrollTop = messages.scrollHeight;
    document.querySelector(".conversation.selected small").textContent = `You: ${text} · now`;
    input.value = "";
    input.focus();
    return;
  }

  const authForm = event.target.closest("[data-login-form]");
  if (authForm) {
    event.preventDefault();
    authForm.querySelector(".auth-message").textContent = "This is a front-end demo. Accounts are not connected.";
    return;
  }

  const postForm = event.target.closest("[data-post-form]");
  if (postForm) {
    event.preventDefault();
    const message = postForm.elements.message.value.trim();
    const photo = postForm.elements.photo.files[0];
    if (!message && !photo) {
      postForm.elements.message.focus();
      return;
    }
    const feed = document.querySelector(".feed-column, .profile-feed");
    const firstPost = feed?.querySelector("[data-post]");
    if (!firstPost) return;
    const imageUrl = photo ? URL.createObjectURL(photo) : "";
    firstPost.before(createPost(message, imageUrl));
    postForm.reset();
    postForm.closest("dialog").close();
    showToast("Your post was shared.");
    return;
  }

  const form = event.target.closest("[data-comment-form]");
  if (!form) return;
  event.preventDefault();
  addComment(form);
});

document.querySelector("#post-photo")?.addEventListener("change", (event) => {
  if (!event.currentTarget.files.length) return;
  document.querySelector(".composer-dialog")?.showModal();
  document.querySelector("#post-message")?.focus();
});

function filterElements(input, selector) {
  const query = input.value.trim().toLocaleLowerCase();
  document.querySelectorAll(selector).forEach((element) => {
    element.hidden = Boolean(query) && !element.textContent.toLocaleLowerCase().includes(query);
  });
}

function getConversationHistory(name) {
  const savedHistory = sessionStorage.getItem(`friendspace.chat.${name}`);
  const history = savedHistory ? JSON.parse(savedHistory) : demoConversations[name] || [];
  if (!Array.isArray(history)) {
    throw new TypeError(`Saved chat history for ${name} is invalid.`);
  }
  return history;
}

function updateMarketplaceListings() {
  const search = document.querySelector("#market-search")?.value || document.querySelector("#site-search")?.value || "";
  const query = search.trim().toLocaleLowerCase();
  const filter = document.body.dataset.listingFilter || "all";
  const listings = Array.from(document.querySelectorAll("[data-listing]"));
  listings.forEach((listing) => {
    const saveButton = listing.querySelector("[data-action='save-listing']");
    const saved = saveButton?.classList.contains("is-saved");
    const matchesQuery = listing.textContent.toLocaleLowerCase().includes(query);
    listing.hidden = !matchesQuery || (filter === "saved" && !saved);
  });
  const visibleCount = listings.filter((listing) => !listing.hidden).length;
  const countLabel = document.querySelector("#listing-count");
  if (countLabel) {
    countLabel.textContent = `${visibleCount} ${visibleCount === 1 ? "find" : "nearby finds"}`;
  }
  const emptyState = document.querySelector("[data-marketplace-empty]");
  if (emptyState) {
    emptyState.hidden = visibleCount > 0;
    const description = emptyState.querySelector("p");
    description.textContent = filter === "saved" && !query
      ? "Save a listing to keep it handy, or browse all nearby finds."
      : "Try another search or clear your filters to see all nearby finds.";
  }
  const clearButton = document.querySelector("[data-action='clear-marketplace']");
  if (clearButton) {
    clearButton.hidden = !query && filter === "all";
  }
  const sort = document.querySelector("#listing-sort")?.value || "featured";
  const direction = sort === "price-low" ? 1 : -1;
  listings.sort((first, second) => sort === "featured"
    ? Number(first.dataset.featuredOrder) - Number(second.dataset.featuredOrder)
    : direction * (Number(first.dataset.price) - Number(second.dataset.price)));
  const grid = document.querySelector(".listing-grid");
  listings.forEach((listing) => grid.append(listing));
}

document.querySelector("#site-search")?.addEventListener("input", (event) => {
  filterElements(event.currentTarget, "[data-post], [data-video], [data-notification], .person-card, .group-card, .conversation");
  updateMarketplaceListings();
});

document.querySelector("#market-search")?.addEventListener("input", (event) => {
  updateMarketplaceListings();
});

document.querySelector("#listing-sort")?.addEventListener("change", updateMarketplaceListings);

document.querySelector("#watch-search")?.addEventListener("input", (event) => {
  filterElements(event.currentTarget, "[data-video]");
});

document.querySelector("#chat-search")?.addEventListener("input", (event) => {
  filterElements(event.currentTarget, ".conversation");
});

const signupPassword = document.querySelector("#signup-password");
const signupConfirmation = document.querySelector("#signup-confirm-password");

function updateSignupPasswordFeedback() {
  if (!signupPassword || !signupConfirmation) return;
  const password = signupPassword.value;
  const confirmation = signupConfirmation.value;
  const score = [
    password.length >= 8,
    /[A-Z]/.test(password),
    /\d/.test(password),
    /[^A-Za-z0-9]/.test(password)
  ].filter(Boolean).length;
  const strength = document.querySelector("[data-password-strength]");
  strength.textContent = password ? `Password strength: ${score < 3 ? "Weak" : score === 3 ? "Good" : "Strong"}` : "";
  const matches = !confirmation || password === confirmation;
  signupConfirmation.setCustomValidity(matches ? "" : "Passwords do not match.");
  document.querySelector("[data-password-match]").textContent = matches || !confirmation ? "" : "Passwords do not match.";
}

signupPassword?.addEventListener("input", updateSignupPasswordFeedback);
signupConfirmation?.addEventListener("input", updateSignupPasswordFeedback);

updateNotificationView();

/* Keep the feed search scoped to posts when running on the home/profile screens. */
