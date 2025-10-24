import React from 'react';

function LoginSignup() {
  return (
    <section className="section bg-white" id="login">
      <div className="container">
        <h2 className="text-center mb-4">Login / Sign Up</h2>
        <div className="row justify-content-center">
          <div className="col-md-6">
            <form className="mb-4">
              <h5>Login</h5>
              <input type="email" className="form-control mb-2" placeholder="Email" />
              <input type="password" className="form-control mb-2" placeholder="Password" />
              <button className="btn btn-dark w-100">Login</button>
            </form>
            <form>
              <h5>Sign Up</h5>
              <input type="text" className="form-control mb-2" placeholder="Name" />
              <input type="email" className="form-control mb-2" placeholder="Email" />
              <input type="password" className="form-control mb-2" placeholder="Password" />
              <button className="btn btn-outline-dark w-100">Create Account</button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

export default LoginSignup;