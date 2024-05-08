import { useState } from "react";
import ArticleList from "./components/ArticleList";
import BlogForm from "./components/BlogForm";
import Modal from "./components/Modal";
import Navigation from "./components/Navigation";
import PeopleToFollow from "./components/PeopleToFollow";
import TopicsList from "./components/TopTopics";
import TrendsList from "./components/TrendList";
import { BlogProvider } from "./shared/BlogContext";
import { Blog } from "./types";
import { IoMdAddCircle } from "react-icons/io";


const App = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingBlog, setEditingBlog] = useState<Blog | null>(null);

  const handleNewBlogClick = () => {
    setEditingBlog(null);
    setIsModalOpen(true);
  };

  const handleEditBlog = (blog: Blog) => {
    setEditingBlog(blog);
    setIsModalOpen(true);
  };

  return (
    <div>
      <BlogProvider>
        <Navigation />
      </BlogProvider>
    </div>
  );
};

export default App;