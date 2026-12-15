import BlogDetails from '../../../views/BlogDetails';
import { fetchBlogById, fetchBlogs } from '../../../apis/websiteApi';
import { normalizeMediaUrl } from '../../../utils/courseCategoryHelpers';

const stripHtml = (html = '') =>
  html.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();

async function resolveBlogData(id) {
  const [directBlog, allBlogs] = await Promise.all([
    fetchBlogById(id),
    fetchBlogs(),
  ]);

  let resolvedBlog = directBlog;
  if (!resolvedBlog && Array.isArray(allBlogs) && allBlogs.length > 0) {
    resolvedBlog =
      allBlogs.find(
        (item) =>
          item._id === id ||
          (item.slug && item.slug.toLowerCase() === String(id).toLowerCase())
      ) || null;
  }

  const recentPosts = Array.isArray(allBlogs)
    ? allBlogs.filter((item) => item._id !== resolvedBlog?._id).slice(0, 5)
    : [];

  return { resolvedBlog, recentPosts };
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const { resolvedBlog } = await resolveBlogData(id);

  if (!resolvedBlog) {
    return {
      title: 'Blog Article',
      description: 'Read technical tutorials and career insights on CodersAdda.',
    };
  }

  const plainText = stripHtml(resolvedBlog.description || '');
  const description =
    plainText.length > 160 ? `${plainText.slice(0, 157)}...` : plainText || resolvedBlog.title;
  const ogImage = normalizeMediaUrl(
    resolvedBlog.image?.url || resolvedBlog.image?.localUrl || ''
  );

  return {
    title: resolvedBlog.title,
    description,
    keywords: Array.isArray(resolvedBlog.tags) ? resolvedBlog.tags : undefined,
    openGraph: {
      title: resolvedBlog.title,
      description,
      type: 'article',
      images: ogImage ? [{ url: ogImage }] : undefined,
    },
  };
}

export default async function BlogDetailPage({ params }) {
  const { id } = await params;
  const { resolvedBlog, recentPosts } = await resolveBlogData(id);

  return (
    <BlogDetails
      initialBlog={resolvedBlog}
      initialRecentPosts={recentPosts}
    />
  );
}
