import {
  useCallback,
  useContext,
  createContext,
  useMemo,
  useReducer,
  useRef,
} from "react";
import axios from "axios";
import reducer from "./reducer";
import errorMessage from "../utils/errorMessage";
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

const initialState = {
  user: JSON.parse(localStorage.getItem("user")) || null,
  token: localStorage.getItem("token") || null,
  isSaving: false,
  alertText: "",
  toast: null,
  allBlogs: [],
  allBlogsStatus: "loading",
  userBlogs: [],
  userBlogsStatus: "loading",
  singleBlog: null,
  singleBlogStatus: "loading",
};

// The API also answers 401 when a logged in user touches someone else's post.
// That should not end their session.
const NOT_OWNER = "You are not authorized for this action";

const appContext = createContext();

const AppProvider = ({ children }) => {
  const [state, dispatch] = useReducer(reducer, initialState);
  const { token } = state;
  const toastTimer = useRef(null);
  const latestBlogId = useRef(null);

  const showToast = useCallback((text, type = "success") => {
    clearTimeout(toastTimer.current);
    dispatch({ type: SHOW_TOAST, payload: { text, type } });
    toastTimer.current = setTimeout(
      () => dispatch({ type: CLEAR_TOAST }),
      5000
    );
  }, []);

  const clearAlert = useCallback(() => dispatch({ type: CLEAR_ALERT }), []);

  const logOutUser = useCallback(() => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    dispatch({ type: LOGOUT_USER });
  }, []);

  // requests that need a logged in user
  const authFetch = useMemo(() => {
    const instance = axios.create({
      baseURL: "/api/v1",
      headers: { Authorization: `Bearer ${token}` },
    });
    instance.interceptors.response.use(
      (response) => response,
      (error) => {
        const { status, data } = error.response || {};
        if (status === 401 && data?.msg !== NOT_OWNER) {
          error.sessionEnded = true;
          logOutUser();
          showToast("Your session has ended. Log in again.", "danger");
        }
        return Promise.reject(error);
      }
    );
    return instance;
  }, [token, logOutUser, showToast]);

  // Runs a create, edit or delete request. Resolves to true when it worked,
  // so pages can wait for the result before they move on.
  const save = async (request, { success, onError }) => {
    dispatch({ type: SAVE_BEGIN });
    try {
      await request();
      if (success) showToast(success);
      return true;
    } catch (error) {
      // the user is already told to log in again
      if (!error.sessionEnded) onError(errorMessage(error));
      return false;
    } finally {
      dispatch({ type: SAVE_END });
    }
  };

  const showAlert = (text) => dispatch({ type: SHOW_ALERT, payload: text });
  const showErrorToast = (text) => showToast(text, "danger");

  const authenticate = (path, values) =>
    save(
      async () => {
        const { data } = await axios.post(`/api/v1/auth/${path}`, values);
        const { user, token } = data;
        localStorage.setItem("user", JSON.stringify(user));
        localStorage.setItem("token", token);
        dispatch({ type: SET_USER, payload: { user, token } });
      },
      { onError: showAlert }
    );

  const registerUser = (values) => authenticate("register", values);
  const loginUser = (values) => authenticate("login", values);

  // every post, for the home page
  const getBlogs = useCallback(async () => {
    dispatch({ type: GET_BLOGS_BEGIN });
    try {
      const { data } = await axios.get("/api/v1/blogs");
      dispatch({ type: GET_BLOGS_SUCCESS, payload: data.blogs });
    } catch (error) {
      dispatch({ type: GET_BLOGS_ERROR });
    }
  }, []);

  // posts of the logged in user, for the dashboard
  const getUserBlogs = useCallback(async () => {
    dispatch({ type: GET_USER_BLOGS_BEGIN });
    try {
      const { data } = await authFetch.post("/blogs/userBlogs");
      dispatch({ type: GET_USER_BLOGS_SUCCESS, payload: data.blogs });
    } catch (error) {
      dispatch({ type: GET_USER_BLOGS_ERROR });
    }
  }, [authFetch]);

  const getSingleBlog = useCallback(async (id) => {
    latestBlogId.current = id;
    dispatch({ type: GET_BLOG_BEGIN });

    let result;
    try {
      const { data } = await axios.get(`/api/v1/blogs/${id}`);
      // the API returns an array, which is empty when the post is gone
      const blog = data.blog[0];
      result = blog
        ? { type: GET_BLOG_SUCCESS, payload: blog }
        : { type: GET_BLOG_MISSING };
    } catch (error) {
      // a malformed id comes back as a 500 with a cast error
      const badId = /Cast to ObjectId/.test(error.response?.data?.msg);
      result = { type: badId ? GET_BLOG_MISSING : GET_BLOG_ERROR };
    }

    // ignore a slow answer for a post the reader has already left
    if (latestBlogId.current === id) dispatch(result);
  }, []);

  const addBlog = (blog) =>
    save(() => authFetch.post("/blogs/add-blog", blog), {
      success: "Post published",
      onError: showAlert,
    });

  const editBlog = (blogId, blog) =>
    save(() => authFetch.patch(`/blogs/${blogId}`, blog), {
      success: "Changes saved",
      onError: showAlert,
    });

  const deleteBlog = (blogId) =>
    save(() => authFetch.delete(`/blogs/${blogId}`), {
      success: "Post deleted",
      onError: showErrorToast,
    });

  // throws when the request fails, the comments section shows the error
  const getComments = useCallback(async (blogId) => {
    const { data } = await axios.get(`/api/v1/comments/${blogId}`);
    return data.comments;
  }, []);

  const addComment = (comment) =>
    save(() => authFetch.post("/comments", comment), {
      success: "Comment added",
      onError: showAlert,
    });

  const editComment = (commentId, commentContent) =>
    save(() => authFetch.patch(`/comments/${commentId}`, { commentContent }), {
      success: "Comment saved",
      onError: showErrorToast,
    });

  const deleteComment = (commentId) =>
    save(() => authFetch.delete(`/comments/${commentId}`), {
      success: "Comment deleted",
      onError: showErrorToast,
    });

  return (
    <appContext.Provider
      value={{
        ...state,
        clearAlert,
        registerUser,
        loginUser,
        logOutUser,
        getBlogs,
        getUserBlogs,
        getSingleBlog,
        addBlog,
        editBlog,
        deleteBlog,
        getComments,
        addComment,
        editComment,
        deleteComment,
      }}
    >
      {children}
    </appContext.Provider>
  );
};

const useAppContext = () => useContext(appContext);

export { useAppContext, AppProvider };
