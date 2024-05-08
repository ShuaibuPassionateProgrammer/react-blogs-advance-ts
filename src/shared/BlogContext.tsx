import { createContext, useState, useContext } from "react";
import { Blog } from "../types";

interface BlogContextType {
    blogs: Blog[];
    addBlog: (blog: Blog) => void;
    updateBlog: (blog: Blog) => void;
}

const BlogContext = () => {
    return (
        <>Blog Context</>
    );
};

export default BlogContext;