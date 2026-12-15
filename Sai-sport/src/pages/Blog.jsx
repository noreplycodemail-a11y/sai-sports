import BlogCollection from "../components/blog/BlogCollection";
import BlogCTA from "../components/blog/BlogCTA";
import BlogHero from "../components/blog/BlogHero";

const Blog = () => {
  return (
    <main className="w-full overflow-x-clip bg-white">
      <BlogHero />
      <BlogCollection />
      <BlogCTA />
    </main>
  );
};

export default Blog;
