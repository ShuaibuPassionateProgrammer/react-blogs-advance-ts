import { createContext, useState, useContext } from "react";
import { Blog } from "../types";

interface BlogContextType {
    blogs: Blog[];
}

const BlogContext = () => {
    return (
        <>Blog Context</>
    );
};

export default BlogContext;