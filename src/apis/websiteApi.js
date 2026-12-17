const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "https://api.codersadda.com";

export const fetchCourses = async () => {
  try {
    const res = await fetch(`${API_BASE_URL}/course/get?targetPlatform=website&isActive=true&limit=100`);
    const data = await res.json();
    if (data.success && Array.isArray(data.data)) {
      return data.data;
    }
    return [];
  } catch (error) {
    console.error("Error fetching courses:", error);
    return [];
  }
};

export const fetchCategories = async () => {
  try {
    const res = await fetch(`${API_BASE_URL}/CourseCategory/get?targetPlatform=website&isActive=true&limit=100`);
    const data = await res.json();
    if (data.success && Array.isArray(data.data)) {
      return data.data;
    }
    return [];
  } catch (error) {
    console.error("Error fetching categories:", error);
    return [];
  }
};

export const fetchCourseById = async (id) => {
  try {
    const res = await fetch(`${API_BASE_URL}/course/get/${id}`);
    const data = await res.json();
    if (data.success) {
      return data.data;
    }
    return null;
  } catch (error) {
    console.error(`Error fetching course ${id}:`, error);
    return null;
  }
};

export const fetchReviews = async () => {
  try {
    const res = await fetch(`${API_BASE_URL}/review/get?targetPlatform=website&isActive=true&limit=100`, { cache: 'no-store' });
    const data = await res.json();
    if (data.success && Array.isArray(data.data)) {
      return data.data;
    }
    return [];
  } catch (error) {
    console.error("Error fetching reviews:", error);
    return [];
  }
};

export const submitReview = async (formData) => {
  try {
    const res = await fetch(`${API_BASE_URL}/review/create`, {
      method: "POST",
      body: formData,
    });
    const data = await res.json();
    return data;
  } catch (error) {
    console.error("Error submitting review:", error);
    return { success: false, message: "Error submitting review" };
  }
};

export const fetchSubscriptions = async () => {
  try {
    const res = await fetch(`${API_BASE_URL}/subscriptions/get?targetPlatform=website&status=true&limit=50`);
    const data = await res.json();
    if (data.success && Array.isArray(data.data)) {
      return data.data;
    }
    return [];
  } catch (error) {
    console.error("Error fetching subscriptions:", error);
    return [];
  }
};

export const fetchSliders = async () => {
  try {
    const res = await fetch(`${API_BASE_URL}/sliders/get?isActive=true`);
    const data = await res.json();
    if (data.success && Array.isArray(data.data)) {
      return data.data;
    }
    return [];
  } catch (error) {
    console.error("Error fetching sliders:", error);
    return [];
  }
};

export const fetchBlogs = async () => {
  try {
    const res = await fetch(`${API_BASE_URL}/blog/get?targetPlatform=website&isActive=true&limit=100`, { cache: 'no-store' });
    const data = await res.json();
    if (data.success && Array.isArray(data.data)) {
      return data.data;
    }
    return [];
  } catch (error) {
    console.error("Error fetching blogs:", error);
    return [];
  }
};

export const fetchBlogById = async (id) => {
  try {
    const res = await fetch(`${API_BASE_URL}/blog/get/${id}`, { cache: 'no-store' });
    const data = await res.json();
    if (data.success) {
      return data.blog || data.data;
    }
    return null;
  } catch (error) {
    console.error(`Error fetching blog ${id}:`, error);
    return null;
  }
};

export const fetchBlogCategories = async () => {
  try {
    const res = await fetch(`${API_BASE_URL}/blog-category/get?isActive=true&limit=100`);
    const data = await res.json();
    if (data.success && Array.isArray(data.data)) {
      return data.data;
    }
    return [];
  } catch (error) {
    console.error("Error fetching blog categories:", error);
    return [];
  }
};

export const fetchServices = async () => {
  try {
    const res = await fetch(`${API_BASE_URL}/service/get?targetPlatform=website&isActive=true&limit=100`);
    const data = await res.json();
    if (data.success && Array.isArray(data.data)) {
      return data.data;
    }
    return [];
  } catch (error) {
    console.error("Error fetching services:", error);
    return [];
  }
};

export const createSupportTicket = async (ticketData) => {
  try {
    const res = await fetch(`${API_BASE_URL}/support-ticket/create`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(ticketData),
    });
    const data = await res.json();
    return data;
  } catch (error) {
    console.error("Error creating support ticket:", error);
    return { success: false, message: "Error submitting query" };
  }
};
