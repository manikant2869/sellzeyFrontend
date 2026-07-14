import React, { useState, useEffect, useContext } from "react"
// import VideoImageThumbnail from 'react-video-thumbnail-image';
import ReactPlayer from "react-player";
import OwlCarousel from "react-owl-carousel";
const isImage = ['gif', 'jpg', 'jpeg', 'png', "svg"];
export default function ImageCarousel({ onClose, mediaFiles, imageIdx }) {
    const [mediaFile, setMediaFile] = useState(mediaFiles)
    return (
        <>
            <div className="modal" style={{ display: "block" }}>
                <div className="vertical-alignment-helper">
                    <div className="vertical-align-center">
                        <div className="createPostModel modal-dialog imageCarouselModel modal-xl">
                            <div className="modal-content p-3">
                                <div className="closeBtnPositionCustom">
                                    <button type="button" className="btn-close" onClick={onClose} />
                                </div>
                                <div className=" d-flex align-items-center h-100">
                                    <OwlCarousel
                                        className="owl-carousel owl-theme gallerySlider gallerySliderCustom"
                                        loop={false}
                                        margin={10}
                                        dots={true}
                                        nav={true}
                                        startPosition={imageIdx}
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
                                    >
                                        {mediaFile.map((item, idx) => {
                                            return (
                                                <div className="item" key={idx}>
                                                    <div className="galleryImg galleryImgCustom">
                                                        {isImage.includes(item.split(".").pop()) ?
                                                            <img src={item} alt="gallery" className="img-fluid" />
                                                            :
                                                            <>
                                                                <div className="position-relative postCustomLongImgpx">
                                                                    {/* {playVideo ? */}
                                                                    <ReactPlayer
                                                                        width="100%"
                                                                        height="100%"
                                                                        controls={true}
                                                                        url={item}
                                                                        onReady={() => console.log("ready")}
                                                                    />
                                                                    {/* :
                                                                        <>
                                                                            <VideoImageThumbnail
                                                                                videoUrl={item}
                                                                                // thumbnailHandler={(thumbnail) => console.log(thumbnail)}
                                                                                // width={120}
                                                                                // height={80}
                                                                                alt="video"
                                                                            />
                                                                            <div className="overLay">
                                                                                <span className="overLayCustom"><i className="fa-solid fa-film"></i></span>
                                                                            </div>
                                                                        </>} */}
                                                                </div>
                                                            </>
                                                        }
                                                    </div>
                                                </div>)
                                        })}
                                    </OwlCarousel>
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