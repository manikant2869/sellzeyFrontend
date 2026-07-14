import React, { useState, useEffect, useContext, useRef } from "react";
import GlobalContext from "../../context/GlobalContext";
import UserService from "../../services/UserService";
import Cropper from "react-cropper";
import "cropperjs/dist/cropper.css";
import util from "../../util/util";
export default function EditProfileImage({ file, onClose, onComplete }) {
    const userServ = new UserService()
    const globalCtx = useContext(GlobalContext);
    const [user, setUser] = globalCtx.user;
    const [toBeCroped, setToBeCroped] = useState(URL.createObjectURL(file))
    const [cropedImage, setCropedImage] = useState("")
    const cropperRef = useRef(null);
    const [zoom, setZoom] = useState(1)
    const onCrop = () => {
        const imageElement = cropperRef?.current;
        const cropper = imageElement?.cropper;
        setCropedImage(cropper.getCroppedCanvas().toDataURL())
    };
    const cropImageNow = async () => {
        let fileImage = await util.dataUrlToFile(cropedImage, "coverImage.png")
        onComplete(fileImage)
    }
    console.log(zoom);
    return (
        <>
            <div className="modal" style={{ display: "block" }}>
                <div className="vertical-alignment-helper">
                    <div className="vertical-align-center">
                        <div className="edit_profile profileImg_croper profileImg_croper_cover modal-dialog modal-lg">
                            <div className="modal-content modal-content-profile-custom">
                                {/* Modal Header */}
                                <div className="modal-header">
                                    <div className="followesNav">
                                        <h4 className="mb-0">Edit Profile Picture</h4>
                                    </div>
                                    <div className="createPostRight d-flex align-items-center">
                                        <button type="button" className="btn-close" onClick={onClose} />
                                    </div>
                                </div>
                                {/* Modal body */}
                                <div className="modal-body px-0">
                                    <div className="tabSendContent">
                                        <div style={{ display: 'flex' }}>
                                            <div id="image-cropper" className="profileImageCropper profileImageCropperCustom">
                                                {/* <div className="file_uploder"> */}
                                                {/* <i className="fa fa-cloud-upload" aria-hidden="true" /> */}
                                                <Cropper
                                                    src={toBeCroped}
                                                    style={{ width: "100%", minHeight: "480px" }}
                                                    // Cropper.js options
                                                    initialAspectRatio={1}
                                                    guides={false}
                                                    crop={onCrop}
                                                    ref={cropperRef}
                                                    zoomTo={(parseInt(zoom) + 10) / 10}
                                                    viewMode={2}
                                                    cropBoxResizable={false}
                                                    dragMode={false}
                                                />
                                                {/* </div> */}
                                            </div>
                                        </div>
                                        <div className=" cropper_rage_custom">
                                            <div className="cropper_rage d-flex justify-content-between align-items-center">
                                                <div className="progress_range">
                                                    <img onClick={() => setZoom(zoom > 1 ? parseInt(zoom) - 5 : 1)} src="/images/profile/minus-circle.svg" />
                                                    {/* <input type="range" step=".05" min="0.1" max="5.45" value="1" id="zoom" class="progress"> */}
                                                    <div className="chrome">
                                                        <input min={1} max={100} type="range" value={zoom} id="zoom" onChange={(e) => setZoom(e.target.value)} style={{ background: `linear-gradient(to right, #00808b 0%, #00808b ${zoom}%, #d1d1d1 ${zoom}%, #d1d1d1 100%)` }} />
                                                    </div>
                                                    <img onClick={() => setZoom(zoom < 100 ? parseInt(zoom) + 5 : 100)} src="/images/profile/plus-circle.svg" />
                                                    <span className="mx-1">30%</span>
                                                    <a onClick={() => setZoom(1)} href="javascript:void(0)" className="ms-4"><img src="/images/profile/history-reset.svg" /></a>
                                                    {/*  <label>Rotate<br><input type="range" step=".05" min="0.1" max="5.45" value="1" id="rotate"></label> */}
                                                </div>
                                                <div className=" profileform_btn text-end">
                                                    <a href="javascript:void(0);" className="btn btnColor" id="image-getter" onClick={() => cropImageNow()}>Save</a>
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



            <div className="modal-backdrop show"></div>
        </>
    )
}