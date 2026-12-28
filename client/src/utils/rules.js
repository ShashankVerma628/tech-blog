// Same limits as the models on the server.
const atLeast = (length, message) => (value) =>
  value.length < length && message;

export const loginRules = {
  email: (value) => !value && "Enter your email address",
  password: (value) => !value && "Enter your password",
};

export const registerRules = {
  username: atLeast(4, "Use at least 4 characters"),
  email: (value) =>
    !/^\S+@\S+\.\S+$/.test(value) && "Enter an address like name@example.com",
  password: atLeast(5, "Use at least 5 characters"),
};

export const blogRules = {
  title: atLeast(4, "Give the post a title of at least 4 characters"),
  content: atLeast(10, "Write at least 10 characters"),
};

export const commentRules = {
  comment: atLeast(4, "Write at least 4 characters"),
};
