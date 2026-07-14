import React, { useState, useEffect, useContext } from "react";
import GlobalContext from "../../context/GlobalContext";
import { useFormik } from "formik"
import * as Yup from "yup";
import PostService from "../../services/postService";
import OwlCarousel from "react-owl-carousel";
import VideoImageThumbnail from 'react-video-thumbnail-image';
import ProfileImage from "../../shared/ProfileImage";

const ValidateSchema = Yup.object().shape({
    message: Yup.string().required("Required"),
    shareType: Yup.string().required("Required"),
});
export default function CreatePost({ onClose, onSuccess, onFail }) {
    const postServ = new PostService()
    const globalCtx = useContext(GlobalContext);
    const [user, setUser] = globalCtx.user;
    const [initialValue, setInitialValue] = useState({
        message: "",
        mediaFiles: "",
        shareType: "Friends",
    })


    const onSubmit = async (values) => {
        try {
            const formData = new FormData();
            formData.append("message", values.message);
            formData.append("shareType", values.shareType);
            formData.append("createdBy", user._id);
            if (Array.isArray(values.mediaFiles)) {
                values.mediaFiles.forEach(element => {
                    formData.append("mediaFiles", element);
                });
            }
            const resp = await postServ.sendPost(formData)
            if (resp.data) {
                onSuccess()
            } else {
                onFail()
            }
        } catch (error) {
            onFail()
            console.log(error);
        }
    }
    const handleRemoveFile = (idx) => {
        let arr = formik.values.mediaFiles.filter((item, index) => index != idx)
        formik.setFieldValue("mediaFiles", arr)
    }

    const formik = useFormik({
        initialValues: initialValue,
        validateOnBlur: true,
        onSubmit,
        validationSchema: ValidateSchema,
        enableReinitialize: true,
    });
    return (
        <>
            <div className="modal" style={{ display: "block" }}>
                <div className="vertical-alignment-helper">
                    <div className="vertical-align-center">
                        <div className="createPostModel modal-dialog modal-lg">
                            <div className="modal-content">
                                <form onSubmit={formik.handleSubmit}>
                                    <div className="modal-header">
                                        <div className="followesNav">
                                            <h4>Create a post</h4>
                                        </div>
                                        <div className="createPostRight d-flex align-items-center">
                                            <div className="createPostDropDown d-flex align-items-center">
                                                <div className="createPostlabel">
                                                    <h6>Visible for</h6>
                                                </div>
                                                <div className="selectWhoSeePost">
                                                    <div className="dropdown">
                                                        <button type="button" className="btn btn-primary" data-bs-toggle="dropdown">
                                                            <span>{formik.values.shareType}</span> <img src="/images/icons/down-arrow-white.svg" alt="downarrow" className="img-fluid" />
                                                        </button>
                                                        <ul className="dropdown-menu">
                                                            <li>
                                                                <div className="form-group">
                                                                    <label className="radioLabel">
                                                                        <input type="radio" id="shareType" name="shareType" value="Friends" onChange={formik.handleChange} className="d-none" />
                                                                        <span className="selectedRadio" />
                                                                        Friends
                                                                    </label>
                                                                </div>
                                                            </li>
                                                            <li>
                                                                <div className="form-group">
                                                                    <label className="radioLabel">
                                                                        <input type="radio" id="shareType" name="shareType" value="Public" onChange={formik.handleChange} className="d-none" />
                                                                        <span className="selectedRadio" />
                                                                        Public
                                                                    </label>
                                                                </div>
                                                            </li>
                                                            {/* <li>
                                                                <div className="form-group">
                                                                    <label className="radioLabel">
                                                                        <input type="radio" id="shareType" name="shareType" value="Only me" onChange={formik.handleChange} className="d-none" />
                                                                        <span className="selectedRadio" />
                                                                        Only me
                                                                    </label>
                                                                </div>
                                                            </li> */}
                                                        </ul>
                                                    </div>
                                                </div>
                                            </div>
                                            <button type="button" className="btn-close" onClick={onClose} />
                                        </div>
                                    </div>
                                    {/* Modal body */}
                                    {
                                        formik.values.mediaFiles == "" ? (

                                            <div className="modal-body">
                                                <div className="tabSendContent">
                                                    <div className="followersList">
                                                        <div className="createPostMind d-flex">
                                                            <div className="createPostProf">
                                                                <ProfileImage url={user?.profile_img} style={{ borderRadius: "80px" }} />
                                                            </div>
                                                            <div className="createPostTextarea">
                                                                {/* <textarea className="form-control" rows={6} id name placeholder="What's on your mind?" defaultValue={""} /> */}
                                                                <textarea
                                                                    className="form-control"
                                                                    rows="6"
                                                                    id="message"
                                                                    name="message"
                                                                    placeholder="What's on your mind?"
                                                                    onChange={formik.handleChange}
                                                                    onBlur={formik.handleBlur}
                                                                    value={formik.values.message}
                                                                />
                                                                {formik.touched.message &&
                                                                    formik.errors.message ? (
                                                                    <div className="formik-errors bg-error">
                                                                        {formik.errors.message}
                                                                    </div>
                                                                ) : null}
                                                                <div className="postFile mt-3">
                                                                    <div className="addPhoto">
                                                                        <input
                                                                            style={{ display: "none" }}
                                                                            type="file"
                                                                            name="mediaFiles"
                                                                            id="mediaFiles"
                                                                            accept="image/*,video/mp4,video/x-m4v,video/*"
                                                                            multiple={true}
                                                                            onChange={(event) => formik.setFieldValue(
                                                                                "mediaFiles",
                                                                                [...formik.values.mediaFiles, ...event.currentTarget.files]
                                                                            )}
                                                                        />
                                                                        <label htmlFor="mediaFiles" className="btn">
                                                                            <img src="/images/icons/image.svg" alt="img-icon" className="img-fluid" />
                                                                            <span>Add Photo/Video</span>
                                                                        </label>
                                                                    </div>
                                                                    {/* <div className="addVideo">
                                                                <input
                                                                    style={{ display: "none" }}
                                                                    type="file"
                                                                    name="mediaFiles"
                                                                    id="mediaFilesVideo"
                                                                    accept="video/mp4,video/x-m4v,video/*"
                                                                    multiple={true}
                                                                    onChange={(event) => formik.setFieldValue(
                                                                        "mediaFiles",
                                                                        [...formik.values.mediaFiles, ...event.currentTarget.files]
                                                                    )}
                                                                />
                                                                <label htmlFor="mediaFilesVideo" className="btn">
                                                                    <img src="/images/icons/video.svg" alt="img-icon" className="img-fluid" />
                                                                    <span>Add Video</span>
                                                                </label>
                                                            </div> */}
                                                                    <div className="postBtn ms-auto">
                                                                        <button href="javascript:void(0)" className="btn btnColor" type="submit"> Post</button>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        ) : formik.values.mediaFiles.length == 1 ? (
                                            <div className="modal-body">
                                                <div className="tabSendContent">
                                                    <div className="followersList">
                                                        <div className="createPostMind d-flex">
                                                            <div className="createPostProf">
                                                                <img src="/images/img/profile-image.png" alt="profileimg" className="img-fluid" />
                                                            </div>
                                                            <div className="createPostTxt">
                                                                {/* <p>{formik.values.message}</p> */}
                                                                <textarea
                                                                    className="form-control border-0"
                                                                    rows="1"
                                                                    id="message"
                                                                    name="message"
                                                                    placeholder="What's on your mind?"
                                                                    onChange={formik.handleChange}
                                                                    onBlur={formik.handleBlur}
                                                                    value={formik.values.message}
                                                                />
                                                                {formik.touched.message &&
                                                                    formik.errors.message ? (
                                                                    <div className="formik-errors bg-error">
                                                                        {formik.errors.message}
                                                                    </div>
                                                                ) : null}
                                                            </div>
                                                        </div>
                                                        <div className="gallery position-relative">
                                                            <div className="gallerySlider">
                                                                <div className="item">
                                                                    <div className="galleryImg">
                                                                        {/* <a href="javascript:void(0);" onClick={() => handleRemoveFile(0)} className="galleryCloseIcon position-absolute"><img src="/images/icons/close.svg" alt="close" className="img-fluid" /></a> */}
                                                                        <button type="button" className="btn-close galleryCloseIcon position-absolute" onClick={() => handleRemoveFile(0)} />
                                                                        {formik.values.mediaFiles[0].type.includes("image") ?
                                                                            <img src={URL.createObjectURL(formik.values.mediaFiles[0])} alt="gallery" className="img-fluid" />
                                                                            :
                                                                            <>
                                                                                <VideoImageThumbnail
                                                                                    videoUrl={URL.createObjectURL(formik.values.mediaFiles[0])}
                                                                                    // thumbnailHandler={(thumbnail) => console.log(thumbnail)}
                                                                                    // width={120}
                                                                                    // height={80}
                                                                                    alt="video"
                                                                                />
                                                                                <div className="overLay">
                                                                                    <span><i className="fa-sharp fa-solid fa-play"></i></span>
                                                                                </div>
                                                                            </>
                                                                        }
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </div>
                                                        <div className="postFile galleryPostFile mt-3">
                                                            <div className="addPhoto">
                                                                <input
                                                                    style={{ display: "none" }}
                                                                    type="file"
                                                                    name="mediaFiles"
                                                                    id="mediaFiles"
                                                                    accept="image/*,video/mp4,video/x-m4v,video/*"
                                                                    multiple={true}
                                                                    onChange={(event) => formik.setFieldValue(
                                                                        "mediaFiles",
                                                                        [...formik.values.mediaFiles, ...event.currentTarget.files]
                                                                    )}
                                                                />
                                                                <label htmlFor="mediaFiles" className="btn">
                                                                    <img src="/images/icons/image.svg" alt="img-icon" className="img-fluid" />
                                                                    <span>Add Photo/Video</span>
                                                                </label>
                                                            </div>
                                                            {/* <div className="addVideo">
                                                                <input
                                                                    style={{ display: "none" }}
                                                                    type="file"
                                                                    name="mediaFiles"
                                                                    id="mediaFilesVideo"
                                                                    accept="video/mp4,video/x-m4v,video/*"
                                                                    multiple={true}
                                                                    onChange={(event) => formik.setFieldValue(
                                                                        "mediaFiles",
                                                                        [...formik.values.mediaFiles, ...event.currentTarget.files]
                                                                    )}
                                                                />
                                                                <label htmlFor="mediaFilesVideo" className="btn">
                                                                    <img src="/images/icons/video.svg" alt="img-icon" className="img-fluid" />
                                                                    <span>Add Video</span>
                                                                </label>
                                                            </div> */}
                                                            <div className="postBtn ms-auto">
                                                                <button href="javascript:void(0)" className="btn btnColor" type="submit"> Post</button>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>

                                        ) : (
                                            <div className="modal-body">
                                                <div className="tabSendContent">
                                                    <div className="followersList">
                                                        <div className="createPostMind d-flex">
                                                            <div className="createPostTxt">
                                                                {/* <p>{formik.values.message}</p> */}
                                                                <textarea
                                                                    className="form-control border-0"
                                                                    rows="1"
                                                                    id="message"
                                                                    name="message"
                                                                    placeholder="What's on your mind?"
                                                                    onChange={formik.handleChange}
                                                                    onBlur={formik.handleBlur}
                                                                    value={formik.values.message}
                                                                />
                                                                {formik.touched.message &&
                                                                    formik.errors.message ? (
                                                                    <div className="formik-errors bg-error">
                                                                        {formik.errors.message}
                                                                    </div>
                                                                ) : null}
                                                            </div>
                                                        </div>
                                                        <div className="gallery position-relative">
                                                            <div className="gallerySlider">
                                                                {/* <div className="owl-carousel owl-theme gallerySlider"> */}
                                                                <OwlCarousel
                                                                    className="owl-carousel owl-theme gallerySlider"
                                                                    loop={false}
                                                                    margin={10}
                                                                    dots={false}
                                                                    nav={true}
                                                                    responsive={{
                                                                        0: {
                                                                            items: 1,
                                                                        },
                                                                        600: {
                                                                            items: 1,
                                                                        },
                                                                        1000: {
                                                                            items: 1,

                                                                        }
                                                                    }}
                                                                >{formik.values.mediaFiles.map((item, idx) => {
                                                                    return (<div className="item">
                                                                        <div className="galleryImg">
                                                                            {/* <a href="javascript:void(0);" onClick={() => handleRemoveFile(idx)} className="galleryCloseIcon position-absolute"><img src="/images/icons/close.svg" alt="close" className="img-fluid" /></a> */}
                                                                            <button type="button" className="btn-close galleryCloseIcon position-absolute" onClick={() => handleRemoveFile(idx)} />
                                                                            {/* <img src={URL.createObjectURL(item)} alt="gallery" className="img-fluid" /> */}
                                                                            {item.type.includes("image") ?
                                                                                <img src={URL.createObjectURL(item)} alt="gallery" className="img-fluid" />
                                                                                :
                                                                                <>
                                                                                    <VideoImageThumbnail
                                                                                        videoUrl={URL.createObjectURL(item)}
                                                                                        // thumbnailHandler={(thumbnail) => console.log(thumbnail)}
                                                                                        // width={120}
                                                                                        // height={80}
                                                                                        alt="video"
                                                                                    />
                                                                                    <div className="overLay">
                                                                                        <span className="fa-sharp fa-solid fa-play"></span>
                                                                                    </div>
                                                                                </>
                                                                            }
                                                                        </div>
                                                                    </div>)
                                                                })}
                                                                </OwlCarousel>
                                                            </div>
                                                        </div>
                                                        <div className="gridGallery">
                                                            <div className="gridGalleryImg">
                                                                {/* <img src={URL.createObjectURL(formik.values.mediaFiles[1])} alt="gallery" className="img-fluid" /> */}
                                                                {formik.values.mediaFiles[1].type.includes("image") ?
                                                                    <img src={URL.createObjectURL(formik.values.mediaFiles[1])} alt="gallery" className="img-fluid" />
                                                                    : <>
                                                                        <VideoImageThumbnail
                                                                            videoUrl={URL.createObjectURL(formik.values.mediaFiles[1])}
                                                                            // thumbnailHandler={(thumbnail) => console.log(thumbnail)}
                                                                            // width={120}
                                                                            // height={80}
                                                                            alt="video"
                                                                        />
                                                                        <div className="overLay">
                                                                            <span className="fa-sharp fa-solid fa-play"></span>
                                                                        </div>
                                                                    </>
                                                                }
                                                            </div>
                                                            {formik.values.mediaFiles.length > 2 &&
                                                                <div className="gridGalleryImg">
                                                                    {/* <img src={URL.createObjectURL(formik.values.mediaFiles[2])} alt="gallery" className="img-fluid" /> */}
                                                                    {formik.values.mediaFiles[2].type.includes("image") ?
                                                                        <img src={URL.createObjectURL(formik.values.mediaFiles[2])} alt="gallery" className="img-fluid" />
                                                                        : <>
                                                                            <VideoImageThumbnail
                                                                                videoUrl={URL.createObjectURL(formik.values.mediaFiles[2])}
                                                                                // thumbnailHandler={(thumbnail) => console.log(thumbnail)}
                                                                                // width={120}
                                                                                // height={80}
                                                                                alt="video"
                                                                            />
                                                                            <div className="overLay">
                                                                                <span className="fa-sharp fa-solid fa-play"></span>
                                                                            </div>
                                                                        </>
                                                                    }
                                                                </div>}
                                                            {formik.values.mediaFiles.length > 3 &&
                                                                <div className="gridGalleryImg overlayMoreImg">
                                                                    <a href="javascript:void(0)">
                                                                        {/* <img src={URL.createObjectURL(formik.values.mediaFiles[3])} alt="gallery" className="img-fluid" /> */}
                                                                        {formik.values.mediaFiles[3].type.includes("image") ?
                                                                            <img src={URL.createObjectURL(formik.values.mediaFiles[3])} alt="gallery" className="img-fluid" />
                                                                            :
                                                                            <VideoImageThumbnail
                                                                                videoUrl={URL.createObjectURL(formik.values.mediaFiles[3])}
                                                                                // thumbnailHandler={(thumbnail) => console.log(thumbnail)}
                                                                                // width={120}
                                                                                // height={80}
                                                                                alt="video"
                                                                            />
                                                                        }
                                                                        {formik.values.mediaFiles.length - 4 > 0 &&
                                                                            <div className="overLay">
                                                                                <span>+{formik.values.mediaFiles.length - 4}</span>
                                                                            </div>}
                                                                    </a>
                                                                </div>}
                                                        </div>
                                                        <div className="postFile galleryPostFile mt-3">
                                                            <div className="addPhoto">
                                                                <input
                                                                    style={{ display: "none" }}
                                                                    type="file"
                                                                    name="mediaFiles"
                                                                    id="mediaFiles"
                                                                    accept="image/*,video/mp4,video/x-m4v,video/*"
                                                                    multiple={true}
                                                                    onChange={(event) => formik.setFieldValue(
                                                                        "mediaFiles",
                                                                        [...formik.values.mediaFiles, ...event.currentTarget.files]
                                                                    )}
                                                                />
                                                                <label htmlFor="mediaFiles" className="btn">
                                                                    <img src="/images/icons/image.svg" alt="img-icon" className="img-fluid" />
                                                                    <span>Add Photo/Video</span>
                                                                </label>
                                                            </div>
                                                            {/* <div className="addVideo">
                                                                <input
                                                                    style={{ display: "none" }}
                                                                    type="file"
                                                                    name="mediaFiles"
                                                                    id="mediaFilesVideo"
                                                                    accept="video/mp4,video/x-m4v,video/*"
                                                                    multiple={true}
                                                                    onChange={(event) => formik.setFieldValue(
                                                                        "mediaFiles",
                                                                        [...formik.values.mediaFiles, ...event.currentTarget.files]
                                                                    )}
                                                                />
                                                                <label htmlFor="mediaFilesVideo" className="btn">
                                                                    <img src="/images/icons/video.svg" alt="img-icon" className="img-fluid" />
                                                                    <span>Add Video</span>
                                                                </label>
                                                            </div> */}
                                                            <div className="postBtn ms-auto">
                                                                <button href="javascript:void(0)" className="btn btnColor" type="submit"> Post</button>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>

                                        )
                                    }
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="modal-backdrop show"></div>
        </>
    )
}