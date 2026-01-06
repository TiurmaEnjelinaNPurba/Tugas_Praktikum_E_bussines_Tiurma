function Login() {
    return (
      <div className="page">
        <h1>Login</h1>
        <form className="login-form">
          <input type="text" placeholder="Username" />
          <input type="password" placeholder="Password" />
          <button type="submit">Login</button>
        </form>
      </div>
    );
  }
  
  export default Login;
  