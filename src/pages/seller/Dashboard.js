import React, { useEffect, useState, useContext } from "react";
import GlobalContext from "../../context/GlobalContext";
import { useFormik } from "formik";
import UserService from "../../services/UserService";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import * as Yup from "yup";
import PageBanner from "../PageBanner";
import SideBar from "./SideBar";
const serv = new UserService();
const ValidateSchema = Yup.object({
  first_name: Yup.string().required("First Name is a required field"),
  last_name: Yup.string().required("Last name is a required field"),
  phone: Yup.string().required("Phone number is required"),
  address_1: Yup.string().required("Address is required"),
  city: Yup.string().required("City is required"),
  state: Yup.string().required("State is required"),
  country: Yup.string().required("Country is required"),
});

export default function EditProfile() {
  const globalCtx = useContext(GlobalContext);
  const [isAuthentiCated, setIsAuthentiCated] = globalCtx.auth;
  const [userDetails, setUserDetails] = useState([]);
  const [userInfo, setUserInfo] = globalCtx.user;
  const [checkUserInfo, setCheckUserInfo] = useState(false);

  useEffect(() => {
    fetchProfile(userInfo.id);
    setCheckUserInfo(false);
  }, [checkUserInfo]);

  const fetchProfile = async (id) => {
    if (id) {
      const response = await serv.getUser(id);
      setUserDetails(response);
      if (response) {
        localStorage.removeItem("user");
        localStorage.setItem("user", JSON.stringify(response));
      }
    }
  };

  const onSubmit = async (details) => {
    let obj = details;
    try {
      const response = await serv.editProfile(obj);
      setCheckUserInfo(true);
      toast(response.message);
    } catch (err) {
      toast(err);
    }
  };
  const formik = useFormik({
    enableReinitialize: true,
    initialValues: userDetails,
    onSubmit,
    validationSchema: ValidateSchema,
  });

  const dispErrorMsg = (err) => {
    return (
      <div className="valid_feedbackMsg">
        <p
          style={{
            color: "red",
            marginTop: 10,
            textAlign: "left",
          }}
          className="user-auth-msg"
        >
          {err}
        </p>
      </div>
    );
  };

  return (
    <div>
      <section>
        <ToastContainer
          position="top-center"
          autoClose={5000}
          hideProgressBar={false}
          newestOnTop={false}
          closeOnClick
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
          theme="dark"
        />
        <PageBanner props="My Dashboard" />
      </section>
      <section className="sptb">
        <div className="container">
          <div className="row">
            <SideBar userDetails={userDetails} />
            <div className="col-xl-9 col-lg-12 col-md-12">
              <form onSubmit={formik.handleSubmit}>
                <div className="card mb-0">
                  <div className="card-header">
                    <h3 className="card-title">Edit Profile</h3>
                  </div>
                  <div className="card-body">
                    <div className="row">
                      <div className="col-sm-6 col-md-6">
                        <div className="form-group">
                          <label className="form-label">First Name</label>
                          <input
                            type="text"
                            placeholder="First Name"
                            onChange={formik.handleChange}
                            value={formik.values.first_name}
                            name="first_name"
                            className={
                              "form-control" +
                              (formik.touched.first_name &&
                              formik.errors.first_name
                                ? " is-invalid"
                                : "")
                            }
                          />
                          {formik.touched.first_name && formik.errors.first_name
                            ? dispErrorMsg("First Name is required")
                            : null}
                        </div>
                      </div>
                      <div className="col-sm-6 col-md-6">
                        <div className="form-group">
                          <label className="form-label">Last Name</label>
                          <input
                            type="text"
                            placeholder="Last Name"
                            onChange={formik.handleChange}
                            value={formik.values.last_name}
                            name="last_name"
                            className={
                              "form-control" +
                              (formik.touched.last_name &&
                              formik.errors.last_name
                                ? " is-invalid"
                                : "")
                            }
                          />
                          {formik.touched.last_name && formik.errors.last_name
                            ? dispErrorMsg("Last Name is required")
                            : null}
                        </div>
                      </div>
                      <div className="col-sm-6 col-md-6">
                        <div className="form-group">
                          <label className="form-label">Email address</label>
                          <input
                            type="email"
                            className="form-control"
                            placeholder="Email"
                            onChange={formik.handleChange}
                            value={formik.values.email}
                            disabled
                            name="email"
                          />
                        </div>
                      </div>
                      <div className="col-sm-6 col-md-6">
                        <div className="form-group">
                          <label className="form-label">Phone Number</label>
                          <input
                            type="number"
                            placeholder="Number"
                            onChange={formik.handleChange}
                            value={formik.values.phone}
                            name="phone"
                            className={
                              "form-control" +
                              (formik.touched.phone && formik.errors.phone
                                ? " is-invalid"
                                : "")
                            }
                          />
                          {formik.touched.phone && formik.errors.phone
                            ? dispErrorMsg("Phone number is required")
                            : null}
                        </div>
                      </div>
                      <div className="col-md-12">
                        <div className="form-group">
                          <label className="form-label">Address</label>
                          <input
                            type="text"
                            placeholder="Home Address"
                            onChange={formik.handleChange}
                            value={formik.values.address_1}
                            name="address_1"
                            className={
                              "form-control" +
                              (formik.touched.address_1 &&
                              formik.errors.address_1
                                ? " is-invalid"
                                : "")
                            }
                          />
                          {formik.touched.address_1 && formik.errors.address_1
                            ? dispErrorMsg("Address is required")
                            : null}
                        </div>
                      </div>
                      <div className="col-sm-6 col-md-6">
                        <div className="form-group">
                          <label className="form-label">City</label>
                          <input
                            type="text"
                            placeholder="City"
                            onChange={formik.handleChange}
                            value={formik.values.city}
                            name="city"
                            className={
                              "form-control" +
                              (formik.touched.city && formik.errors.city
                                ? " is-invalid"
                                : "")
                            }
                          />
                          {formik.touched.city && formik.errors.city
                            ? dispErrorMsg("City is required")
                            : null}
                        </div>
                      </div>
                      <div className="col-sm-6 col-md-6">
                        <div className="form-group">
                          <label className="form-label">State </label>
                          <input
                            type="text"
                            placeholder="State"
                            onChange={formik.handleChange}
                            value={formik.values.state}
                            name="state"
                            className={
                              "form-control" +
                              (formik.touched.state && formik.errors.state
                                ? " is-invalid"
                                : "")
                            }
                          />
                          {formik.touched.state && formik.errors.state
                            ? dispErrorMsg("State is required")
                            : null}
                        </div>
                      </div>
                      <div className="col-md-6 col-sm-6">
                        <div className="form-group">
                          <label className="form-label">Country</label>
                          <input
                            type="text"
                            placeholder="Country"
                            onChange={formik.handleChange}
                            value={formik.values.country}
                            name="country"
                            className={
                              "form-control" +
                              (formik.touched.country && formik.errors.country
                                ? " is-invalid"
                                : "")
                            }
                          />
                          {formik.touched.country && formik.errors.country
                            ? dispErrorMsg("Country is required")
                            : null}
                        </div>
                      </div>
                      <div className="col-sm-6 col-md-6">
                        <div className="form-group">
                          <label className="form-label">
                            Company Name (Optional)
                          </label>
                          <input
                            type="text"
                            className="form-control"
                            placeholder="Company"
                            onChange={formik.handleChange}
                            value={formik.values.company_name}
                            name="company_name"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="card-footer">
                    <button type="submit" className="btn ripple  btn-secondary">
                      Update Profile
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

// import React, { useEffect, useState } from "react";
// import AddEditOffers from "../offer/AddEditOffer";
// import OfferList from "../offer/OfferList";
// import PageBanner from "../PageBanner";
// import LeftSideNavbar from "./LeftSideNavbar";

// export default function Dashboard() {
//   const [checkOfferList, setCheckOfferList] = useState(false);
//   const [checkAddEditOffers, setCheckAddEditOffers] = useState(false);

//   useEffect(() => {}, []);
//   const changeTabs = async (key) => {
//     console.log(key);
//     setCheckOfferList(false);
//     setCheckAddEditOffers(false);

//     if (key == "offer") {
//       setCheckOfferList(true);
//     }
//     if (key == "offer-add-edit") {
//       setCheckAddEditOffers(true);
//     }
//   };

//   const getOfferId = async () => {
//     console.log("R+++");
//   };

//   return (
//     <section className="sptb">
//       <PageBanner props="My Dashboard" />
//       <div className="wrapper">
//         <div className="row" style={{ padding: 30 }}>
//           <div className="col-xl-3 col-lg-12 col-md-12">
//             <div className="card">
//               <aside className="app-sidebar doc-sidebar my-dash">
//                 <div className="app-sidebar__user clearfix">
//                   <ul className="side-menu">
//                     <li>
//                       <a className="side-menu__item ">
//                         <i className="side-menu__icon fe fe-user" />
//                         <span className="side-menu__label">Edit Profile</span>
//                       </a>
//                     </li>
//                     <li onClick={() => changeTabs("offer")}>
//                       <a className="side-menu__item">
//                         <i className="side-menu__icon fe fe-codepen" />
//                         <span className="side-menu__label">Offer List</span>
//                       </a>
//                     </li>
//                     <li onClick={() => changeTabs("offer-add-edit")}>
//                       <a className="side-menu__item">
//                         <i className="side-menu__icon fe fe-codepen" />
//                         <span className="side-menu__label">Add Offers</span>
//                       </a>
//                     </li>
//                     <li>
//                       <a className="side-menu__item">
//                         <i className="side-menu__icon fe fe-heart" />
//                         <span className="side-menu__label">My Favorite</span>
//                       </a>
//                     </li>
//                     <li>
//                       <a className="side-menu__item">
//                         <i className="side-menu__icon fe fe-credit-card" />
//                         <span className="side-menu__label">Payments</span>
//                       </a>
//                     </li>
//                     <li>
//                       <a className="side-menu__item">
//                         <i className="side-menu__icon fe fe-shopping-cart" />
//                         <span className="side-menu__label">Orders</span>
//                       </a>
//                     </li>
//                     <li>
//                       <a className="side-menu__item">
//                         <i className="side-menu__icon fe fe-edit" />
//                         <span className="side-menu__label">Statements</span>
//                       </a>
//                     </li>
//                     <li>
//                       <a className="side-menu__item">
//                         <i className="side-menu__icon fe fe-compass" />
//                         <span className="side-menu__label"> Safety Tips</span>
//                       </a>
//                     </li>
//                     <li>
//                       <a className="side-menu__item">
//                         <i className="side-menu__icon fe fe-settings" />
//                         <span className="side-menu__label">Settings</span>
//                       </a>
//                     </li>
//                     <li>
//                       <a className="side-menu__item">
//                         <i className="side-menu__icon fe fe-power" />
//                         <span className="side-menu__label">Logout</span>
//                       </a>
//                     </li>
//                   </ul>
//                 </div>
//               </aside>
//             </div>
//           </div>
//           <div className="col-xl-9 col-lg-12 col-md-12">
//             <div className="card">
//               {checkOfferList ? (
//                 <div>
//                   <OfferList />
//                 </div>
//               ) : (
//                 ""
//               )}
//               {checkAddEditOffers ? (
//                 <div>
//                   <AddEditOffers />
//                 </div>
//               ) : (
//                 ""
//               )}
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }
