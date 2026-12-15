import php from '../assets/php.png';
import wordpress from '../assets/worldpress.png';
import python from '../assets/python.png';
import javascript from '../assets/javascript.png';
import java from '../assets/java.png';
import dotnet from '../assets/dotnet.png';
import mern from '../assets/mern.png';
import flutter from '../assets/flutter.png';
import unity from '../assets/unity.png';
import unreal from '../assets/unreal.png';

export const resolveAssetSrc = (asset) => {
  if (!asset) return '';
  if (typeof asset === 'string') return asset;
  if (typeof asset === 'object' && typeof asset.src === 'string') return asset.src;
  return '';
};

export const normalizeMediaUrl = (rawUrl) => {
  if (!rawUrl) return '';
  if (typeof rawUrl === 'object' && typeof rawUrl.src === 'string') {
    return rawUrl.src;
  }
  if (typeof rawUrl !== 'string') return '';
  const trimmed = rawUrl.trim();
  if (!trimmed) return '';
  if (trimmed.includes('coders-adda-backend.onrender.com/uploads/')) {
    return trimmed.replace(
      'https://coders-adda-backend.onrender.com/uploads/',
      'https://api.codersadda.com/uploads/'
    );
  }
  return trimmed;
};

/**
 * If a local backend saved uploads with production BASE_URL while testing locally,
 * swap https://api.codersadda.com/uploads/ to NEXT_PUBLIC_API_BASE_URL/uploads/ once on image error.
 */
export const getLocalUploadFallback = (failedSrc, placeholderSrc) => {
  const apiBase = (process.env.NEXT_PUBLIC_API_BASE_URL || '').replace(/\/$/, '');
  const resolvedPlaceholder = resolveAssetSrc(placeholderSrc);
  if (
    apiBase &&
    apiBase.includes('localhost') &&
    typeof failedSrc === 'string' &&
    failedSrc.includes('https://api.codersadda.com/uploads/')
  ) {
    return failedSrc.replace('https://api.codersadda.com/uploads/', `${apiBase}/uploads/`);
  }
  return resolvedPlaceholder;
};

export const getCategoryIcon = (title = '', backendIcon) => {
  const normalized = normalizeMediaUrl(backendIcon);
  if (normalized) return normalized;
  const lowerTitle = title.toLowerCase();
  if (lowerTitle.includes('python')) return resolveAssetSrc(python);
  if (lowerTitle.includes('php')) return resolveAssetSrc(php);
  if (lowerTitle.includes('wordpress') || lowerTitle.includes('worldpress')) return resolveAssetSrc(wordpress);
  if (lowerTitle.includes('java') && !lowerTitle.includes('javascript')) return resolveAssetSrc(java);
  if (lowerTitle.includes('javascript') || lowerTitle.includes('js')) return resolveAssetSrc(javascript);
  if (lowerTitle.includes('mern') || lowerTitle.includes('react') || lowerTitle.includes('node')) return resolveAssetSrc(mern);
  if (lowerTitle.includes('dot net') || lowerTitle.includes('.net') || lowerTitle.includes('dotnet')) return resolveAssetSrc(dotnet);
  if (lowerTitle.includes('flutter')) return resolveAssetSrc(flutter);
  if (lowerTitle.includes('unity')) return resolveAssetSrc(unity);
  if (lowerTitle.includes('unreal')) return resolveAssetSrc(unreal);
  return resolveAssetSrc(python);
};

export const formatCategoriesWithCounts = (apiCats = [], apiCourses = []) => {
  if (!Array.isArray(apiCats) || apiCats.length === 0) return [];

  const courseCountByCatId = {};
  (apiCourses || []).forEach((c) => {
    const catId = c.category?._id || c.category;
    if (catId) {
      const key = catId.toString();
      courseCountByCatId[key] = (courseCountByCatId[key] || 0) + 1;
    }
  });

  return apiCats.map((cat) => {
    const title = cat.name || cat.title || '';
    const uploadedImg = normalizeMediaUrl(cat.image?.url || cat.image?.localUrl);
    const liveCount = courseCountByCatId[cat._id?.toString()] ?? cat.coursesCount ?? 0;
    return {
      _id: cat._id,
      title,
      desc:
        cat.description?.trim() ||
        `Explore structured courses, hands-on projects & skill tracks in ${title}.`,
      uploadedImage: uploadedImg,
      icon: getCategoryIcon(title, uploadedImg),
      courses: liveCount,
    };
  });
};
