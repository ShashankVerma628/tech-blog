// Turns a failed request into a sentence we can show to a person.
const errorMessage = (error) => {
  if (!error.response) {
    return "Could not reach the server. Check your connection and try again.";
  }

  const { status, data } = error.response;
  const isLogin = error.config?.url?.endsWith("/auth/login");
  if (status === 401 && isLogin) {
    return "That email and password do not match an account.";
  }

  if (typeof data?.msg === "string") {
    // mongoose: "User validation failed: email: Please provide a valid email"
    return data.msg.replace(/^.*validation failed: \w+: /i, "");
  }

  return "The server did not respond properly. Try again in a minute.";
};

export default errorMessage;
