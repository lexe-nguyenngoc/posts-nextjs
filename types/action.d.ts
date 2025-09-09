interface SignUpParams {
  username: string;
  email: string;
  password: string;
}

interface SignInParams {
  email: string;
  password: string;
}

interface CreatePostParams {
  title: string;
  content: string;
}
