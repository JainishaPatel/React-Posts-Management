/* eslint-disable react-hooks/set-state-in-effect */
import { useState, useEffect } from "react";
import { getPost, deletePost } from "../api/PostApi";
import { Form } from "./Form";

export const Posts = () => {
    const [data, setData] = useState([]);

    const [updatePostApi, setUpdatePostApi] = useState({});

    const getPostData = async () => {
        try {
            const res = await getPost();
            // console.log(res.data);
            setData(res.data);
        } catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        getPostData();
    }, []);

    const handleDeletePost = async (id) => {
        try {
            const res = await deletePost(id);
            console.log(res);
            if (res.status === 200) {
                const filterPostsData = data.filter((currPost) => {
                    return currPost.id !== id;
                });
                setData(filterPostsData);
            } else {
                console.log(`Failed to delete the post: ${res.status}`);
            }
        } catch (error) {
            console.log(error);
        }
    };

    const handleUpdatePost = (currPost) => setUpdatePostApi(currPost);

    return (
        <div className="posts-container">
            <Form
                data={data}
                setData={setData}
                updatePostApi={updatePostApi}
                setUpdatePostApi={setUpdatePostApi}
            />
            <ul className="posts-list">
                {data.map((currPost, index) => {
                    const { id, title, body } = currPost;
                    return (
                        <li key={id} className="post-card">
                            <p>{index + 1}</p>
                            <p className="post-title">{title}</p>
                            <p className="post-body">{body}</p>
                            <div className="post-actions">
                                <button
                                    onClick={() => handleUpdatePost(currPost)}
                                    className="edit-btn"
                                >
                                    Edit
                                </button>
                                <button
                                    onClick={() => handleDeletePost(id)}
                                    className="delete-btn"
                                >
                                    Delete
                                </button>
                            </div>
                        </li>
                    );
                })}
            </ul>
        </div>
    );
};
