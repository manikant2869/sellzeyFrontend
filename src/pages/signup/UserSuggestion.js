import { useState, useContext, useEffect } from "react";
import { useNavigate } from "react-router-dom"
import UserService from "../../services/UserService";
import UserFollowerServ from "../../services/userFollowerService"
import ProfileImage from "../../shared/ProfileImage";

const serv = new UserService();
const followServ = new UserFollowerServ();
function UserSuggestion() {
    const navigate = useNavigate();
    const [userList, setUserList] = useState([])
    useEffect(() => {
        getUserList()
    }, [])
    const getUserList = async () => {
        let data = await serv.listUser({})
        setUserList(data.data)
    }
    const handleFollowReq = async (id) => {
        try {
            let resp = await followServ.sendFollowReq({ followingId: id })
            if (resp.data) {
                setUserList(userList.filter(i => i._id !== id))
            }
        } catch (err) {
            console.log(err);
        }
    }
    const handleRemoveUser = (id) => {
        setUserList(userList.filter(i => i._id !== id))
    }
    return (
        <main className="w-100 clearfix socialMediaTheme">
            {/* login page Start*/}
            <div className="main_container">
                <div className="sigUpSection2 signUp_Section">
                    <div className="signUphead text-center mt-0 mb-4">
                        <h3>Follow </h3>
                        <p>Almost there. Finish creating your account</p>
                    </div>
                    <div className="suggestion_sec">
                        <div className="row">
                            {userList.map(item => (
                                <div className="col-sm-6 col-lg-4">
                                    <div className="suggestion_Card">
                                        <div className="seggestCardtop d-flex">
                                            <div className="suggstCardProfie">
                                                <ProfileImage url={item.profile_img} style={{ width: "70px", height: "70px" }} />
                                                {/* <img src={item.profile_img ? item.profile_img : "/images/profile/user.svg"} style={{ width: "70px", height: "70px" }} className="img-fluid" /> */}
                                            </div>
                                            <div className="aboutSuggestion">
                                                <h6 className="mb-1">{item.first_name} {item.last_name} {item.role.includes("userPaid") ? <img src="/images/icons/green-tick.svg" /> : <img src="/images/icons/dot.svg" />} </h6>
                                                <p className="mb-1">{item.title} </p>
                                                <p className="mb-0">{item.followers} Followers</p>
                                            </div>
                                        </div>
                                        <div className="seggestCardButton pt-4 mt-2 d-flex">
                                            <a href="javascript:void(0)" className="editComm_btn" onClick={() => handleRemoveUser(item._id)}>Skip</a>
                                            <a href="javascript:void(0)" className="btn btnColor" onClick={() => handleFollowReq(item._id)}>Follow</a>
                                        </div>
                                    </div>
                                </div>

                            ))}
                        </div>
                    </div>
                    <div className="back_Skipbtn d-flex justify-content-end">
                        <div className="allViews followBtndiv">
                            {/* <a href="javasript:void(0);" className="btn btn-1">Back</a> */}
                        </div>
                        <div className="skipBTn">
                            <a href="javascript:void(0)" className="btn btnColor" onClick={() => navigate("/")}>Skip</a>
                        </div>
                    </div>
                </div>
            </div>
            {/* login page End */}
        </main>

    )
}
export default UserSuggestion