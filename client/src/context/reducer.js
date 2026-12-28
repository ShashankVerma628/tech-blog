import {
  SET_USER,
  LOGOUT_USER,
  SAVE_BEGIN,
  SAVE_END,
  SHOW_ALERT,
  CLEAR_ALERT,
  SHOW_TOAST,
  CLEAR_TOAST,
  GET_BLOGS_BEGIN,
  GET_BLOGS_SUCCESS,
  GET_BLOGS_ERROR,
  GET_USER_BLOGS_BEGIN,
  GET_USER_BLOGS_SUCCESS,
  GET_USER_BLOGS_ERROR,
  GET_BLOG_BEGIN,
  GET_BLOG_SUCCESS,
  GET_BLOG_ERROR,
  GET_BLOG_MISSING,
} from "./actions";

const reducer = (state, action) => {
  const { type, payload } = action;

  switch (type) {
    case SET_USER:
      return { ...state, user: payload.user, token: payload.token };
    case LOGOUT_USER:
      return {
        ...state,
        user: null,
        token: null,
        userBlogs: [],
        userBlogsStatus: "loading",
      };

    // any create, edit or delete request
    case SAVE_BEGIN:
      return { ...state, isSaving: true, alertText: "" };
    case SAVE_END:
      return { ...state, isSaving: false };

    // errors shown inside the form that caused them
    case SHOW_ALERT:
      return { ...state, alertText: payload };
    case CLEAR_ALERT:
      return { ...state, alertText: "" };

    // short messages at the bottom of the screen
    case SHOW_TOAST:
      return { ...state, toast: payload };
    case CLEAR_TOAST:
      return { ...state, toast: null };

    // home page
    case GET_BLOGS_BEGIN:
      return { ...state, allBlogsStatus: "loading" };
    case GET_BLOGS_SUCCESS:
      return { ...state, allBlogsStatus: "ready", allBlogs: payload };
    case GET_BLOGS_ERROR:
      return { ...state, allBlogsStatus: "error" };

    // dashboard
    case GET_USER_BLOGS_BEGIN:
      return { ...state, userBlogsStatus: "loading" };
    case GET_USER_BLOGS_SUCCESS:
      return { ...state, userBlogsStatus: "ready", userBlogs: payload };
    case GET_USER_BLOGS_ERROR:
      return { ...state, userBlogsStatus: "error" };

    // single post
    case GET_BLOG_BEGIN:
      return { ...state, singleBlogStatus: "loading", singleBlog: null };
    case GET_BLOG_SUCCESS:
      return { ...state, singleBlogStatus: "ready", singleBlog: payload };
    case GET_BLOG_ERROR:
      return { ...state, singleBlogStatus: "error" };
    case GET_BLOG_MISSING:
      return { ...state, singleBlogStatus: "missing" };

    default:
      return state;
  }
};

export default reducer;
