import React, { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import OfferService from "../../services/OfferService";
import { ToastContainer, toast } from "react-toastify";
import PageBanner from "../PageBanner";
import SideBar from "../seller/SideBar";
import moment from "moment";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
const offerServ = new OfferService();


const offerStatus = [
  { value: "", label: "Offers status" },
  { value: "revised", label: "Revised" },
  { value: "closed", label: "Closed" },
  { value: "rejected", label: "Rejected" },
  { value: "approved", label: "Approved" },
  { value: "shipped", label: "Shipped" },
  { value: "delivered", label: "Delivered" },
  { value: "draft", label: "Draft" },
  { value: "sent", label: "Sent" },
  { value: "cancelled", label: "Cancelled" },
  { value: "delivered with defects", label: "Delivered With Defects" },
];

export default function NewOfferList() {
  const navigate = useNavigate();
  const [offers, setOffers] = useState([]);
  const [selectedStartDates, setSelectedStartDates] = useState("");
  const [selectedEndDate, setSelectedEndDates] = useState("");
  const [openAction, setOpenAction] = useState({
    open: false,
    index: false,
  });
  const [totalCount, setTotalCount] = useState(0);
  const [showmodal, HideModal] = useState(false);
  const [showRemarks, setShowRemarks] = useState({ open: false, remarks: "" });
  const [Singleoffers, setSingleOffers] = useState([]);
  const [search, setSearch] = useState({
    start: 0,
    length: 10,
    filter: { offer_status: "", payment_status: "", searchField: "" },
    sortBy: { createdAt: "desc" },
  });

  function togglemodal() {
    HideModal(!showmodal);
    downloadPdf(Singleoffers);
  }

  function togglemodalClose() {
    HideModal(!showmodal);
  }

  function togglemodalshow(key) {
    HideModal(!showmodal);
    setSingleOffers(key);
  }

  async function changePaymentInfo(e) {
    search.start = 0;
    let tempSearch = { ...search };
    if (!e) {
      search.filter.paymentInfo = "";
      tempSearch.filter.payment_status = "";
    } else {
      tempSearch.filter.payment_status = e.target.value;
    }

    setSearch(tempSearch);
  }

  async function changeOfferStatus(e) {
    search.start = 0;
    let tempSearch = { ...search };
    if (!e) {
      tempSearch.filter.date = {};
      tempSearch.filter.offerStatus = "";
    } else {
      tempSearch.filter.offerStatus = e.target.value;
    }

    setSearch(tempSearch);
  }

  function handleStartDateChange(date) {
    setSelectedStartDates(date);
  }

  function handleEndDateChange(date) {
    setSelectedEndDates(date);
    let start_date = changeDateFormat(selectedStartDates);
    let end_date = changeDateFormat(date);
    if (selectedStartDates > date) {
      alert("End date should be greater than start date");
    } else {
      if (selectedStartDates && date) {
        search.filter.date = { from_date: start_date, to_date: end_date };
        fetchOfferList();
      }
    }
  }

  function changeDateFormat(date) {
    const NewDate = new Date(date);
    return (
      NewDate.getFullYear() +
      "-" +
      (NewDate.getMonth() + 1) +
      "-" +
      NewDate.getDate()
    );
  }

  const handlePaging = (pageToView) => {
    search.start = parseInt(pageToView) * search.length - search.length;
    setSearch(JSON.parse(JSON.stringify(search)));
  };

  let active = Math.ceil((search.start + 1) / search.length);
  let pages = Math.ceil(totalCount / search.length);

  useEffect(() => {
    fetchOfferList();
  }, [search]);
  const fetchOfferList = async () => {
    try {
      const response = await offerServ.list(search);
      if (response.data) {
        for (let i = 0; i < response.data.length; i++) {
          response.data[i].createdAt = moment(
            response.data[i].createdAt
          ).format("MM-DD-YYYY");
          let offer_status = response.data[i].offer_status;
          if (offer_status === "closed" || offer_status === "rejected") {
            response.data[i].className = "badge bg-danger";
          } else if (
            offer_status === "shipped" ||
            offer_status === "approved"
          ) {
            response.data[i].className = "badge bg-success";
          } else if (offer_status === "revised") {
            response.data[i].className = "badge bg-info";
          } else {
            response.data[i].className = "badge bg-primary";
          }
        }
        setOffers(response.data);
        setTotalCount(response.total);
      }
    } catch (err) {
      throw err;
    }
  };
 
  const CloneOffer = async (key) => {
    try {
      if (window.confirm("Are you sure you want to clone this Offer?")) {
        let response = await offerServ.clone(key.id);
        if (response.message) {
          fetchOfferList();
          toast.success(response.message);
          // setTotalCount(totalCount - 1);
        } else {
          toast.error("Offer not cloned");
        }
      }
    } catch (err) {
      throw err;
    }
  };


  const deleteOffers = async (key) => {
    try {
      if (window.confirm("Are you sure you want to delete this Offer?")) {
        let response = await offerServ.delete(key.id);
        if (response.message) {
          fetchOfferList();
          toast.success(response.message);
          // setTotalCount(totalCount - 1);
        } else {
          toast.error("Offer not deleted ");
        }
      }
    } catch (err) {
      throw err;
    }
  };

  function ResetValue() {
    changePaymentInfo("");
    changeOfferStatus("");
    setSelectedEndDates();
    setSelectedStartDates();
  }

  const addEditOffer = (key) => {
    navigate("/offer/" + key.id);
  };
  const previewOffer = (key) => {
    navigate("/offer/preview/" + key.id);
  };
  const downloadPdf = async (key) => {
    try {
      let response = await offerServ.GetPdf(key.id);
      window.open(response.data);
    } catch (err) {
      throw err;
    }
  };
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
  const handleRemarks = (index) => {
    let remarks = "";
    for (let i = 0; i < offers.length; i++) {
      if (i == index) {
        remarks = offers[i].customerRemarks;
        break;
      }
    }
    console.log("remarks of this offer is ",remarks)
    setShowRemarks((prev) => {
      return {
        open: true,
        remarks,
      };
    });
  };
  return (
    <div>
      {showmodal == true && (
        <>
          <div className="modal d-block mt-5 pt-5" tabIndex={-1} role="dialog">
            <div className="modal-dialog" role="document">
              <div className="modal-content">
                <div className="modal-header">
                  <h5 className="modal-title">Instructions</h5>
                  <button
                    type="button"
                    className="close"
                    data-dismiss="modal"
                    aria-label="Close"
                    onClick={togglemodalClose}
                  >
                    <span aria-hidden="true">×</span>
                  </button>
                </div>
                <div className="modal-body">
                  <p>Your offer has been approved. Please take pdf.</p>
                </div>
                <div className="modal-footer">
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={togglemodal}
                  >
                    Ok
                  </button>
                </div>
              </div>
            </div>
          </div>
          <div className="modal-backdrop show"></div>
        </>
      )}
      {showRemarks.open == true && (
        <>
          <div className="modal d-block mt-5 pt-5" tabIndex={-1} role="dialog">
            <div className="modal-dialog" role="document">
              <div className="modal-content">
                <div className="modal-header">
                  <h5 className="modal-title">Remarks</h5>
                  <button
                    type="button"
                    className="close"
                    data-dismiss="modal"
                    aria-label="Close"
                    onClick={() => {
                      setShowRemarks((prev) => {
                        return {
                          open: false,
                          remarks: "",
                        };
                      });
                    }}
                  >
                    <span aria-hidden="true">×</span>
                  </button>
                </div>
                <div className="modal-body">
                  {showRemarks.remarks}
                </div>
              </div>
            </div>
          </div>
          <div className="modal-backdrop show"></div>
        </>
      )}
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
        <PageBanner props="Offers List" />
      </section>
      <section className="sptb">
        <div className="container">
          <div className="row">
            <SideBar />
            <div className="col-xl-9 col-lg-12 col-md-12">
              <div className="card mb-0">
                <ToastContainer />
                <div className="card-header ">
                  <h3 className="card-title">Offers List</h3>
                </div>
                {/* <Calendar
                  onChange={handleStartDateChange}
                  value={selectedStartDates}
                  placeholder="Start Date"
                />
                <Calendar
                onChange={handleEndDateChange} 
                placeholder="End Date"
                  value={selectedEndDate}
                /> */}

                <div className="table-responsive statement-card">
                  <table className="table card-table table-vcenter text-nowrap">
                    <tbody>
                      <tr>
                        <th>
                          <DatePicker
                            selected={selectedStartDates}
                            placeholderText="Start Date"
                            onChange={(date) => handleStartDateChange(date)}
                          />
                        </th>
                        <th>
                          <DatePicker
                            selected={selectedEndDate}
                            placeholderText="End Date"
                            onChange={(date) => handleEndDateChange(date)}
                          />
                        </th>
                        <th>
                          <select
                            onChange={(e) => changeOfferStatus(e)}
                            className="p-1"
                            value={search.filter.offerStatus}
                          >
                            {offerStatus.map((st) => {
                              return (
                                <option value={st.value}>{st.label} </option>
                              );
                            })}
                          </select>
                        </th>
                        <th>
                          <select
                            onChange={(e) => changePaymentInfo(e)}
                            className="p-1"
                            value={search.filter.paymentInfo}
                          >
                            <option className="p-1" value="">
                              Payment status
                            </option>
                            <option className="p-1" value="Paid">
                              Paid
                            </option>
                            <option className="p-1" value="unpaid">
                              unpaid
                            </option>
                          </select>
                        </th>
                        <th>
                          <button
                            className="btn ripple  btn-sm btn-secondary "
                            onClick={() => ResetValue()}
                          >
                            Reset
                          </button>
                        </th>
                      </tr>
                    </tbody>
                  </table>
                </div>
                {/* <div className="row mt-3" style={{position:"relative",left:"45px"}}>
                  
                  <div className="col-3">
                    <label>Start Date</label>
                    <DatePicker
                    selected={selectedStartDates}
                    onChange={(date) => handleStartDateChange(date)}
                    />
                  </div>
                  
                  <div className="col-2">
                  <label>End Date</label>
                    <DatePicker
                    selected={selectedEndDate}
                    onChange={(date) => handleEndDateChange(date)}
                    />
                  </div>
                  <div className="col-2">
                    <select 
                   onChange={(e) => changeOfferStatus(e)}
                    className="p-1" value={search.filter.offerStatus}>
                    {offerStatus.map((st) => {
                        return <option value={st.value}>{st.label} </option>;
                      })}
                  </select>
                  </div>
                  
                  <div className="col-2">
                    <select 
                   onChange={(e) => changePaymentInfo(e)}
                  className="p-1" value={search.filter.paymentInfo}>
                    <option className="p-1" value="">Payment status</option>
                    <option className="p-1" value="Paid">Paid</option>
                    <option className="p-1" value="unpaid">unpaid</option>
                  </select>
                  </div>
                  <div className="col-2">
                    Reset filter
                  </div>
                  
                </div> */}
                <div className="card-body">
                  <div className="table-responsive statement-card">
                    <table className="table card-table table-vcenter text-nowrap border-bottom">
                      <thead>
                        <tr>
                          <th>Offer ID</th>
                          <th>Remarks</th>
                          <th>Created At</th>
                          <th>Offer Status</th>
                          <th>Total Price</th>
                          <th>
                            Payment
                            <br />
                            STATUS
                          </th>
                          <th className="position-relative">Action</th>
                        </tr>
                      </thead>
                      <tbody>
                        {offers.map((key, index) => {
                          return (
                            <tr key={index}>
                              <Link
                                to={
                                  key.offer_status == "draft"
                                    ? `/offer/${key.id}`
                                    : `/offer/preview/${key.id}`
                                }
                              >
                                <td className="text-primary">
                                  {key.id ? key.id : "NF"}
                                </td>
                              </Link>
                              <td className="text-center hands-icon">
                                <i
                                  className="fa fa-sticky-note-o"
                                  aria-hidden="true"
                                  onClick={() => {
                                    handleRemarks(index);
                                  }}
                                ></i>
                              </td>
                              <td className="fs-16">
                                {key.createdAt ? key.createdAt : "NF"}
                              </td>
                              <td className="text-center">
                                <a
                                  href="javascript:void(0);"
                                  className={
                                    key?.className
                                      ? key.className
                                      : "badge bg-info"
                                  }
                                >
                                  {key.offer_status
                                    ? key.offer_status.toUpperCase()
                                    : "NF"}
                                </a>
                              </td>
                              <td className="font-weight-semibold fs-18 text-center">
                                {key.total_price ? key.total_price : "NF"}
                              </td>

                              <td className="text-center">
                                <a
                                  href="javascript:void(0);"
                                  className={
                                    key?.payment_status === "paid"
                                      ? "badge bg-primary"
                                      : "badge bg-red"
                                  }
                                >
                                  {key.payment_status
                                    ? key.payment_status.toUpperCase()
                                    : "NF"}
                                </a>
                              </td>
                              <td>
                                <i
                                  className="fa fa-ellipsis-v p-2 hands-icon"
                                  aria-hidden="true"
                                  onClick={() =>
                                    setOpenAction((prev) => {
                                      return {
                                        open: !prev.open,
                                        index: index,
                                        count: 4,
                                      };
                                    })
                                  }
                                ></i>
                                {openAction.open &&
                                  openAction.index == index && (
                                    <div className="border rounded bg-white z-10 position-absolute top-10  end-30">
                                      <ul className="list-group ">
                                        {/* <a
                                  className="fa fa-trash action-icons delete-btn"
                                  onClick={() => deleteOffers(key)}
                                ></a> */}
                                        {key.offer_status === "draft" ? (
                                          <li
                                            className="mx-3 my-1 mt-2 border-0 d-flex jusity-content-around pe-auto hands-icon"
                                            onClick={() => {
                                              deleteOffers(key);
                                            }}
                                          >
                                            <span className="fa fa-trash action-icons delete-btn me-1"></span>

                                            <span className="text-primary fw-light ms-3">
                                              Delete Offer
                                            </span>
                                          </li>
                                        ) : null}
                                        {/* <a
                                  className={
                                    key.offer_status === "approved" || key.offer_status == "shipped" || key.offer_status == "rejected" || key.offer_status == "closed"
                                      ? null
                                      : "fa fa-edit action-icons edit-btn"
                                  }
                                  onClick={() => addEditOffer(key)}
                                ></a> */}
                                        {key.offer_status === "draft" ||
                                        key.offer_status == "sent"   ?  (
                                          <li
                                            className="mx-3 my-1 border-0 mt-0 d-flex jusity-content-around hands-icon"
                                            onClick={() => {
                                              addEditOffer(key);
                                            }}
                                          >
                                            <span
                                              className={
                                                "fa fa-edit action-icons edit-btn"
                                              }
                                            ></span>

                                            <span className="text-primary fw-light ms-3">
                                              {" "}
                                              Edit Offer
                                            </span>
                                          </li>
                                        ) : null }
                                        
                                        {/* <a
                                  className="fa fa-eye action-icons eye-btn"
                                  onClick={() => previewOffer(key)}
                                ></a> */}
                                        <li
                                          className="mx-3 my-1 border-0 m-0 d-flex jusity-content-around hands-icon"
                                          onClick={() => previewOffer(key)}
                                        >
                                          <span className="fa me-1  fa-eye action-icons eye-btn"></span>

                                          <span className="text-primary fw-light ms-3">
                                            Preview Offer
                                          </span>
                                        </li>
                                        {/* <a
                                          className={
                                            key.offer_status == "approved"
                                              ? null
                                              : "fa fa-file-pdf-o action-icons"
                                          }
                                          onClick={() => togglemodalshow(key)}
                                        ></a> */}

                                        {key.offer_status ==
                                        "approved" ? null : (
                                          <li
                                            className="mx-3 my-1 border-0 m-0 d-flex jusity-content-around hands-icon"
                                            onClick={() => togglemodalshow(key)}
                                          >
                                            <span
                                              className="fa fa-file-pdf-o action-icons"
                                              data-toggle="modal"
                                              data-target="#myModal"
                                            ></span>

                                            <span className="text-primary fw-light ms-3 me-1">
                                              {" "}
                                              Download Pdf
                                            </span>
                                          </li>
                                        )}
                                        {/* <a
                                          class="fa fa-clone action-icons"
                                          onClick={() => CloneOffer(key)}
                                        ></a> */}
                                        <li
                                          className="mx-3 my-1 border-0 m-0 d-flex jusity-content-around hands-icon"
                                          onClick={() => CloneOffer(key)}
                                        >
                                          <span className="fa fa-clone action-icons me-1 fa-solid "></span>

                                          <span className="text-primary fw-light ms-3">
                                            Clone Offer
                                          </span>
                                        </li>
                                      </ul>
                                    </div>
                                  )}
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                  {pages > 1 && (
                    <ul className="pagination">
                      {active > 1 && (
                        <li className="page-item page-prev">
                          <a
                            className="page-link"
                            href="javascript:void(0);"
                            onClick={() => handlePaging(active - 1)}
                          >
                            Prev
                          </a>
                        </li>
                      )}
                      {[...Array(pages).keys()].map((i) => (
                        <li className={"page-item" + (active == i + 1)}>
                          <a
                            className="page-link"
                            href="javascript:void(0);"
                            onClick={() => handlePaging(i + 1)}
                          >
                            {i + 1}
                          </a>
                        </li>
                      ))}

                      {active < pages && (
                        <li className="page-item page-next">
                          <a
                            className="page-link"
                            href="javascript:void(0);"
                            onClick={() => handlePaging(active + 1)}
                          >
                            Next
                          </a>
                        </li>
                      )}
                    </ul>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
