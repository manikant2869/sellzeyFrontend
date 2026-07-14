import React, { useContext, useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import GlobalContext from "../context/GlobalContext";
import UserService from "../services/UserService";

const serv = new UserService();
export default function Navbar() {
  const globalCtx = useContext(GlobalContext);
  const [isAuthentiCated, setIsAuthentiCated] = globalCtx.auth;
  const [user, setUser] = globalCtx.user;
  const navigate = useNavigate();
  const [checkUserInfo, setCheckUserInfo] = useState(true);

  useEffect(() => {
    // console.log("The User is:", user);
    // console.log("User id is", user.id);
    // getUser(user.id);
  }, [checkUserInfo]);

  const logoutHandler = () => {
    window.user = null;
    localStorage.clear();
    setCheckUserInfo(false);
    setUser(null);
    setIsAuthentiCated(false);
    navigate("/");
  };

  const getUser = async (id) => {
    if (id) {
      try {
        const response = await serv.getUser(id);
        console.log(response);
      } catch (err) {}
    }
  };
  return (
    <div className="header-main">
      {/* Mobile Header */}
      {/* <div className="horizontal-header clearfix ">
        <div className="container">
          <a id="horizontal-navtoggle" className="animated-arrow">
            <span />
          </a>
          <span className="smllogo">
            <img src="../assets/images/brand/logo1.png" width={120} alt="img" />
          </span>
          <span className="smllogo-white">
            <img src="../assets/images/brand/logo.png" width={120} alt="img" />
          </span>
          <a href="tel:245-6325-3256" className="callusbtn">
            <i className="fa fa-phone" aria-hidden="true" />
          </a>
        </div>
      </div> */}
      {/* /Mobile Header */}

      <div className="header-style horizontal-main clearfix navbar-fixed">
        <div className="horizontal-mainwrapper container clearfix">
          <nav className="header-search header-logosec p-2 header-icons clearfix ">
            <div className="container">
              <div className="d-flex">
                <div className="desktoplogo">
                  <a href="index.html">
                    <img src="../assets/images/brand/logo1.png" alt />
                  </a>
                </div>
                <div className="desktoplogo-1">
                  <a href="index.html">
                    <img src="../assets/images/brand/logo.png" alt />
                  </a>
                </div>
                <div className="d-flex ms-auto header-right-icons header-search-icon">
                  <div className="dropdown d-md-flex notifications notify-message">
                    <a className="nav-link icon" data-bs-toggle="dropdown">
                      <i className="fe fe-bell" />
                      <span className="pulse bg-success" />
                    </a>
                    <div className="dropdown-menu dropdown-menu-end dropdown-menu-arrow py-0">
                      <div className="p-4 text-start bg-light border-bottom rounded-top-5  bg-indigo-lightest">
                        <div className="d-flex align-items-center">
                          <h6 className="dropdown-title mb-1 tx-15 font-weight-semibold">
                            Notification
                          </h6>
                          <p className="mb-0 font-weight-semibold tx-muted tx-12 ms-auto">
                            Total: 7
                          </p>
                        </div>
                      </div>
                      <div className="notifications-menu header-dropdown-list  notify-scroll">
                        <a
                          href="javascript:void(0);"
                          className="dropdown-item d-flex"
                        >
                          <div className="text-primary bg-primary-transparent fs-18 me-3 notify-icon">
                            <i className="fe fe-mail text-primary" />
                          </div>
                          <div>
                            <h6 className="mb-1">Commented on your post.</h6>
                            <div className="small text-muted">3 hours ago</div>
                          </div>
                        </a>
                        <a
                          href="javascript:void(0);"
                          className="dropdown-item d-flex border-top"
                        >
                          <div className="text-secondary bg-secondary-transparent fs-18 me-3 notify-icon">
                            <i className="fe fe-user text-secondary" />
                          </div>
                          <div>
                            <h6 className="mb-1">New User Registered.</h6>
                            <div className="small text-muted">1 day ago</div>
                          </div>
                        </a>
                        <a
                          href="javascript:void(0);"
                          className="dropdown-item d-flex border-top"
                        >
                          <div className="text-success bg-success-transparent fs-18 me-3 notify-icon">
                            <i className="fe fe-thumbs-up text-success" />
                          </div>
                          <div>
                            <h6 className="mb-1">Someone likes our posts</h6>
                            <div className="small text-muted">5 mins ago</div>
                          </div>
                        </a>
                        <a
                          href="javascript:void(0);"
                          className="dropdown-item d-flex border-top"
                        >
                          <div className="text-warning bg-warning-transparent fs-18 me-3 notify-icon">
                            <i className="fe fe-upload text-warning" />
                          </div>
                          <div>
                            <h6 className="mb-1">New file has been uploaded</h6>
                            <div className="small text-muted">50 sec ago</div>
                          </div>
                        </a>
                        <a
                          href="javascript:void(0);"
                          className="dropdown-item d-flex border-top"
                        >
                          <div className="text-danger bg-danger-transparent fs-18 me-3 notify-icon">
                            <i className="fe fe-alert-circle text-danger" />
                          </div>
                          <div>
                            <h6 className="mb-1">System alert</h6>
                            <div className="small text-muted">2 days ago</div>
                          </div>
                        </a>
                        <a
                          href="javascript:void(0);"
                          className="dropdown-item d-flex border-top"
                        >
                          <div className="text-warning bg-warning-transparent fs-18 me-3 notify-icon">
                            <i className="fe fe-server text-warning" />
                          </div>
                          <div>
                            <h6 className="mb-1">Server Rebooted</h6>
                            <div className="small text-muted">45 mins ago</div>
                          </div>
                        </a>
                        <a
                          href="javascript:void(0);"
                          className="dropdown-item d-flex border-top"
                        >
                          <div className="text-secondary bg-secondary-transparent fs-18 me-3 notify-icon">
                            <i className="fe fe-layers text-secondary" />
                          </div>
                          <div>
                            <h6 className="mb-1">Completed One task</h6>
                            <div className="small text-muted">3 mins ago</div>
                          </div>
                        </a>
                      </div>
                      <div className="dropdown-footer bg-light  p-3">
                        <a
                          href="javascript:void(0);"
                          className="btn  btn-primary w-md tx-13"
                        >
                          View All Notifications
                        </a>
                      </div>
                    </div>
                  </div>
                  <div className="d-md-flex" style={{ width: "90px" }}>
                    <ul className="navbar-dashboard-dropdown">
                      {isAuthentiCated == true ? (
                        <li className="navbar-dashboard-text-wrapper">
                          <a
                            href="javascript:void(0);"
                            className="text-dark"
                            data-bs-toggle="dropdown"
                          >
                            <i className="fa fa-home me-2" />
                            <span className="navbar-dashboard-text">
                              {user?.first_name}
                              <i className="fa fa-caret-down ms-2" />
                            </span>
                          </a>
                          <div className="dropdown-menu dropdown-menu-end dropdown-menu-arrow drpdown-menu-show">
                            <a className="dropdown-item navbar-auth-dropdown">
                              <Link to={"/editprofile"}>
                                <i className="dropdown-icon  fe fe-user text-primary" />
                                My Dashboard
                              </Link>
                            </a>
                            <a className="dropdown-item navbar-auth-dropdown">
                              <Link to={"/offerlist"}>
                                <i className="dropdown-icon  fe fe-box text-primary" />
                                Offer History
                              </Link>
                            </a>
                            <a className="dropdown-item navbar-auth-dropdown">
                              <Link to={"/payment"}>
                                <i className="dropdown-icon fa fa-money text-primary" />
                                Payout Preference
                              </Link>
                            </a>
                            <a
                              className="dropdown-item navbar-auth-dropdown"
                              onClick={logoutHandler}
                            >
                              <i className="dropdown-icon icon icon-power text-primary" />
                              Log out
                            </a>
                          </div>
                        </li>
                      ) : (
                        <li aria-haspopup="true" className="d-none d-lg-block ">
                          <span>
                            <a className="btn ripple  btn-danger">
                              <Link to={"/login"} className="text-color-white">
                                Sign In/Sign Up
                              </Link>
                            </a>
                          </span>
                        </li>
                      )}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </nav>
          <nav className="horizontalMenu clearfix d-md-flex">
            <ul className="horizontalMenu-list">
              <li aria-haspopup="true">
                <a href="javascript:void(0);">
                  <Link to={"/"}> Home </Link>
                </a>
              </li>
              <li aria-haspopup="true">
                <Link to={isAuthentiCated ? "/offer" : "/login"}>
                  Start Selling
                </Link>
              </li>
              <li aria-haspopup="true">
                <Link to="/about">About Us</Link>
              </li>
              <li aria-haspopup="true">
                <Link to="/faqs">FAQs</Link>
              </li>
              <li aria-haspopup="true">
                <Link to="/contact"> Support</Link>
              </li>

              {/* <li aria-haspopup="true" className="d-lg-none mt-5 pb-5 mt-lg-0">
                <span>
                  <a
                    className="btn ripple  btn-info"
                    href="javascript:void(0);"
                  >
                    Register Now
                  </a>
                </span>
              </li> */}
              {/* 
              // <li aria-haspopup="true">
                
              // <Link to={"/offerlist"}>
              //           {/* <i className="dropdown-icon  fe fe-box text-primary" /> */}
              {/* //           Offer
              //         </Link>
              // </li> */}

              {/* <li aria-haspopup="true">
                <button style={{}} className="btn btn-outline-success">
                  <Link to={isAuthentiCated ? "/offerlist" : "/login"}>Offer</Link>
                </button>
              </li> */}
            </ul>
            {/* <ul className="navbar-dashboard-dropdown">
              {isAuthentiCated == true ? (
                <li className="navbar-dashboard-text-wrapper">
                  <a
                    href="javascript:void(0);"
                    className="text-dark"
                    data-bs-toggle="dropdown"
                  >
                    <i className="fa fa-home me-2" />
                    <span className="navbar-dashboard-text">
                      {user?.first_name}
                      <i className="fa fa-caret-down ms-2" />
                    </span>
                  </a>
                  <div className="dropdown-menu dropdown-menu-end dropdown-menu-arrow drpdown-menu-show">
                    <a className="dropdown-item navbar-auth-dropdown">
                      <Link to={"/editprofile"}>
                        <i className="dropdown-icon  fe fe-user text-primary" />
                        Profile
                      </Link>
                    </a>
                    <a className="dropdown-item navbar-auth-dropdown">
                      <Link to={"/offerlist"}>
                        <i className="dropdown-icon  fe fe-box text-primary" />
                        Offer History
                      </Link>
                    </a>
                    <a className="dropdown-item navbar-auth-dropdown">
                      <Link to={"/payment"}>
                        <i className="dropdown-icon fa fa-money text-primary" />
                        Payout Preference
                      </Link>
                    </a>
                    <a
                      className="dropdown-item navbar-auth-dropdown"
                      onClick={logoutHandler}
                    >
                      <i className="dropdown-icon icon icon-power text-primary" />
                      Log out
                    </a>
                  </div>
                </li>
              ) : (
                <li aria-haspopup="true" className="d-none d-lg-block ">
                  <span>
                    <a className="btn ripple  btn-danger">
                      <Link to={"/login"} className="text-color-white">
                        Sign In/Sign Up
                      </Link>
                    </a>
                  </span>
                </li>
              )}
            </ul> */}
          </nav>
        </div>
      </div>
    </div>
  );
  // return (
  //   <div className="header-main">
  //     <div className="top-bar">
  //       <div className="container">
  //         <div className="row">
  //           <div className="col-xl-4 col-lg-4 col-sm-8 col-5">
  //             <div className="top-bar-right">
  //               <ul className="custom">
  //                 <li>
  //                   <a href="signup" className="text-dark">
  //                     <Link to={"/signup"}>
  //                       <i className="fa fa-user me-1" /> <span>Register</span>
  //                     </Link>
  //                   </a>
  //                 </li>
  //                 <li>
  //                   {isAuthentiCated == true ? (
  //                     <a href="" className="text-dark">
  //                       <span data-bs-toggle="dropdown">{user.first_name}</span>
  //                       <div
  //                         className="dropdown-menu dropdown-menu-end dropdown-menu-arrow w-50"
  //                         style={{
  //                           transform:
  //                             "translate3d(-40px, 41px, 6px) !important",
  //                         }}
  //                       >
  //                         <div className="drop-heading">
  //                           <div
  //                             className="text-center"
  //                             onClick={logoutHandler}
  //                           >
  //                             <small className="text-muted fs-16 text-primary font-weight-semibold">
  //                               Logout
  //                             </small>
  //                           </div>
  //                         </div>
  //                       </div>
  //                     </a>
  //                   ) : (
  //                     <a href="login" className="text-dark">
  //                       <Link to={"/login"}>
  //                         <i className="fa fa-sign-in me-1" />
  //                         <span>Login</span>
  //                       </Link>
  //                     </a>
  //                   )}
  //                 </li>
  //                 {isAuthentiCated == true ? (
  //                   <li>
  //                     <a href="offers" className="text-dark">
  //                       <Link to={"/offers"}>
  //                         <i className="fa fa-sign-in me-1" />
  //                         <span>Offers</span>
  //                       </Link>
  //                     </a>
  //                   </li>
  //                 ) : (
  //                   ""
  //                 )}
  //               </ul>
  //             </div>
  //           </div>
  //         </div>
  //       </div>
  //     </div>
  //   </div>
  // );
}
