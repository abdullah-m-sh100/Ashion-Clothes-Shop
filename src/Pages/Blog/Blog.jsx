import { FiEdit3 } from "react-icons/fi";
import Navbar from "../../components/Navbar/Navbar";
import PageTracks from "../../components/Page_Tracks/Page_Tracks";
import EmptyText from "../../components/EmptyText";
import Footer from "../../components/Footer/Footer";
import { usePageTitle } from "../../hooks/usePageTitle";

const Blog = () => {
  usePageTitle("Ashion - Blog");
  return (
    <div className="Blog">
      <Navbar />
      <PageTracks namePage="Blog" />
      <EmptyText
        icon={<FiEdit3 />}
        title="No posts yet"
        text="Style notes and news will appear here."
      />
      <Footer />
    </div>
  );
};

export default Blog;
