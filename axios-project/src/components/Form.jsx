/* eslint-disable react-hooks/set-state-in-effect */
import { useEffect, useState } from "react";
import { postData, updatePost } from "../api/PostApi";

export const Form = ({ data, setData, updatePostApi, setUpdatePostApi }) => {
    const [addData, setAddData] = useState({
        title: "",
        body: "",
    });

    const isEmpty = Object.keys(updatePostApi).length === 0;

    // get the updated Data (Post ka data) and add into input field
    useEffect(() => {
        updatePostApi &&
            setAddData({
                title: updatePostApi.title || "",
                body: updatePostApi.body || "",
            });
    }, [updatePostApi]);

    const handleInputChange = (event) => {
        setAddData((prev) => {
            return {
                ...prev,
                [event.target.name]: event.target.value,
            };
        });
    };

    const addPostData = async () => {
        const res = await postData(addData);
        console.log(res);
        if (res.status === 201) {
            setData([...data, res.data]);
            setAddData({
                title: "",
                body: "",
            });
        }
    };

    const updatePostData = async () => {
        try {
            const res = await updatePost(updatePostApi.id, addData);
            console.log(res);
            if (res.status === 200) {
                setData((prev) => {
                    return prev.map((currPost) => {
                        return currPost.id === res.data.id
                            ? res.data
                            : currPost;
                    });
                });
                setAddData({
                    title: "",
                    body: "",
                });
                setUpdatePostApi({});
            }
        } catch (error) {
            console.log(error);
        }
    };

    const handleFormSubmit = (event) => {
        const action = event.nativeEvent.submitter.value;
        if (action === "Add") {
            addPostData();
        } else if (action === "Edit") {
            updatePostData();
        }
        event.preventDefault();
    };

    return (
        <>
            <form onSubmit={handleFormSubmit}>
                <div>
                    <label htmlFor="title"></label>
                    <input
                        type="text"
                        name="title"
                        value={addData.title}
                        id="title"
                        placeholder="Add Title"
                        autoComplete="off"
                        onChange={handleInputChange}
                    />
                </div>
                <div>
                    <label htmlFor="body"></label>
                    <input
                        type="text"
                        name="body"
                        value={addData.body}
                        id="body"
                        placeholder="Add Post"
                        autoComplete="off"
                        onChange={handleInputChange}
                    />
                </div>
                <button type="submit" value={isEmpty ? "Add" : "Edit"}>
                    {isEmpty ? "Add" : "Edit"}
                </button>
            </form>
        </>
    );
};
