const Login = ({ onClose }) => {
  return (
    <div className="login-overlay">
      <div className="login-container" style={{ position: 'relative' }}>
        <div
          className="myback"
          onClick={onClose}
          style={{ display: 'flex', position: 'absolute', right: '3%', top: '3%', cursor: 'pointer' }}
          aria-label="Close Login Modal"
        >
          <i className="fa-solid fa-xmark"></i>
        </div>
        <h2>Login</h2>
        <form action="/login" method="POST">
          <div className="form-group">
            <label htmlFor="username">Username</label>
            <input type="text" id="username" name="username" placeholder="Enter your username" required />
          </div>
          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input type="password" id="password" name="password" placeholder="Enter your password" required />
          </div>
          <button type="submit" className="login-btn">Login</button>
        </form>
        <div className="forgot-password">
          <button type="button" className="link-button" aria-label="Forgot Password?">
            Forgot Password?
          </button>
        </div>
      </div>
    </div>
  )
}

export default Login
