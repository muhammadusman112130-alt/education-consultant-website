import { getRelatedBlogs } from '../../data/blogs';
import Container from '../Container/Container';
import SectionHeading from '../SectionHeading/SectionHeading';
import BlogCard from './BlogCard';
import './RelatedBlogs.css';

function RelatedBlogs({ currentBlog }) {
  const related = getRelatedBlogs(currentBlog, 3);

  return (
    <section className="related-blogs" aria-label="Continue Reading">
      <Container>
        <div className="related-blogs__header">
          <SectionHeading
            eyebrow="MORE GUIDES"
            title="Continue Reading"
            tone="dark"
          />
        </div>

        <div className="related-blogs__grid">
          {related.map((blog) => (
            <BlogCard key={blog.id} blog={blog} />
          ))}
        </div>
      </Container>
    </section>
  );
}

export default RelatedBlogs;
