import { useRef } from "react";

import { BLOG_COLLECTION_HEADER, BLOG_POSTS } from "../../data/blogData";
import { useBlogHeadingReveal } from "../../hooks/useBlogAnimations";
import BlogRow from "./BlogRow";

const BlogCollection = () => {
  const sectionRef = useRef(null);
  useBlogHeadingReveal(sectionRef);

  const firstRowPosts = BLOG_POSTS.filter((post) => post.row === 1);
  const secondRowPosts = BLOG_POSTS.filter((post) => post.row === 2);

  return (
    <section
      ref={sectionRef}
      aria-label="Blog Articles Collection"
      className="w-full bg-white py-9 sm:py-11 lg:py-12"
    >
      <div className="site-container">
        {/* Centered Minimal Editorial Heading */}
        <div className="blog-collection-heading mb-7 text-center sm:mb-9 lg:mb-10">
          <h2 className="font-heading text-[34px] font-bold leading-[1.12] tracking-[-0.025em] text-[#243B60] sm:text-[44px] lg:text-[52px]">
            {BLOG_COLLECTION_HEADER.lead}{" "}
            <span className="text-[#38834B]">
              {BLOG_COLLECTION_HEADER.accent}
            </span>
          </h2>
        </div>

        {/* Two Independent 3-Card Interactive Rows */}
        <div className="space-y-9 sm:space-y-10 lg:space-y-11">
          <BlogRow
            posts={firstRowPosts}
            rowLabel="Featured Sportswear Insights Row"
          />
          <BlogRow
            posts={secondRowPosts}
            rowLabel="Active Travel and Apparel Business Insights Row"
          />
        </div>
      </div>
    </section>
  );
};

export default BlogCollection;
