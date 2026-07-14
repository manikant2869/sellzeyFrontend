import React, { useState, useEffect } from "react";
import TestimonalServices from "../../services/TestimonialService";
import BannerService from "../../services/BannerService";
import OwlCarousel from "react-owl-carousel";
import "owl.carousel/dist/assets/owl.carousel.css";
import "owl.carousel/dist/assets/owl.theme.default.css";
import { Rating } from "react-simple-star-rating";

export default function Home() {
  const TestimonialServ = new TestimonalServices();
  const BanneerServ = new BannerService();
  const [testimonialList, setTestimonialList] = useState([]);
  const [bannerInfo, setBannerInfo] = useState({});
  const [deleteRequest, setDeleteRequest] = useState(false);
  async function fetchDataApi() {
    try {
      let response = await TestimonialServ.listApi();
      let result = await BanneerServ.info();
      setBannerInfo((prev) => result.data[0]);
      setTestimonialList((prev) => response.data.rows);
    } catch (err) {
      throw err;
    }
  }
  const [rating, setRating] = useState(0);
  // Catch Rating value
  const handleRating = (rate) => {
    setRating(rate);

    // other logic
  };
  const onPointerEnter = () => console.log("Enter");
  const onPointerLeave = () => console.log("Leave");
  const onPointerMove = (value, index) => console.log(value, index);

  useEffect(() => {
    fetchDataApi();
  }, [deleteRequest]);

  return (
    <div>
      {/* <section className="banner-blocks">
        <div className="sptb-tab banner-block-text-wrapper">
          <div className="header-text mb-0">
            <div className="container">
              <div className="text-center text-white mb-6">
                <h1 className="mb-1">
                  Build the Best Design &amp; Creative Products
                </h1>
                <p>
                  It is a long established fact that a reader will be distracted
                  by the readable.
                </p>
              </div>
              <div className="row">
                <div className="col-xl-10 col-lg-12 col-md-12 d-block mx-auto">
                  <div className="search-background bg-transparent typewrite-text">
                    <div className="row">
                      <div className="col-xl-10 col-lg-12 col-md-12 d-block mx-auto">
                        <div className="form row no-gutters ">
                          <div className="form-group col-xl-6 col-lg-6 col-md-12 br-ts-3 br-bs-3 mb-0 bg-white">
                            <input
                              type="text"
                              className="form-control input-lg keywords-input"
                              id="text4"
                              placeholder="Search Your Product..."
                            />
                          </div>
                          <div className="form-group col-xl-4 col-lg-3 col-md-12 mb-0 bg-white select2-lg">
                            <select
                              className="form-control select2-show-search  border-bottom-0"
                              data-bs-placeholder="Select Category"
                            >
                              <optgroup label="Categories">
                                <option>All Categories</option>
                                <option value={1}>HTML</option>
                                <option value={2}>PSD</option>
                                <option value={3}>Wordpress</option>
                                <option value={4}>PHP</option>
                                <option value={5}>Angular</option>
                              </optgroup>
                            </select>
                          </div>
                          <div className="col-xl-2 col-lg-3 col-md-12 mb-0">
                            <a
                              href="javascript:void(0);"
                              className="btn ripple  btn-lg btn-block btn-secondary br-ts-md-0 br-bs-md-0"
                            >
                              Search
                            </a>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* /header-text */}
      {/* </div> */}
      {/* </section> */}
     
      <section className="banner-1 cover-image  section-bg-background-color">
        <div className="sptb-1">
          <div className="header-text text mb-0">
            <div className="container">
              <div className="row">
                <div className="col-lg-6">
                  <div className="text-white mt-xl-9 mb-5 mb-lg-0">
                    <h1 className="mb-5 display-4 font-weight-light">
                      {bannerInfo.title ? (
                        bannerInfo.title
                      ) : (
                        <span>
                          The{" "}
                          <span className="font-weight-semibold">
                            Best Designs{" "}
                          </span>
                          <br />
                          For Our Marketplace
                        </span>
                      )}
                    </h1>
                    <p className="fs-18 mb-4">
                      {/* If you are going to use a passage of Lorem Ipsum, you need
                      to be sure there isn't anything embarrassing hidden in the
                      middle of text. */}
                      {bannerInfo.subtitle ? (
                        bannerInfo.subtitle
                      ) : (
                        <span>
                          If you are going to use a passage of Lorem Ipsum, you
                          need to be sure there isn't anything embarrassing
                          hidden in the middle of text'.
                        </span>
                      )}
                    </p>
                    <a
                      href={"/offer"}
                      className="btn ripple  btn-secondary me-2"
                    >
                      Start Selling{" "}
                      <i className="fa fa-chevron-circle-right ms-1 mt-1 fs-13" />
                    </a>
                  </div>
                </div>
                <div className="col-lg-6">
                  <div className="illustrate-img1">
                    <img
                      // src="../assets/images/png/banner/b1.png"
                      src={
                        bannerInfo?.primary_image
                          ? bannerInfo.primary_image
                          : "../assets/images/png/banner/b1.png"
                      }
                      // className
                      alt="img"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* <section className="categories">
        <div className="container">
          <div className="row">
            <div className="col-xl-12 col-lg-12 col-md-12 d-block mx-auto">
              <div className="card mb-0 box-shadow">
                <div className="card-body">
                  <div className="search-background bg-transparent typewrite-text">
                    <div className="form row no-gutters ">
                      <div className="form-group col-xl-6 col-lg-6 col-md-12 mb-0 bg-white">
                        <input
                          type="text"
                          className="form-control input-lg keywords-input border-end-0 br-ts-3 br-bs-3 br-0"
                          id="text4"
                          placeholder="Search Your Product..."
                        />
                      </div>
                      <div className="form-group col-xl-4 col-lg-3 col-md-12 mb-0 bg-white select2-lg">
                        <select
                          className="form-control select2-show-search  border-bottom-0"
                          data-bs-placeholder="Select Category"
                        >
                          <optgroup label="Categories">
                            <option>All Categories</option>
                            <option value={1}>HTML</option>
                            <option value={2}>PSD</option>
                            <option value={3}>Wordpress</option>
                            <option value={4}>PHP</option>
                            <option value={5}>Angular</option>
                          </optgroup>
                        </select>
                      </div>
                      <div className="col-xl-2 col-lg-3 col-md-12 mb-0">
                        <a
                          href="javascript:void(0);"
                          className="btn ripple  btn-lg btn-block btn-primary br-ts-md-0 br-bs-md-0"
                        >
                          Search
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section> */}

      <section className="sptb">
        <div className="container">
          <div className="section-title center-block text-center">
            <h2>Get Cash in 3 Simple Steps</h2>
          </div>
          <div className="row">
            <div className="col-lg-4 col-md-4 col-sm-6">
              <div className>
                <div className="mb-lg-0 mb-4">
                  <div className="service-card text-center item-service">
                    <div className="bg-white icon-bg  icon-service about box-light-shadow">
                      <svg
                        className="icons-works"
                        viewBox="0 0 480.03335 480"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path d="m8.03125 448.015625h24v24c0 4.417969 3.582031 8 8 8h336c4.417969 0 8-3.582031 8-8v-32h-16v24h-320v-16h184v-16h-216v-344h64c4.417969 0 8-3.582031 8-8v-64h248v152h16v-120h16v136h16v-144c0-4.417969-3.582031-8-8-8h-24v-24c0-4.417969-3.582031-8-8-8h-264c-.160156 0-.304688.0820312-.464844.097656-.726562.035157-1.445312.179688-2.132812.421875-.238282.070313-.46875.15625-.699219.25-.875.382813-1.675781.925782-2.359375 1.597656l-72 72c-.667969.679688-1.210938 1.476563-1.597656 2.347657-.113282.246093-.175782.496093-.265625.75-.230469.664062-.367188 1.355469-.40625 2.054687 0 .175782-.105469.328125-.105469.503906v359.976563c0 2.128906.847656 4.167969 2.355469 5.667969 1.507812 1.503906 3.550781 2.339844 5.675781 2.332031zm64-420.6875v44.6875h-44.6875zm0 0" />
                        <path d="m248.03125 176.015625v-8h64v-40c-.015625-12.417969-9.507812-22.773437-21.878906-23.871094-.703125-.089843-1.410156-.132812-2.121094-.128906h-224c-13.253906 0-24 10.746094-24 24v256c0 13.257813 10.746094 24 24 24h120v-16h-80v-24h64v-16h-64v-24h56v-16h-56v-24h57.601562v-16h-57.601562v-24h72v-16h-72v-24h104v-16h-104v-24h128v8zm40.65625-55.941406c4.148438.316406 7.351562 3.78125 7.34375 7.941406v24h-48v-32.054687h39.664062c.328126.058593.660157.09375.992188.113281zm-224.65625-.058594h24v32h-32v-24c0-4.417969 3.582031-8 8-8zm24 272h-24c-4.417969 0-8-3.582031-8-8v-16h32zm0-40h-32v-24h32zm0-40h-32v-24h32zm0-40h-32v-24h32zm0-40h-32v-24h32zm0-40h-32v-24h32zm16-40v-32l128-.039063v32.039063zm0 0" />
                        <path d="m120.03125 72.015625h64v16h-64zm0 0" />
                        <path d="m200.03125 72.015625h32v16h-32zm0 0" />
                        <path d="m120.03125 40.015625h112v16h-112zm0 0" />
                        <path d="m413.6875 378.359375-1.023438 1.023437c35.003907-56.261718 21.496094-129.914062-31.195312-170.09375-52.691406-40.183593-127.292969-33.71875-172.289062 14.925782-44.996094 48.644531-45.636719 123.523437-1.476563 172.925781 44.160156 49.40625 118.640625 57.144531 172.007813 17.867187l57.695312 57.695313c9.753906 9.753906 25.5625 9.753906 35.3125 0 9.753906-9.75 9.753906-25.558594 0-35.308594zm-221.65625-66.34375c0-61.855469 50.144531-112 112-112s112 50.144531 112 112-50.144531 112-112 112c-61.828125-.066406-111.933594-50.171875-112-112zm263.03125 152c-2.378906.007813-4.660156-.9375-6.34375-2.621094l-56.6875-56.683593c4.355469-4.117188 8.414062-8.535157 12.152344-13.222657l57.214844 57.214844c2.566406 2.566406 3.335937 6.421875 1.949218 9.773437-1.386718 3.351563-4.65625 5.539063-8.285156 5.539063zm0 0" />
                        <path d="m304.03125 216.015625c-53.019531 0-96 42.980469-96 96s42.980469 96 96 96 96-42.980469 96-96c-.054688-52.996094-43.003906-95.941406-96-96zm-32 96c0-17.671875 14.328125-32 32-32 17.675781 0 32 14.328125 32 32 0 17.675781-14.324219 32-32 32-17.671875 0-32-14.324219-32-32zm-9.304688 24.328125c-13.738281-5.265625-26.105468-13.582031-36.160156-24.328125 10.054688-10.742187 22.421875-19.0625 36.160156-24.328125-8.925781 14.992188-8.925781 33.667969 0 48.65625zm82.609376-48.65625c13.742187 5.265625 26.105468 13.585938 36.160156 24.328125-10.054688 10.746094-22.417969 19.0625-36.160156 24.328125 8.925781-14.988281 8.925781-33.664062 0-48.65625zm-41.304688-55.671875c35.578125.042969 66.859375 23.554687 76.800781 57.714844-20.609375-15.933594-45.78125-24.855469-71.824219-25.457031-3.292968-.34375-6.609374-.34375-9.902343 0-26.0625.59375-51.25 9.511718-71.875 25.457031 9.941406-34.160157 41.226562-57.671875 76.800781-57.714844zm0 160c-35.574219-.042969-66.859375-23.550781-76.800781-57.710937 20.613281 15.933593 45.78125 24.851562 71.824219 25.457031 3.292968.339843 6.613281.339843 9.90625 0 26.058593-.59375 51.246093-9.515625 71.871093-25.457031-9.941406 34.160156-41.222656 57.667968-76.800781 57.710937zm0 0" />
                        <path d="m320.03125 312.015625c0 8.835937-7.164062 16-16 16s-16-7.164063-16-16 7.164062-16 16-16 16 7.164063 16 16zm0 0" />
                      </svg>
                    </div>
                    <div className="servic-data mt-3">
                      <h4 className="font-weight-semibold mb-2">
                        1. Create an offer
                      </h4>
                      <p className="text-muted mb-0">
                        Ready to make sales? Create an offer and sell your
                        products to us today
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-4 col-md-4 col-sm-6">
              <div className>
                <div className="mb-sm-0 mb-4">
                  <div className="service-card text-center item-service">
                    <div className="bg-white icon-bg  icon-service box-light-shadow about">
                      <svg
                        className="icons-works"
                        viewBox="0 1 511 511.99899"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path d="m207.820312 436.835938c-20.722656 0-37.582031 16.859374-37.582031 37.582031 0 20.722656 16.859375 37.582031 37.582031 37.582031 20.722657 0 37.582032-16.859375 37.582032-37.582031 0-20.722657-16.859375-37.582031-37.582032-37.582031zm0 59.957031c-12.335937 0-22.371093-10.039063-22.371093-22.375 0-12.335938 10.035156-22.375 22.371093-22.375 12.339844 0 22.375 10.039062 22.375 22.375 0 12.335937-10.039062 22.375-22.375 22.375zm0 0" />
                        <path d="m365.332031 436.835938c-20.722656 0-37.582031 16.859374-37.582031 37.582031 0 20.722656 16.859375 37.582031 37.582031 37.582031 20.722657 0 37.582031-16.859375 37.582031-37.582031 0-20.722657-16.859374-37.582031-37.582031-37.582031zm0 59.957031c-12.339843 0-22.375-10.039063-22.375-22.375 0-12.335938 10.035157-22.375 22.375-22.375 12.335938 0 22.371094 10.039062 22.371094 22.375 0 12.335937-10.035156 22.375-22.371094 22.375zm0 0" />
                        <path d="m491.113281 70.855469h-69.410156c-4.203125 0-7.605469 3.40625-7.605469 7.605469 0 4.199218 3.402344 7.605468 7.605469 7.605468h69.410156c3.03125 0 5.5 2.464844 5.5 5.5 0 3.03125-2.46875 5.5-5.5 5.5h-361.839843l-2.035157-11h264.046875c4.199219 0 7.601563-3.40625 7.601563-7.605468 0-4.199219-3.402344-7.605469-7.601563-7.605469h-266.867187l-3.222657-17.390625c-5.738281-30.980469-32.773437-53.464844-64.28125-53.464844h-28.535156c-15.371094 0-27.878906 12.507812-27.878906 27.882812 0 15.371094 12.507812 27.878907 27.878906 27.878907h28.535156c4.632813 0 8.609376 3.308593 9.453126 7.863281l.007812.042969c.007812.050781.015625.101562.027344.148437l36.785156 198.53125c.765625 4.128906 4.726562 6.851563 8.859375 6.089844 4.132813-.765625 6.859375-4.734375 6.09375-8.863281l-35.152344-189.730469h25.777344l54.242187 292.765625c3.09375 16.695313 17.664063 28.8125 34.644532 28.8125h206.957031c6.988281 0 12.675781 5.6875 12.675781 12.675781 0 6.988282-5.6875 12.671875-12.675781 12.671875h-206.960937c-29.191407 0-54.242188-20.835937-59.5625-49.542969l-13.792969-74.4375c-.765625-4.128906-4.730469-6.855468-8.859375-6.089843-4.132813.761719-6.859375 4.730469-6.09375 8.859375l13.792968 74.441406c6.65625 35.914062 37.992188 61.976562 74.515626 61.976562h206.960937c15.375 0 27.882813-12.503906 27.882813-27.878906s-12.507813-27.882812-27.882813-27.882812h-206.960937c-9.648438 0-17.929688-6.886719-19.6875-16.375l-5.292969-28.5625h246.023437c16.453125 0 30.570313-11.742188 33.570313-27.921875 0 0 16.238281-87.65625 16.242187-87.664063l19.160156-103.417968h3.445313c11.417969 0 20.707031-9.289063 20.707031-20.707032.003906-11.421875-9.285156-20.710937-20.703125-20.710937zm-101.792969 135.714843h-46.214843l3.648437-94.292968h52.90625zm-257.226562-94.292968h56.894531l10.339844 94.292968h-49.765625zm72.191406 0h52.90625l3.648438 94.292968h-46.214844zm68.125 0h59.125l-3.648437 94.292968h-51.828125zm-215.496094-71.722656h-28.535156c-6.988281 0-12.671875-5.683594-12.671875-12.671876 0-6.988281 5.6875-12.675781 12.671875-12.675781h28.535156c23.632813 0 43.972657 16.488281 48.996094 39.429688h-26.617187c-4.046875-8.4375-12.652344-14.082031-22.378907-14.082031zm95.46875 181.222656h48.613282l10.339844 94.292968h-41.484376zm63.914063 0h45.132813l3.648437 94.292968h-38.441406zm64 94.292968-3.648437-94.292968h50.652343l-3.652343 94.292968zm58.574219 0 3.648437-94.292968h45.132813l-10.339844 94.292968zm98.4375-15.484374c-1.664063 8.972656-9.492188 15.484374-18.613282 15.484374h-26.085937l10.34375-94.292968h48.957031zm17.417968-94.015626h-50.105468l10.339844-94.292968h57.238281zm0 0" />
                        <path d="m372.351562 471.503906c-2.566406-6.089844-11.492187-6.128906-14.042968 0-1.269532 3.050782-.363282 6.695313 2.199218 8.792969 2.4375 1.992187 5.945313 2.261719 8.664063.679687 3.242187-1.890624 4.613281-6.011718 3.179687-9.472656zm0 0" />
                        <path d="m214.835938 471.515625c-1.128907-2.878906-4.132813-4.777344-7.203126-4.695313-3.046874.082032-5.8125 2.023438-6.902343 4.867188-1.066407 2.773438-.394531 6.007812 1.714843 8.109375 2.394532 2.382813 6.179688 2.894531 9.121094 1.234375 3.285156-1.859375 4.742188-6.023438 3.269532-9.515625zm0 0" />
                      </svg>
                    </div>
                    <div className="servic-data mt-3">
                      <h4 className="font-weight-semibold mb-2">
                        2. Ship the Products
                      </h4>
                      <p className="text-muted mb-0">
                        Once your offer is approved , it's time to pack and ship
                        your products to our warehouse.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-4 col-md-4 col-sm-6">
              <div className>
                <div className>
                  <div className="service-card text-center">
                    <div className="bg-white icon-bg  icon-service box-light-shadow about">
                      <svg
                        className="icons-works"
                        viewBox="-8 0 480 480"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path d="m448 216v-120c0-17.671875-14.328125-32-32-32h-36.6875l-61.65625-61.65625c-.695312-.675781-1.507812-1.21875-2.398438-1.601562-.21875-.09375-.449218-.15625-.671874-.238282-.703126-.246094-1.4375-.390625-2.179688-.4335935-.117188.0078125-.253906-.0703125-.40625-.0703125h-232c-17.671875 0-32 14.328125-32 32v32h-16c-17.671875 0-32 14.328125-32 32v272c0 17.671875 14.328125 32 32 32h141.246094l-19.199219 64h-18.046875v16h176v-16h-18.046875l-19.199219-64h141.246094c17.671875 0 32-14.328125 32-32h-16c0 8.835938-7.164062 16-16 16h-384c-8.835938 0-16-7.164062-16-16v-16h104v-16h-104v-240c0-8.835938 7.164062-16 16-16h16v240h16v-288c0-8.835938 7.164062-16 16-16h224v40c.027344 22.082031 17.917969 39.972656 40 40h40v120h16v-128c0-.175781-.089844-.328125-.105469-.503906-.039062-.699219-.175781-1.394532-.40625-2.054688-.089843-.257812-.152343-.503906-.265625-.753906-.386718-.871094-.925781-1.664062-1.597656-2.34375l-2.3125-2.34375h20.6875c8.835938 0 16 7.164062 16 16v120zm-189.953125 184 19.199219 64h-106.492188l19.199219-64zm85.953125-320c-13.253906 0-24-10.746094-24-24v-28.6875l52.6875 52.6875zm0 0" />
                        <path d="m80 32h16v16h-16zm0 0" />
                        <path d="m112 32h16v16h-16zm0 0" />
                        <path d="m144 32h16v16h-16zm0 0" />
                        <path d="m216 184h16c4.417969 0 8 3.582031 8 8s-3.582031 8-8 8h-32v16h16v16h16v-16c13.253906 0 24-10.746094 24-24s-10.746094-24-24-24h-16c-4.417969 0-8-3.582031-8-8s3.582031-8 8-8h32v-16h-16v-16h-16v16c-13.253906 0-24 10.746094-24 24s10.746094 24 24 24zm0 0" />
                        <path d="m328 232c-1.304688.03125-2.578125.386719-3.710938 1.03125-.191406-.207031-.410156-.464844-.554687-.605469l-3.734375-3.738281v-68.6875c-.046875-35.328125-25.675781-65.421875-60.542969-71.097656l12-29.933594c.984375-2.46875.679688-5.265625-.8125-7.464844-1.496093-2.199218-3.984375-3.511718-6.644531-3.503906h-80c-2.65625 0-5.136719 1.316406-6.625 3.511719-1.488281 2.199219-1.792969 4.992187-.808594 7.457031l12 29.933594c-34.925781 5.578125-60.609375 35.726562-60.566406 71.097656v68.6875l-3.734375 3.738281c-4.890625 4.925781-8.464844 10.996094-10.402344 17.664063-4.167969-.65625-8.433593-.304688-12.4375 1.023437l-2.808593.910157c-9.785157 3.277343-16.890626 11.785156-18.367188 21.996093-1.476562 10.214844 2.925781 20.386719 11.382812 26.300781l71.75 50.230469c1.355469.949219 2.964844 1.453125 4.617188 1.449219h296v-16h-64v-88h64v-16zm-186.34375 5.65625c1.5-1.5 2.34375-3.535156 2.34375-5.65625v-72c-.023438-14.859375 5.867188-29.117188 16.375-39.625s24.765625-16.398438 39.625-16.375c2.652344 0 5.132812-1.320312 6.621094-3.515625 1.484375-2.195313 1.789062-4.988281.804687-7.453125l-11.609375-29.03125h56.367188l-11.609375 29.03125c-.984375 2.464844-.679688 5.257812.804687 7.453125 1.488282 2.195313 3.96875 3.515625 6.621094 3.515625 30.914062.035156 55.964844 25.085938 56 56v72c.035156.820312.195312 1.628906.480469 2.398438-17.074219-4.742188-35.363281-1.890626-50.183594 7.824218l-8.695313 5.777344h-41.601562c-15.464844 0-28 12.535156-28 28-.007812 1.976562.207031 3.945312.648438 5.871094.070312.351562.152343.695312.238281 1.039062l-48.199219-26.765625c1.082031-4.703125 3.472656-9.003906 6.886719-12.410156zm-40.855469 49.542969c-3.492187-2.449219-5.3125-6.65625-4.707031-10.882813.609375-4.222656 3.535156-7.746094 7.578125-9.117187l2.855469-.925781c2.996094-1.007813 6.273437-.691407 9.023437.863281l.539063.277343.351562.210938 63.671875 35.351562c.160157.085938.34375.128907.511719.207032.167969.082031.414062.175781.640625.257812.871094.347656 1.796875.535156 2.734375.558594h72v-16h-52c-5.714844.046875-10.648438-3.988281-11.734375-9.601562-.175781-.785157-.265625-1.589844-.265625-2.398438 0-6.628906 5.371094-12 12-12h44c1.574219 0 3.113281-.464844 4.425781-1.335938l10.734375-7.128906c11.648438-7.710937 26.214844-9.582031 39.433594-5.054687 3.621094 1.226562 7.066406 2.925781 10.246094 5.054687l6.96875 4.648438c.046875.632812.191406 1.289062.191406 1.894531v73.921875h-149.480469zm235.199219-31.199219v-8h48v88h-48zm0 0" />
                        <path d="m352 304h16v16h-16zm0 0" />
                      </svg>
                    </div>
                    <div className="servic-data mt-3">
                      <h4 className="font-weight-semibold mb-2">3. Get Paid</h4>
                      <p className="text-muted mb-0">
                        No more waiting around, get paid once your products are
                        delivered to us.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section>
        <div
          className="cover-image sptb bg-background-color"
          data-bs-image-src="../assets/images/banners/banner4.jpg"
        >
          <div className="content-text mb-0">
            <div className="container">
              <div className="text-center text-white ">
                <h1 className="mb-2">Subscribe</h1>
                <p className="fs-16">Subscribe to our newsletter for updates</p>
                <div className="row">
                  <div className="col-lg-8 mx-auto d-block">
                    <div className="mt-5">
                      <div className="input-group sub-input mt-1">
                        <input
                          type="text"
                          className="form-control input-lg "
                          placeholder="Enter your Email"
                        />
                        <button
                          type="button"
                          className="btn ripple  btn-secondary br-te-3  br-be-3"
                        >
                          Subscribe
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="sptb">
        <div className="container">
          <div className="section-title center-block text-center">
            <h2>Why Choose Us?</h2>
            <p>
              Maximize your profits by selling directly to us - no more
              third-party fees!
            </p>
          </div>
          <div className="item-all-cat center-block text-center">
            <div className="row">
              <div className="col-lg-3 col-md-12">
                <div className="card mb-lg-0 choose-us-home-card">
                  <div className="card-body">
                    <div className="status-info text-center">
                      <div className="status-img mb-5">
                        <i className="las la-hands-helping la-4x text-primary" />
                      </div>
                      <h3 className="mt-2 mb-2 "> Get paid quickly</h3>
                      <p className="text-muted mb-0">
                        No more waiting for weeks to get paid. Sell to us and
                        receive quick payment!
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-lg-3 col-md-12">
                <div className="card mb-lg-0 choose-us-home-card">
                  <div className="card-body">
                    <div className="status-info text-center">
                      <div className="status-img mb-5">
                        <i className="las la-comment-dollar la-4x text-secondary" />
                      </div>
                      <h3 className="mt-2 mb-2 ">
                        {" "}
                        Top Dollar for Your Goods{" "}
                      </h3>
                      <p className="text-muted mb-0">
                        Unlock the highest payout for your products.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-lg-3 col-md-12">
                <div className="card mb-0 choose-us-home-card">
                  <div className="card-body">
                    <div className="status-info text-center">
                      <div className="status-img mb-5">
                        <i className="las la-certificate la-4x text-info" />
                      </div>
                      <h3 className="mt-2 mb-2 ">Bulk Sales Made Easy</h3>
                      <p className="text-muted mb-0">
                        Simplify your sales process by selling to us in bulk
                        {"  -  "}
                        no need to worry about customer management.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-lg-3 col-md-12">
                <div className="card mb-0 choose-us-home-card">
                  <div className="card-body">
                    <div className="status-info text-center">
                      <div className="status-img mb-5">
                        <i className="las la-user-secret la-4x text-info" />
                      </div>
                      <h3 className="mt-2 mb-2 ">hassle-free sales with us</h3>
                      <p className="text-muted mb-0">
                        Say goodbye to return policies - sell to us and keep
                        your profit.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section class="sptb position-relative pattern">
        <div class="container">
          <div class="section-title center-block text-center">
            <h2 class="text-white position-relative">Testimonials</h2>
            <p class="text-white position-relative">
              {" "}
              All the Lorem Ipsum generators on the Internet tend to repeat
              predefined
            </p>
          </div>
          <div class="row">
            <div class="col-lg-12">
              <div class="">
                <div>
                  <div class="item">
                    <div class="row">
                      <div class="col-xl-10 col-md-12 d-block mx-auto">
                        <div class="row">
                          {testimonialList && testimonialList.length > 0 && (
                            <OwlCarousel nav>
                              {testimonialList.map((key, i) => {
                                return (
                                  <div class="col-md-12">
                                    <div class="card mb-md-0">
                                      <div class="card-body">
                                        <div class="d-flex testimonia mb-3">
                                          <a href="testimonial.html"></a>
                                          <div
                                            class="media-left d-flex owl-mediaimg avatar avatar-xl brround"
                                            data-bs
                                            alt=""
                                          >
                                            <img
                                              style={{
                                                borderRadius: "20px",
                                                position: "relative",
                                                left: "5px",
                                              }}
                                              src={key.image}
                                            />
                                          </div>
                                          <div class="media-body">
                                            <div class="ms-3 mt-4">
                                              <p class="overview text-dark">
                                                <b>{key.name}</b>,{" "}
                                                {key.designation}
                                              </p>
                                              <div className="App">
                                                <Rating
                                                  onClick={(event) =>
                                                    event.preventDefault()
                                                  }
                                                  initialValue={key.ratings}
                                                  allowHover={false}
                                                  allowFraction={true}
                                                  readonly={true}
                                                  size={15}
                                                />
                                                {/* {key.ratings} Rating */}
                                              </div>
                                            </div>
                                          </div>
                                        </div>
                                        <p class="text-muted mb-0">
                                          {key.message}
                                        </p>
                                      </div>
                                    </div>
                                  </div>
                                );
                              })}
                            </OwlCarousel>
                          )}
                          {/* <div class="col-md-6">
													<div class="card mb-0">
														<div class="card-body">
															<div class="d-flex testimonia mb-3">
																<a href="testimonial.html"></a>
																<div class="media-left d-flex owl-mediaimg avatar avatar-xl brround"
                                data-bs-image-src ="../assets/images/users/male/2.jpg" alt="">
																</div>
																<div class="media-body">
																	<div class="ms-3 mt-4">
																		<p class="overview text-dark"><b>Antonio Moreno</b>, Web Developer</p>
																		<div class="">
																			<span><i class="fa fa-star text-warning"></i></span>
																			<span><i class="fa fa-star text-warning"></i></span>
																			<span><i class="fa fa-star text-warning"></i></span>
																			<span><i class="fa fa-star-half-o text-warning"></i></span>
																			<span><i class="fa fa-star-o text-warning me-1"></i></span>
																		</div>
																	</div>
																</div>
															</div>
															<p class="text-muted mb-0">Sed ut perspiciatis unde omnis doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.</p>
														</div>
													</div>
												</div> */}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* <OwlCarousel className='owl-theme' loop margin={2} nav>
    <div class='item'>
        <h4>1</h4>
    </div>
    <div class='item'>
        <h4>2</h4>
    </div>
    <div class='item'>
        <h4>3</h4>
    </div>
    <div class='item'>
        <h4>4</h4>
    </div>
    <div class='item'>
        <h4>5</h4>
    </div>
    <div class='item'>
        <h4>6</h4>
    </div>
    <div class='item'>
        <h4>7</h4>
    </div>
    <div class='item'>
        <h4>8</h4>
    </div>
    <div class='item'>
        <h4>9</h4>
    </div>
    <div class='item'>
        <h4>10</h4>
    </div>
    <div class='item'>
        <h4>11</h4>
    </div>
    <div class='item'>
        <h4>12</h4>
    </div>
</OwlCarousel>; */}
      </section>
      {/* <section
        className="sptb cover-image sptb-tab bg-background2"
        data-bs-image-src="../assets/images/banners/banner3.jpg"
      >
        <div className="container">
          <div className="section-title center-block text-center">
            <h2 className="text-white position-relative">Testimonials</h2>
            <p className="text-white position-relative">
              Hear what our clients have to say about us
            </p>
          </div>
          <div className="row">
            <div className="col-md-12">
              <div className="owl-carousel testimonial-owl-carousel">
                <div className="item text-center">
                  <div className="row">
                    <div className="col-xl-8 col-md-12 d-block mx-auto">
                      <div className="testimonia">
                        <div className="owl-controls clickable">
                          <div className="owl-pagination">
                            <div className="owl-page active">
                              <span className />
                            </div>
                            <div className="owl-page ">
                              <span className />
                            </div>
                            <div className="owl-page">
                              <span className />
                            </div>
                          </div>
                        </div>
                        <h3 className="title">Elizabeth</h3>
                        <span className="post">Web Developer</span>
                        <div className="rating-stars mb-3">
                          <input
                            type="number"
                            readOnly="readonly"
                            className="rating-value star"
                            name="rating-stars-value"
                            defaultValue={4}
                          />
                          <div className="rating-stars-container">
                            <div className="rating-star sm">
                              <i className="fa fa-star" />
                            </div>
                            <div className="rating-star sm">
                              <i className="fa fa-star" />
                            </div>
                            <div className="rating-star sm">
                              <i className="fa fa-star" />
                            </div>
                            <div className="rating-star sm">
                              <i className="fa fa-star" />
                            </div>
                            <div className="rating-star sm">
                              <i className="fa fa-star" />
                            </div>
                          </div>
                        </div>
                        <p className="text-white-80">
                          <i className="fa fa-quote-left" />
                          Sed ut perspiciatis unde omnis iste natus error sit
                          voluptatem accusantium doloremque laudantium, totam
                          rem aperiam, eaque ipsa quae ab illo inventore
                          veritatis et quasi architecto beatae vitae dicta sunt
                          explicabo. Nemo enim ipsam voluptatem quia voluptas
                          sit aspernatur aut odit aut fugit, sed quia
                          consequuntur magni dolores eos qui ratione voluptatem
                          sequi nesciunt.
                        </p>
                      </div>
                      <a
                        href="testimonial.html"
                        className="btn ripple  btn-secondary"
                      >
                        View all Testimonials
                      </a>
                    </div>
                  </div>
                </div>
                <div className="item text-center">
                  <div className="row">
                    <div className="col-xl-8 col-md-12 d-block mx-auto">
                      <div className="testimonia">
                        <div className="owl-controls clickable">
                          <div className="owl-pagination">
                            <div className="owl-page ">
                              <span className />
                            </div>
                            <div className="owl-page active">
                              <span className />
                            </div>
                            <div className="owl-page">
                              <span className />
                            </div>
                          </div>
                        </div>
                        <div className="testimonia-data">
                          <h3 className="title">williamson</h3>
                          <span className="post">Web Developer</span>
                          <div className="rating-stars mb-3">
                            <input
                              type="number"
                              readOnly="readonly"
                              className="rating-value star"
                              name="rating-stars-value"
                              defaultValue={3}
                            />
                            <div className="rating-stars-container">
                              <div className="rating-star sm">
                                <i className="fa fa-star" />
                              </div>
                              <div className="rating-star sm">
                                <i className="fa fa-star" />
                              </div>
                              <div className="rating-star sm">
                                <i className="fa fa-star" />
                              </div>
                              <div className="rating-star sm">
                                <i className="fa fa-star" />
                              </div>
                              <div className="rating-star sm">
                                <i className="fa fa-star" />
                              </div>
                            </div>
                          </div>
                        </div>
                        <p className="text-white-80">
                          <i className="fa fa-quote-left" />
                          But I must explain to you how all this mistaken idea
                          of denouncing pleasure and praising pain was born and
                          I will give you a complete account of the system, and
                          expound the actual teachings of the great explorer of
                          the truth, the master-builder of human happiness.{" "}
                        </p>
                      </div>
                      <a
                        href="testimonial.html"
                        className="btn ripple  btn-secondary"
                      >
                        View all Testimonials
                      </a>
                    </div>
                  </div>
                </div>
                <div className="item text-center">
                  <div className="row">
                    <div className="col-xl-8 col-md-12 d-block mx-auto">
                      <div className="testimonia">
                        <div className="owl-controls clickable">
                          <div className="owl-pagination">
                            <div className="owl-page ">
                              <span className />
                            </div>
                            <div className="owl-page">
                              <span className />
                            </div>
                            <div className="owl-page active">
                              <span className />
                            </div>
                          </div>
                        </div>
                        <div className="testimonia-data">
                          <h3 className="title">Sophie Carr</h3>
                          <span className="post">Web Developer</span>
                          <div className="rating-stars mb-3">
                            <input
                              type="number"
                              readOnly="readonly"
                              className="rating-value star"
                              name="rating-stars-value"
                              defaultValue={3}
                            />
                            <div className="rating-stars-container">
                              <div className="rating-star sm">
                                <i className="fa fa-star" />
                              </div>
                              <div className="rating-star sm">
                                <i className="fa fa-star" />
                              </div>
                              <div className="rating-star sm">
                                <i className="fa fa-star" />
                              </div>
                              <div className="rating-star sm">
                                <i className="fa fa-star" />
                              </div>
                              <div className="rating-star sm">
                                <i className="fa fa-star" />
                              </div>
                            </div>
                          </div>
                        </div>
                        <p className="text-white-80">
                          <i className="fa fa-quote-left" />
                          Nemo enim ipsam voluptatem quia voluptas sit
                          aspernatur aut odit aut fugit, sed quia consequuntur
                          magni dolores eos qui ratione voluptatem sequi
                          nesciunt.
                        </p>
                      </div>
                      <a
                        href="testimonial.html"
                        className="btn ripple  btn-secondary"
                      >
                        View all Testimonials
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section> */}
    </div>
  );
}
