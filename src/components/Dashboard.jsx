import { useEffect, useState } from "react";
import {
    getProfile,
    createPost,
    getFeed,
    updateProfilePicture,
    searchUsers,
    followUser,
    unfollowUser,
    likePost,
    unlikePost,
    addComment,
} from "../api/socialApi";

function Dashboard({ user }) {
    const [profilePicUrl, setProfilePicUrl] = useState(user.profilePictureUrl || "");
    const [stats, setStats] = useState({
        postsCount: 0,
        followersCount: 0,
        followingCount: 0,
    });

    const [feedPosts, setFeedPosts] = useState([]);
    const [showPostModal, setShowPostModal] = useState(false);
    const [postText, setPostText] = useState("");

    const [pictureUrlInput, setPictureUrlInput] = useState("");
    const [searchText, setSearchText] = useState("");
    const [searchResults, setSearchResults] = useState([]);
    const [commentInputs, setCommentInputs] = useState({});

    const loadData = async () => {
        try {
            const profile = await getProfile(user.id, user.id);
            if (profile.success) {
                setProfilePicUrl(profile.profilePictureUrl || "");
                setStats({
                    postsCount: profile.postsCount,
                    followersCount: profile.followersCount,
                    followingCount: profile.followingCount,
                });
            }

            const feed = await getFeed(user.id);
            setFeedPosts(feed);
        } catch (error) {
            console.error(error);
            alert("Failed to load dashboard data");
        }
    };

    useEffect(() => {
        loadData();
    }, []);

    const handleUpdateProfilePicture = async () => {
        if (!pictureUrlInput.trim()) {
            alert("Enter image URL first");
            return;
        }

        try {
            const data = await updateProfilePicture(user.id, pictureUrlInput.trim());
            if (data.success) {
                setProfilePicUrl(pictureUrlInput.trim());
                setPictureUrlInput("");
            } else {
                alert(data.errorMessage || "Failed to update profile picture");
            }
        } catch (error) {
            console.error(error);
            alert("Server error");
        }
    };

    const handleCreatePost = async () => {
        if (!postText.trim()) {
            alert("Write something first");
            return;
        }

        try {
            const data = await createPost(user.id, postText.trim());
            if (data.success) {
                setPostText("");
                setShowPostModal(false);
                await loadData();
            } else {
                alert(data.errorMessage || "Failed to create post");
            }
        } catch (error) {
            console.error(error);
            alert("Server error");
        }
    };

    const handleSearchUsers = async () => {
        try {
            const results = await searchUsers(searchText, user.id);
            setSearchResults(results);
        } catch (error) {
            console.error(error);
            alert("Failed to search users");
        }
    };

    const handleToggleFollow = async (targetUser) => {
        try {
            if (targetUser.following) {
                await unfollowUser(user.id, targetUser.id);
            } else {
                await followUser(user.id, targetUser.id);
            }

            await handleSearchUsers();
            await loadData();
        } catch (error) {
            console.error(error);
            alert("Failed to update follow status");
        }
    };

    const handleToggleLike = async (post) => {
        try {
            if (post.likedByCurrentUser) {
                await unlikePost(user.id, post.id);
            } else {
                await likePost(user.id, post.id);
            }

            await loadData();
        } catch (error) {
            console.error(error);
            alert("Failed to update like");
        }
    };

    const handleCommentChange = (postId, value) => {
        setCommentInputs((prev) => ({
            ...prev,
            [postId]: value,
        }));
    };

    const handleAddComment = async (postId) => {
        const content = commentInputs[postId]?.trim();

        if (!content) {
            alert("Write a comment first");
            return;
        }

        try {
            const data = await addComment(user.id, postId, content);
            if (data.success) {
                setCommentInputs((prev) => ({
                    ...prev,
                    [postId]: "",
                }));
                await loadData();
            } else {
                alert(data.errorMessage || "Failed to add comment");
            }
        } catch (error) {
            console.error(error);
            alert("Server error");
        }
    };

    return (
        <div className="dashboard-page">
            <div className="profile-card">
                <div className="profile-header">
                    <div className="profile-img-wrapper">
                        <img
                            src={profilePicUrl || "https://via.placeholder.com/120"}
                            alt="profile"
                            className="profile-img"
                        />
                    </div>

                    <div>
                        <h2>{user.username}</h2>
                        <p className="username">@{user.username}</p>
                    </div>
                </div>

                <div className="profile-stats">
                    <div>
                        <h3>{stats.postsCount}</h3>
                        <p>Posts</p>
                    </div>
                    <div>
                        <h3>{stats.followersCount}</h3>
                        <p>Followers</p>
                    </div>
                    <div>
                        <h3>{stats.followingCount}</h3>
                        <p>Following</p>
                    </div>
                </div>

                <div className="section">
                    <h3>Update Profile Picture</h3>
                    <div className="search-row">
                        <input
                            className="auth-input"
                            placeholder="Paste image URL"
                            value={pictureUrlInput}
                            onChange={(e) => setPictureUrlInput(e.target.value)}
                        />
                        <button className="small-btn" onClick={handleUpdateProfilePicture}>
                            Update
                        </button>
                    </div>
                </div>

                <div className="section">
                    <h3>Search Users</h3>
                    <div className="search-row">
                        <input
                            className="auth-input"
                            placeholder="Search by username"
                            value={searchText}
                            onChange={(e) => setSearchText(e.target.value)}
                        />
                        <button className="small-btn" onClick={handleSearchUsers}>
                            Search
                        </button>
                    </div>

                    <div className="list-box">
                        {searchResults.length === 0 ? (
                            <p>No users found</p>
                        ) : (
                            searchResults.map((u) => (
                                <div key={u.id} className="user-row">
                                    <div className="user-info">
                                        <img
                                            src={u.profilePictureUrl || "https://via.placeholder.com/40"}
                                            alt="avatar"
                                            className="mini-avatar"
                                        />
                                        <span>{u.username}</span>
                                    </div>

                                    <button
                                        className="small-btn"
                                        onClick={() => handleToggleFollow(u)}
                                    >
                                        {u.following ? "Unfollow" : "Follow"}
                                    </button>
                                </div>
                            ))
                        )}
                    </div>
                </div>

                <div className="section">
                    <button
                        className="create-post-btn"
                        onClick={() => setShowPostModal(!showPostModal)}
                    >
                        + Create Post
                    </button>

                    {showPostModal && (
                        <div className="post-box">
              <textarea
                  className="post-textarea"
                  value={postText}
                  onChange={(e) => setPostText(e.target.value)}
                  placeholder="What do you want to share?"
              />
                            <button className="auth-button" onClick={handleCreatePost}>
                                Publish
                            </button>
                        </div>
                    )}
                </div>

                <div className="section">
                    <h3>Feed</h3>

                    {feedPosts.length === 0 ? (
                        <p>No posts yet</p>
                    ) : (
                        feedPosts.map((post) => (
                            <div key={post.id} className="post-card">
                                <div className="user-row">
                                    <div className="user-info">
                                        <img
                                            src={post.profilePictureUrl || "https://via.placeholder.com/40"}
                                            alt="avatar"
                                            className="mini-avatar"
                                        />
                                        <strong>{post.username}</strong>
                                    </div>
                                </div>

                                <p>{post.content}</p>

                                <small>{new Date(post.createdAt).toLocaleString()}</small>

                                <div className="post-actions">
                                    <button
                                        className="small-btn"
                                        onClick={() => handleToggleLike(post)}
                                    >
                                        {post.likedByCurrentUser ? "Unlike" : "Like"} ({post.likesCount})
                                    </button>
                                </div>

                                <div className="comments-section">
                                    <h4>Comments ({post.commentsCount})</h4>

                                    {post.comments && post.comments.length > 0 ? (
                                        post.comments.map((comment) => (
                                            <div key={comment.id} className="comment-item">
                                                <strong>{comment.username}</strong>
                                                <p>{comment.content}</p>
                                            </div>
                                        ))
                                    ) : (
                                        <p>No comments yet</p>
                                    )}

                                    <div className="search-row">
                                        <input
                                            className="auth-input"
                                            placeholder="Write a comment..."
                                            value={commentInputs[post.id] || ""}
                                            onChange={(e) =>
                                                handleCommentChange(post.id, e.target.value)
                                            }
                                        />
                                        <button
                                            className="small-btn"
                                            onClick={() => handleAddComment(post.id)}
                                        >
                                            Comment
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </div>
        </div>
    );
}

export default Dashboard;