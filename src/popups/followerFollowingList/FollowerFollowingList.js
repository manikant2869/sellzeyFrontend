import React, { useState, useEffect, useContext } from "react";
import GlobalContext from "../../context/GlobalContext";
import UserFollowerService from "../../services/userFollowerService";
import ProfileImage from "../../shared/ProfileImage";
import { Link } from "react-router-dom";
import Unfollow from "../unfollow/Unfollow";
export default function FollowerFollowingList({ onClose, post, type }) {
    const userFollowerServ = new UserFollowerService()
    const globalCtx = useContext(GlobalContext);
    const [user, setUser] = globalCtx.user;
    const [userType, setUserType] = useState(type);
    const [userList, setUserList] = useState([]);
    const [searchText, setSearchText] = useState("")
    const [showUnfollowPopup, setShowUnfollowPopup] = useState(false)
    const [unfollowUserData, setUnfollowUserData] = useState(null)
    useEffect(() => {
        getFollowerList()
    }, [userType, searchText])
    const getFollowerList = async () => {
        try {
            let obj = {
                filter: {
                    listType: userType,
                    searchText: searchText
                }
            }
            let resp = await userFollowerServ.listUser(obj);
            if (resp.data) {
                setUserList([...resp.data])
            }
        } catch (error) {
            console.log(error);
        }
    }
    const unfollowUser = async (id, userName) => {
        setUnfollowUserData({ id: id, userName: userName })
        setShowUnfollowPopup(true)
        // try {
        //     await userFollowerServ.unfollowUser(id).then(resp => {
        //         if (resp.message) {
        //             getFollowerList()
        //         }
        //     }).catch(err => {
        //         console.log(err);
        //     })
        // } catch (err) {
        //     console.log(err);
        // }
    }
    const followUser = async (id) => {
        try {
            let obj = { followingId: id }
            await userFollowerServ.sendFollowReq(obj).then(resp => {
                if (resp.data) {
                    getFollowerList()
                }
            }).catch(err => {
                console.log(err);
            })
        } catch (err) {
            console.log(err);
        }
    }
    return (
        <>
            <div className="modal show" style={{ display: "block" }}>
                <div className="vertical-alignment-helper">
                    <div className="vertical-align-center">
                        <div className="followModel modal-dialog modal-lg">
                            <div className="modal-content">
                                <div className="modal-header">
                                    <div className="followesNav">
                                        <ul className="nav nav-pills">
                                            <li className="nav-item">
                                                <a className={"nav-link " + (userType == "follower" ? "active" : "")} onClick={() => setUserType("follower")} href="#followers">Followers</a>
                                            </li>
                                            <li className="nav-item">
                                                <a className={"nav-link " + (userType == "following" ? "active" : "")} onClick={() => setUserType("following")} href="#following">Following</a>
                                            </li>
                                        </ul>
                                    </div>
                                    <button type="button" onClick={onClose} className="btn-close" />
                                </div>
                                {/* Modal body */}
                                <div className="modal-body">
                                    <div className="tab-content">
                                        <div className={"tab-pane " + (userType == "follower" ? "active" : "")}>
                                            <div className="followersList">
                                                <div className="followSearch">
                                                    <div className="followSearchInner">
                                                        <img src="images/icons/search.svg" alt="search" className="img-fluid" />
                                                        <input type="text" onChange={(e) => setSearchText(e.target.value)} value={searchText} className="form-control" placeholder="Search" name="search" />
                                                    </div>
                                                </div>
                                                <div className="followListsInner">
                                                    {userList.map((item, idx) => {
                                                        return (
                                                            <div className="otherUser">
                                                                <div className="followOtherUser">
                                                                    <div className="followOtherUserPic">
                                                                        {/* <img src="images/img/profile-image2.png" alt="search" className="img-fluid" /> */}
                                                                        <Link to={"/userprofile/" + item.userId?._id}>
                                                                            <ProfileImage url={item.userId?.profile_img} />
                                                                        </Link>
                                                                    </div>
                                                                    <div className="followOtherUserName">
                                                                        <Link to={"/userprofile/" + item.userId?._id}>
                                                                            <h5 className="mb-0">{item.userId?.first_name ? `${item.userId.first_name} ${item.userId.last_name}` : item.userId.user_name} {item.userId?.role.includes("userPaid") ? <img src="/images/icons/green-tick.svg" /> : <img src="/images/icons/dot.svg" />} </h5>
                                                                        </Link>
                                                                        <p className="mb-0">{item.userId?.title}</p>
                                                                    </div>
                                                                </div>
                                                                <div className="followBtn">
                                                                    {item.is_following ?
                                                                        <a href="javascript:void(0);" onClick={() => unfollowUser(item.userId?._id, item.userId?.user_name)} className="btn followingBtn">Following</a>
                                                                        : <a href="javascript:void(0);" onClick={() => followUser(item.userId?._id)} className="btn followerBtn">Follow</a>
                                                                    }
                                                                </div>
                                                            </div>
                                                        )
                                                    })}
                                                </div>
                                            </div>
                                        </div>
                                        <div className={"tab-pane " + (userType == "following" ? "active" : "")}>
                                            <div className="followingList">
                                                <div className="followersList">
                                                    <div className="followSearch">
                                                        <div className="followSearchInner">
                                                            <img src="images/icons/search.svg" alt="search" className="img-fluid" />
                                                            <input type="text" onChange={(e) => setSearchText(e.target.value)} value={searchText} className="form-control" placeholder="Search" name="search" />
                                                        </div>
                                                    </div>
                                                    <div className="followListsInner">
                                                        {userList.map((item, idx) => {
                                                            return (
                                                                <div className="otherUser">
                                                                    <div className="followOtherUser">
                                                                        <div className="followOtherUserPic">
                                                                            <Link to={"/userprofile/" + item.followingId?._id}>
                                                                                <ProfileImage url={item.followingId?.profile_img} />
                                                                            </Link>
                                                                        </div>
                                                                        <div className="followOtherUserName">
                                                                            <Link to={"/userprofile/" + item.followingId?._id}>
                                                                                <h5 className="mb-0">{item.followingId?.first_name ? `${item.followingId.first_name} ${item.followingId.last_name}` : item.followingId.user_name} {item.followingId?.role.includes("userPaid") ? <img src="/images/icons/green-tick.svg" /> : <img src="/images/icons/dot.svg" />} </h5>
                                                                            </Link>
                                                                            <p className="mb-0">{item.followingId?.title}</p>
                                                                        </div>
                                                                    </div>
                                                                    <div className="followBtn">
                                                                        <a href="javascript:void(0);" onClick={() => unfollowUser(item.followingId?._id, item.followingId?.user_name)} className="btn followingBtn">Following</a>
                                                                    </div>
                                                                </div>
                                                            )
                                                        })}
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            {showUnfollowPopup && <Unfollow onClose={() => { setUnfollowUserData(null); setShowUnfollowPopup(false); getFollowerList() }} userData={unfollowUserData} />}
            {!showUnfollowPopup && <div className="modal-backdrop show"></div>}
        </>
    )
}