const BASE_URL = "http://localhost:8080/api/users";

async function handleResponse(response) {
    if (!response.ok) {
        throw new Error("Request failed");
    }
    return response.json();
}

export const registerUser = async (username, password) => {
    const response = await fetch(`${BASE_URL}/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
    });
    return handleResponse(response);
};

export const loginUser = async (username, password) => {
    const response = await fetch(`${BASE_URL}/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
    });
    return handleResponse(response);
};

export const updateProfilePicture = async (userId, url) => {
    const response = await fetch(`${BASE_URL}/${userId}/profile-picture`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url }),
    });
    return handleResponse(response);
};

export const getProfile = async (userId, currentUserId) => {
    const response = await fetch(`${BASE_URL}/get-profile`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId, currentUserId }),
    });
    return handleResponse(response);
};

export const searchUsers = async (query, currentUserId) => {
    const response = await fetch(`${BASE_URL}/search`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query, currentUserId }),
    });
    return handleResponse(response);
};

export const followUser = async (followerId, followingId) => {
    const response = await fetch(`${BASE_URL}/follow`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ followerId, followingId }),
    });
    return handleResponse(response);
};

export const unfollowUser = async (followerId, followingId) => {
    const response = await fetch(`${BASE_URL}/unfollow`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ followerId, followingId }),
    });
    return handleResponse(response);
};

export const getFollowing = async (userId) => {
    const response = await fetch(`${BASE_URL}/${userId}/following`);
    return handleResponse(response);
};

export const getFollowers = async (userId) => {
    const response = await fetch(`${BASE_URL}/${userId}/followers`);
    return handleResponse(response);
};

export const createPost = async (userId, content) => {
    const response = await fetch(`${BASE_URL}/posts`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId, content }),
    });
    return handleResponse(response);
};

export const getFeed = async (userId) => {
    const response = await fetch(`${BASE_URL}/${userId}/feed`);
    return handleResponse(response);
};

export const getUserPosts = async (profileUserId, currentUserId) => {
    const response = await fetch(
        `${BASE_URL}/${profileUserId}/posts?currentUserId=${currentUserId}`
    );
    return handleResponse(response);
};

export const getSuggestedUsers = async (userId) => {
    const response = await fetch(`${BASE_URL}/${userId}/suggested`);
    return handleResponse(response);
};

export const likePost = async (userId, postId) => {
    const response = await fetch(`${BASE_URL}/posts/like`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId, postId }),
    });
    return handleResponse(response);
};

export const unlikePost = async (userId, postId) => {
    const response = await fetch(`${BASE_URL}/posts/unlike`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId, postId }),
    });
    return handleResponse(response);
};

export const addComment = async (userId, postId, content) => {
    const response = await fetch(`${BASE_URL}/posts/comment`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId, postId, content }),
    });
    return handleResponse(response);
};