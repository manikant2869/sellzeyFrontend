import React, { useState, useEffect, useContext } from "react";
import GlobalContext from "../../context/GlobalContext";
import moment from "moment";
export default function DetailAbout({ onClose, onEdit, user, isEditable }) {
    // const globalCtx = useContext(GlobalContext);
    // const [user, setUser] = globalCtx.user;
    return (
        <>
            <div className="modal" style={{ display: "block" }}>
                <div className="vertical-alignment-helper">
                    <div className="vertical-align-center">
                        <div className="edit_profile editproBiomodal modal-dialog modal-lg">
                            <div className="modal-content">
                                {/* Modal Header */}
                                <div className="modal-header">
                                    <div className="followesNav">
                                        <h4 className="mb-0">About</h4>
                                    </div>
                                    <div className="createPostRight d-flex align-items-center">
                                        <button type="button" className="btn-close" onClick={onClose} />
                                    </div>
                                </div>
                                {/* Modal body */}
                                <div className="modal-body px-0">
                                    <div className="tabSendContent">
                                        <div className="aboutboi_modaldata">
                                            <div className="mb-3 mb-sm-4 commonform">
                                                <label htmlFor="useBio" className="form-label">Bio</label>
                                                <textarea className="form-control" rows={5} id="useBio" defaultValue={user?.bio} />
                                            </div>
                                            <div className="other_option mb-4">
                                                <img src="/images/profile/user.svg" /> <span>{user?.gender}</span>
                                            </div>
                                            <div className="other_option mb-4">
                                                <img src="/images/profile/gift.svg" /> <span>{moment(user?.date_of_birth).format("DD[th] MMMM, YYYY")}</span>
                                            </div>
                                            <div className="other_option mb-4">
                                                <img src="/images/profile/envelope-alt.svg" /> <span>{user?.email}</span>
                                            </div>
                                            {isEditable &&
                                                <div className="userprof_btns justify-content-center">
                                                    <a href="javascript:void(0)" className="editComm_btn" onClick={onEdit}> <img src="/images/profile/editIcon.svg" /> Edit Profile</a>
                                                </div>}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="modal-backdrop show"></div>
        </>
    )
}