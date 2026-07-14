import PageBanner from "../PageBanner";
import { useParams, Link } from "react-router-dom";
import { useEffect, useState, useMemo, useRef } from "react";
import OfferService from "../../services/OfferService";
import MessageService from "../../services/MessageService";
import UserService from "../../services/UserService";
import moment from "moment";

const userServ = new UserService();
const service = new OfferService();
const messageServ = new MessageService();
function Message() {
  const { id } = useParams();
  const [messageList, setMessageList] = useState([]);
  const [newApiCall, setnewApiCall] = useState(true);
  const [offer, setOfferDetails] = useState({});
  const [userDetails, setUserDetails] = useState({});
  const inputref = useRef();


  const user = useMemo(() => {
    const user = JSON.parse(window.localStorage.getItem("user"))
    let Name ;
    let user_id ;
    let avatar ;
    if(user){
     Name = user.first_name + " " + user.last_name;
     user_id = user.id;
     avatar = user.first_name[0] + user.last_name[0];
    }

    return { Name, user_id, avatar };
  }, []);
  const getMessageApi = async () => {
    const result = await messageServ.list({id,sortBy: {"send_date": "asc" ,"send_time" : "asc"}});
    const response = await service.getOfferInfo(id);
    
    const userId = response?.offer?.user_id;
    if (userId) {
      const userData = await userServ.getUser(userId);
    
      setUserDetails((prev) => userData);
    }
    if (result) {
      setMessageList((prev) => result.data);
    }
    if (response) {
      setOfferDetails((prev) => response.offer);
    }
  };
  useEffect(() => {
    getMessageApi();
  }, [newApiCall]);
  const sendMessage = async (e) => {
    e.preventDefault();
    const message = inputref.current.value;

    const today = JSON.stringify(new Date());
    const todayArr = today.split("T");
    const date = todayArr[0].split('"')[1];
    const time = todayArr[1].split(".")[0];
    let obj = {
      offer_id: id,
      seller_id: user.user_id,
      send_by: "seller",
      message: message,
      send_date: date,
      send_time: time,
    };
    //    window.confirm(JSON.stringify(obj));
    let result = await messageServ.send(obj);
    if (result) {
      inputref.current.value = "";
      setnewApiCall((prev) => !prev);
    }
  };
  return (
    <div>
      <section>
        <PageBanner props="Message" />
      </section>
      <section className="sptb">
        <div className="container">
          <div className="card"
          //  style={{height:"initial"}}
          >
            {/* <div className="card-header border"> */}
              <div className="row">
                <div className="col-xl-8 col-lg-8 col-md-9 col-sm-5  mx-3 my-5">
                  <p className="h3">Offer Details</p>
                  <div>
                    <span className="fw-bold">Customer Remarks</span> :{" "}
                    {offer?.customerRemarks}
                    <br />
                    <span className="fw-bold">Offer Id</span> :{" "}
                    {id}
                    <br />
                  </div>
                  <label className="form-label fw-bolder my-1 text-primary">
                    Products List
                  </label>
                  <div className="border w-75">
                    <table className="table table-borderless">
                      <thead>
                        <tr>
                          <th>Name</th>
                          <th>Brand</th>
                          <th>UPC</th>
                          <th>Quantity</th>
                          <th>Price</th>
                        </tr>
                      </thead>
                      <tbody>
                    {offer?.offers_products?.map((off, i) => {
                      return (
                        <tr>
                          
                          <td >{off.product_name}</td> 
                          <td >{off.brand}</td> 
                          <td >{off.upc}</td> 
                          <td >{off.quantity}</td> 
                           <td >{off.price }</td>
                       
                        </tr>
                      );
                    })}
                    </tbody>
                    </table>
                  </div>
                </div>
                <div className="col-xl-3 col-lg-3 col-md-3 col-sm-4 mx-4 my-5 ">
                  <p className="h3">Client Details</p>
                  <address>
                    {userDetails.first_name} {userDetails.last_name}
                    <br />
                    {userDetails.address_1}
                    <br />
                    {userDetails.state}, {userDetails.city}
                    <br />
                    {userDetails.email}
                  </address>
                </div>
              </div>
            {/* </div> */}
            <div className="text-dark ms-3">
              <p className="mb-3 mt-5">
                <span className="fw-bold h3">Offer Date :</span>{" "}
                {moment( offer?.createdAt?.split("T")[0]).format("MM-DD-YYYY")}
              </p>
            </div>
            <div className="card-body">
              <div className="d-flex flex-column vh-100 overflow-auto ">
                <div className="text-end">
                  <Link to="/offerlist">
                    <button className="btn btn-primary m-2">offerlist</button>
                  </Link>
                  <Link to={"/offer/preview/" + id}>
                    <button className="btn btn-primary">preview offer</button>
                  </Link>
                </div>
                {Array.isArray(messageList) ? (
                  <>
                    {messageList?.map((messages) => {
                      return (
                        <div>
                          <div className="media ps-5 pe-5 pb-5 pt-3 mt-0">
                            <div className="d-flex me-3">
                              {user.image ? (
                                <img
                                  className="media-object brround"
                                  //   alt="64x64"
                                  src={user.image ? user.image : null}
                                />
                              ) : (
                                <span className="rounded-circle bg-dark text-white p-2">
                                  {messages.send_by == "admin"
                                    ? "AD"
                                    : user.avatar}
                                </span>
                              )}
                            </div>
                            <div className="media-body">
                              <h4 className="mt-0 mb-1 ">
                                {messages.send_by === "admin"
                                  ? "Admin"
                                  : user.Name}
                              </h4>
                              <small className="text-muted">
                                <i className="fa fa-calendar" />{" "}
                                {moment(messages.send_date).format("MM-DD-YYYY")}
                                <i className=" ms-3 fa fa-clock-o" />{" "}
                                {messages.send_time}
                              </small>
                              <p className="fs-15  mb-2 mt-2">
                                {messages.message}
                              </p>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </>
                ) : null}
              </div>
            </div>
          </div>
          <div className="input-group mb-3 ">
            <form
              className="row w-100 ms-1"
              onSubmit={(e) => {
                sendMessage(e);
              }}
            >
              <input
                type="text"
                ref={inputref}
                className="form-control w-100 p-5 col-9"
                placeholder="start typing"
                aria-label="Username"
                aria-describedby="basic-addon1"
              ></input>
              <button className="col-2 p-2 ms-3 btn btn-primary" type="submit">
                send
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
export default Message;
