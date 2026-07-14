import React, { useState, useEffect, useContext } from "react"
import GlobalContext from "../../context/GlobalContext";
import PostService from "../../services/postService"
import DiscoverService from "../../services/discoverService";
import VideoImageThumbnail from 'react-video-thumbnail-image';
import moment from "moment"
import ProfileImage from "../../shared/ProfileImage"
import Comment from "../../shared/Comment"
import SharePostSelect from "../post/SharePostSelect";
import ImageCarousel from "../imageCarousel/ImageCarousel";
import UserFollowerService from "../../services/userFollowerService";
import UserLikedPost from "../post/UserLikedPost";
import UserSharedPost from "../post/UserSharedPost";
import { Link } from "react-router-dom";
const isImage = ['gif', 'jpg', 'jpeg', 'png', "svg"];
export default function DiscoverPost({ onClose, postId, slideLeft, slideRight, changePostIdx }) {
    const postServ = new PostService()
    const discoverServ = new DiscoverService()
    const followerServ = new UserFollowerService()
    const globalCtx = useContext(GlobalContext)
    const [user, setUser] = globalCtx.user
    const [showCommentPostList, setShowCommentPostList] = globalCtx.showCommentPostList
    const [showSharePost, setShowSharePost] = useState(false)
    const [dataForSharePost, setDataForSharePost] = useState(null)
    const [post, setPost] = useState(null);
    const [showMoreList, setShowMoreList] = useState([])
    const [mediaFiles, setMediaFiles] = useState([])
    const [isFollowing, setIsFollowing] = useState(false)
    const [showUserLikedPost, setShowUserLikedPost] = useState(false)
    const [showUserSharedPost, setShowUserSharedPost] = useState(false)
    let twitterurl = "http://twitter.com/share?text=vestorgrow home page&url=" +
        encodeURI(window.location.origin);

    let facebookurl = "https://www.facebook.com/sharer/sharer.php?u=" +
        encodeURI(window.location.origin) +
        "&t=vestorgrow home page";
    let mailto = `mailto:${user?.email}?subject=Vestorgrow!!!&body=${encodeURI(window.location.origin)}`
    let link = encodeURI(window.location.origin)
    useEffect(() => {
        getPost()
    }, [postId])
    const getFollowStatus = async (id) => {
        try {
            let resp = await followerServ.isFollowing({ followingId: id })
            console.log(resp);
            // if (resp.data) {
            setIsFollowing(resp.data)
            // }
        } catch (err) {
            console.log(err);
        }
    }
    const getPost = async () => {
        try {
            let resp = await discoverServ.getPost(postId)
            if (resp.data) {
                console.log(resp.data);
                setPost(resp.data)
                getFollowStatus(resp.data.createdBy._id)
            }
        } catch (err) {
            console.log(err);
        }
    }
    const dislikePost = async (postId) => {
        try {
            let resp = await postServ.dislikePost(postId)
            if (resp.message) {
                getPost()
            }
        } catch (err) {
            console.log(err);
        }
    }
    const handleSharePost = async (postIdx, shareType) => {
        if (!post.originalPostId) {
            post.originalPostId = post._id
            post.parentPostId = post._id
        } else {
            post.parentPostId = post._id
        }
        post.shareType = shareType
        if (shareType == "Selected") {
            setDataForSharePost(post)
            setShowSharePost(true)
        } else {
            try {
                let resp = await postServ.sharePost(post)
                if (resp.data) {
                    getPost()
                }
            } catch (err) {
                console.log(err);
            }
        }
    }
    const likePost = async (postId) => {
        try {
            let resp = await postServ.likePost({ postId: postId })
            if (resp.data) {
                getPost()
            }
        } catch (err) {
            console.log(err);
        }
    }
    const handleShowComment = (id) => {
        if (showCommentPostList.includes(id)) {
            setShowCommentPostList(showCommentPostList.filter(i => i !== id))
        } else {
            setShowCommentPostList([...showCommentPostList, id])
        }
    }
    const handleFollowRequest = async (userId) => {
        try {
            let resp = await followerServ.sendFollowReq({ followingId: userId })
            if (resp.data) {
                getFollowStatus(userId)
            }
        } catch (err) {
            console.log(err);
        }
    }
    return (
        <>
            <div className="modal" style={{ display: "block" }}>
                <div className="vertical-alignment-helper">
                    <div className="vertical-align-center">
                        <div className={"discoverPosts modal-dialog modal-xl " + (post?.mediaFiles && post?.mediaFiles.length > 0 ? "discoverPostsCustom" : "discoverPostsCustomText")}>
                            <div className="modal-content discovery-content">
                                {/* Modal Header */}
                                <div className="modal-header modalHeader border-bottom-0 p-0">
                                    {slideRight && <div onClick={() => changePostIdx(1)} className='dis-carousel-post-right carousel-right-btn-custom'><i className='fa-solid fa-angle-right'></i></div>}
                                    {slideLeft && <div onClick={() => changePostIdx(-1)} className='dis-carousel-post-left carousel-right-btn-custom'><i className='fa-solid fa-angle-left'></i></div>}
                                    {/* <button type="button" className="btn-close" data-bs-dismiss="modal" onClick={onClose} /> */}
                                </div>
                                {/* Modal body */}
                                <div className="modal-body p-0">
                                    <div className="discoverPostModelBody discoverPostModelBodyCustom">
                                        {/* <h4 className="model-title">{post?.message?.slice(0, 25)}</h4> */}
                                        {post?.mediaFiles && post?.mediaFiles.length > 0 &&
                                            <div className="discoverPostBanner d-flex align-items-center" onClick={() => setMediaFiles([...post?.mediaFiles])}>
                                                {/* <img src="/images/img/post-picture.png" alt="discover-post" className="img-fluid" /> */}
                                                {post?.mediaFiles.length == 1 &&
                                                    <div className="postImg align-items-center m-0 h-100 w-100">
                                                        {isImage.includes(post?.mediaFiles[0].split(".").pop()) ?
                                                            <div className="position-relative postCustomLongImg">
                                                                <img src={post?.mediaFiles[0]} alt="post-img" className="img-fluid postCustomLongImg" />
                                                                <div className="overLay overLayCustomBody">
                                                                    <span className="overLayCustom"><i className="fa-solid fa-up-right-and-down-left-from-center"></i></span>
                                                                </div>
                                                            </div>
                                                            :
                                                            <div className="position-relative postCustomLongImg  w-100">
                                                                <VideoImageThumbnail
                                                                    videoUrl={post?.mediaFiles[0]}
                                                                    alt="video"
                                                                />
                                                                <div className="overLay">
                                                                    <span className="overLayCustom"><i className="fa-solid fa-film"></i></span>
                                                                </div>
                                                            </div>
                                                        }
                                                    </div>}
                                                {post?.mediaFiles.length > 1 &&
                                                    <div className="multiplePost m-0 w-100">
                                                        <div className="multiplePostLeft h-100 w-100">
                                                            {/* {isImage.includes(post?.mediaFiles[0].split(".").pop()) ?
                                                            <img src={post?.mediaFiles[0]} alt="post-img" className="img-fluid" />
                                                            :
                                                            <div className="position-relative">
                                                                <VideoImageThumbnail
                                                                    className="customVideoImage276"
                                                                    videoUrl={post?.mediaFiles[0]}
                                                                    alt="video"
                                                                />
                                                                <div className="overLay">
                                                                    <span className="overLayCustom"><i className="fa-solid fa-film"></i></span>
                                                                </div>
                                                            </div>
                                                        } */}
                                                            <div className="gallerySlider">
                                                                {/* <div className="owl-carousel owl-theme gallerySlider"> */}

                                                                <div className="galleryImg h-100">
                                                                    {isImage.includes(post?.mediaFiles[0].split(".").pop()) ?
                                                                        <div className="position-relative ">
                                                                            <img src={post?.mediaFiles[0]} alt="gallery" className="img-fluid" />
                                                                            <div className="overLay overLayCustomBody">
                                                                                <span className="overLayCustom"><i className="fa-solid fa-up-right-and-down-left-from-center"></i></span>
                                                                            </div>
                                                                        </div>
                                                                        :
                                                                        <>
                                                                            <div className="position-relative postCustomLongImgpx">
                                                                                <VideoImageThumbnail
                                                                                    videoUrl={post?.mediaFiles[0]}
                                                                                    // thumbnailHandler={(thumbnail) => console.log(thumbnail)}
                                                                                    // width={120}
                                                                                    // height={80}
                                                                                    alt="video"
                                                                                />
                                                                                <div className="overLay">
                                                                                    <span className="overLayCustom"><i className="fa-solid fa-film"></i></span>
                                                                                </div>
                                                                            </div>
                                                                        </>
                                                                    }
                                                                </div>

                                                            </div>
                                                        </div>
                                                        <div className="multiplePostRight d-flex w-100">
                                                            {post?.mediaFiles.length > 2 ?
                                                                <>
                                                                    <div className="multiplePostimg multiplePostimgCustom">
                                                                        {/* <img src={item.mediaFiles[1]} alt="profile-img" className="img-fluid" /> */}
                                                                        {isImage.includes(post?.mediaFiles[1].split(".").pop()) ?
                                                                            <div className="position-relative multiplePostimgCustom">
                                                                                <img src={post?.mediaFiles[1]} alt="post-img" className="img-fluid" />
                                                                                <div className="overLay overLayCustomBody">
                                                                                    <span className="overLayCustom"><i className="fa-solid fa-up-right-and-down-left-from-center"></i></span>
                                                                                </div>
                                                                            </div>
                                                                            :
                                                                            <div className="position-relative">
                                                                                <VideoImageThumbnail
                                                                                    className="customVideoImage133"
                                                                                    videoUrl={post?.mediaFiles[1]}
                                                                                    alt="video"
                                                                                />
                                                                                <div className="overLay">
                                                                                    <span className="overLayCustom"><i className="fa-solid fa-film"></i></span>
                                                                                </div>
                                                                            </div>
                                                                        }
                                                                    </div>
                                                                    <div className="multiplePostimg multiplePostimgCustom">
                                                                        <a href="javascript:void(0)">
                                                                            {/* <img src={item.mediaFiles[2]} alt="profile-img" className="img-fluid" /> */}
                                                                            {isImage.includes(post?.mediaFiles[2].split(".").pop()) ?

                                                                                <img src={post?.mediaFiles[2]} alt="post-img" className="img-fluid customVideoImage133" />

                                                                                :
                                                                                <div className="position-relative">
                                                                                    <VideoImageThumbnail
                                                                                        className="customVideoImage133"
                                                                                        videoUrl={post?.mediaFiles[2]}
                                                                                        alt="video"
                                                                                    />
                                                                                    <div className="overLay">
                                                                                        <span className="overLayCustom"><i className="fa-solid fa-film"></i></span>
                                                                                    </div>
                                                                                </div>
                                                                            }
                                                                            {post?.mediaFiles.length > 3 &&
                                                                                <div className="overLay rounded-0">
                                                                                    <span>+{post?.mediaFiles.length - 3}</span>
                                                                                </div>}
                                                                        </a>
                                                                    </div>
                                                                </>
                                                                : <>
                                                                    {/* <img src={item.mediaFiles[1]} alt="profile-img" className="img-fluid" /> */}
                                                                    {isImage.includes(post?.mediaFiles[1].split(".").pop()) ?
                                                                        <div className="position-relative ">
                                                                            <img src={post?.mediaFiles[1]} alt="post-img" className="img-fluid customVideoImage276" />
                                                                            <div className="overLay overLayCustomBody">
                                                                                <span className="overLayCustom"><i className="fa-solid fa-up-right-and-down-left-from-center"></i></span>
                                                                            </div>
                                                                        </div>
                                                                        :
                                                                        <div className="position-relative">
                                                                            <VideoImageThumbnail
                                                                                className="customVideoImage276"
                                                                                videoUrl={post?.mediaFiles[1]}
                                                                                alt="video"
                                                                            />
                                                                            <div className="overLay">
                                                                                <span className="overLayCustom"><i className="fa-solid fa-film"></i></span>
                                                                            </div>
                                                                        </div>
                                                                    }
                                                                </>
                                                            }
                                                        </div>
                                                    </div>}

                                            </div>}
                                        <div className="discoverFeed mt-4">
                                            <div className="feedBoxInner discoverModelProfInner discoverModelProfInnerCustom">
                                                <div className="feedBoxHead d-flex">
                                                    <div className="discoverModelProf">
                                                        <div className="feedBoxprofImg">
                                                            {/* <img src="/images/img/profile-image.png" alt="profile-img" className="img-fluid" /> */}
                                                            <Link to={"/userprofile/" + post?.createdBy?._id}>
                                                                <ProfileImage url={post?.createdBy?.profile_img} />
                                                            </Link>
                                                        </div>
                                                    </div>
                                                    <div className="feedBoxHeadLeft">
                                                        <div className="feedBoxHeadName">
                                                            <Link to={"/userprofile/" + post?.createdBy?._id}>
                                                                <h4>{post?.createdBy?.first_name ? `${post?.createdBy?.first_name} ${post?.createdBy?.last_name}` : post?.createdBy?.user_name} {post?.createdBy?.role.includes("userPaid") ? <img src="/images/icons/green-tick.svg" /> : <img src="/images/icons/dot.svg" />}  {!isFollowing ? <span className="followDesign" onClick={() => handleFollowRequest(post?.createdBy?._id)}>Follow</span> : <span className="followDesign">Following</span>}</h4>
                                                            </Link>
                                                            <p><span>{moment(post?.createdAt).fromNow()}</span><i className="fa fa-circle" aria-hidden="true" /><span>{post?.shareType}</span></p>
                                                        </div>
                                                    </div>
                                                    <div className="feedBoxHeadRight ms-auto">
                                                        <button type="button" className="btn-close" data-bs-dismiss="modal" onClick={onClose} />
                                                        {/* <div className="feedBoxHeadDropDown">
                                                            <a className="nav-link" data-bs-toggle="dropdown" href="javascript:void(0);">
                                                                <img src="/images/icons/dots.svg" alt="dots" className="img-fluid" />
                                                            </a>
                                                            <ul className="dropdown-menu">
                                                                <li>
                                                                    <a className="dropdown-item" href="#"><img src="/images/icons/hide-icon.svg" alt="hide-icon" className="img-fluid me-1" /> Hide Post</a>
                                                                </li>
                                                                <li>
                                                                    <a className="dropdown-item" href="#"><img src="/images/icons/report-post.svg" alt="report-post" className="img-fluid me-1" /> Report Post</a>
                                                                </li>
                                                                <li>
                                                                    <a className="dropdown-item" href="#"><img src="/images/icons/add-user.svg" alt="add-user" className="img-fluid me-1" /> Unfollow</a>
                                                                </li>
                                                            </ul>
                                                        </div> */}
                                                    </div>
                                                </div>
                                                <div className="postTxt">
                                                    {/* <p className="mb-0">{post?.message}</p> */}
                                                    {post?.message.length > 250 ?
                                                        !showMoreList.includes(post?._id) ?
                                                            <p className="mb-0">{post?.message.slice(0, 250)}... <a href="javascript:void(0);" onClick={() => setShowMoreList([...showMoreList, post?._id])}>Show More</a></p> :
                                                            <p className="mb-0">{post?.message}... <a href="javascript:void(0);" onClick={() => setShowMoreList(showMoreList.filter(i => i !== post?._id))}>Show Less</a></p> :
                                                        <p className="mb-0">{post?.message}</p>
                                                    }
                                                </div>
                                                <div className="likeShareIconCounter">
                                                    <ul className="nav">
                                                        <li className="nav-item">
                                                            <a className="nav-link" href="#" onClick={() => setShowUserLikedPost(post?._id)}><img src="/images/icons/liked.svg" alt="like" className="img-fluid" /> <span>{post?.likeCount}</span></a>
                                                        </li>
                                                        <li className="nav-item commentShareCustom">
                                                            <div>
                                                                <a className="nav-link" href="#"><span>{post?.commentCount}</span> comments</a>
                                                                <a className="nav-link" href="#" onClick={() => setShowUserSharedPost(post?._id)}><span>{post?.shareCount}</span> share</a>
                                                            </div>
                                                        </li>
                                                        {/* <li className="nav-item">
                                                            <a className="nav-link" href="#"><img src="/images/icons/comment.svg" alt="comment" className="img-fluid" /> <span>{post?.commentCount}</span></a>
                                                        </li>
                                                        <li className="nav-item">
                                                            <a className="nav-link" href="#"><img src="/images/icons/share.svg" alt="share" className="img-fluid" /> <span>{post?.shareCount}</span></a>
                                                        </li> */}
                                                    </ul>
                                                </div>
                                                <div className="likeShareIcon">
                                                    <ul className="nav">
                                                        <li className="nav-item">
                                                            {post?.isLiked ?
                                                                <a className="nav-link feedLike feedCustom" href="#" onClick={() => dislikePost(post?._id)}><img src="/images/icons/liked.svg" alt="like" className="img-fluid" /> <span>Liked</span></a>
                                                                :
                                                                <a className="nav-link feedUnlike feedCustom" href="javascript:void(0);" onClick={() => likePost(post?._id)}><img src="/images/icons/like.svg" alt="like" className="img-fluid" /> <span>Like</span></a>
                                                            }
                                                        </li>
                                                        <li className="nav-item">
                                                            <a className="nav-link feedComment feedCustom" href="javascript:void(0);" onClick={() => handleShowComment(post?._id)}><img src="/images/icons/comment.svg" alt="comment" className="img-fluid" /> <span>Comment</span></a>
                                                        </li>
                                                        <li className="nav-item">
                                                            <div className="commonDropdown dropdown">
                                                                <a className="nav-link feedShare feedCustom" href="javascript:void(0);" data-bs-toggle="dropdown"><img src="/images/icons/share.svg" alt="share" className="img-fluid" /> <span>Share</span></a>
                                                                {/* <ul className="dropdown-menu">
                                                                    <li>
                                                                        <a className="dropdown-item" href="javascript:void(0);" onClick={() => handleSharePost(0, "Public")}><img src="/images/icons/share-now.svg" alt="share-now" className="img-fluid me-1" /> Share Now</a>
                                                                    </li>
                                                                    <li>
                                                                        <a className="dropdown-item" href="javascript:void(0);" onClick={() => handleSharePost(0, "Only me")}><img src="/images/icons/share-to-feed.svg" alt="share-to-feed" className="img-fluid me-1" /> Share to feed</a>
                                                                    </li>
                                                                    <li>
                                                                        <a className="dropdown-item" href="javascript:void(0);" onClick={() => handleSharePost(0, "Friends")}><img src="/images/icons/share-to-friends.svg" alt="share-to-friends" className="img-fluid me-1" /> Share to friends</a>
                                                                    </li>
                                                                    <li>
                                                                        <a className="dropdown-item" href="javascript:void(0);" onClick={() => handleSharePost(0, "Selected")}><img src="/images/icons/share-to-friends.svg" alt="share-to-friends" className="img-fluid me-1" /> Share to selected</a>
                                                                    </li>
                                                                </ul> */}
                                                                <ul className="dropdown-menu">

                                                                    <li>
                                                                        <a className="dropdown-item" href="javascript:void(0);" onClick={() => handleSharePost(0, "Friends")}><img src="/images/icons/share-to-feed.svg" alt="share-to-friends" className="img-fluid me-1" /> Share to feed</a>
                                                                    </li>
                                                                    <li>
                                                                        <a className="dropdown-item" href="javascript:void(0);" onClick={() => handleSharePost(0, "Selected")}><img src="/images/icons/share-to-friends.svg" alt="share-to-friends" className="img-fluid me-1" /> Share to selected</a>
                                                                    </li>
                                                                    <li>
                                                                        <a className="dropdown-item" href="javascript:void(0);" onClick={() => navigator.clipboard.writeText(link)}><img src="/images/icons/share-to-feed.svg" alt="share-to-friends" className="img-fluid me-1" /> Copy Link</a>
                                                                    </li>
                                                                    <li>
                                                                        <a className="dropdown-item" href={facebookurl} target="_blank"><img src="/images/icons/share-to-friends.svg" alt="share-to-friends" className="img-fluid me-1" /> Share to Facebook</a>
                                                                    </li>
                                                                    {/* <li>
                                                        <a className="dropdown-item" href={twitterurl} target="_blank"><img src="/images/icons/share-to-friends.svg" alt="share-to-friends" className="img-fluid me-1" /> Share to Messenger</a>
                                                    </li> */}
                                                                    <li>
                                                                        <a className="dropdown-item" href={twitterurl} target="_blank"><img src="/images/icons/share-to-friends.svg" alt="share-to-friends" className="img-fluid me-1" /> Share to Twitter</a>
                                                                    </li>
                                                                    <li>
                                                                        <a className="dropdown-item" href={mailto} target="_blank"><img src="/images/icons/share-to-friends.svg" alt="share-to-friends" className="img-fluid me-1" /> Share via email</a>
                                                                    </li>
                                                                </ul>
                                                            </div>
                                                        </li>
                                                    </ul>
                                                </div>
                                                <div className="commentWrapper">
                                                    {post && <Comment post={post} showCommentList={showCommentPostList.includes(post?._id)} updatePost={getPost} />}

                                                </div>
                                                {/* <div className="sendPost d-flex align-items-center">
                                                    <div className="sendPostProfile">
                                                        <img src="/images/img/profile-image.png" alt="profile-img" className="img-fluid" />
                                                    </div>
                                                    <div className="postInput">
                                                        <textarea className="form-control" rows={1} id name="postsubmit" placeholder="Write a comment" defaultValue={""} />
                                                    </div>
                                                    <div className="sendPostBtn">
                                                        <button type="submit" className="btn"><img src="/images/icons/send.svg" alt="like" className="img-fluid" /></button>
                                                    </div>
                                                </div> */}
                                                {/* <div className="userReplyOnPost">
                                                    <div className="userRepliedProfile">
                                                        <img src="/images/img/profile-image5.png" alt="profile-img" className="img-fluid" />
                                                    </div>
                                                    <div className="userRepliesInner">
                                                        <div className="userRepliedComment">
                                                            <div className="userRepliedName">
                                                                <div className="userRepliedName">
                                                                    <h4 className="mb-0">Russ Maschmeyer</h4>
                                                                </div>
                                                                <div className="userRepliedTime">
                                                                    <div className="userReplyTime">
                                                                        <span>2:20pm</span>
                                                                    </div>
                                                                    <div className="userReplyDots">
                                                                        <div className="commonDropDown dropdown">
                                                                            <a data-bs-toggle="dropdown" href="javascript:void(0);">
                                                                                <img src="/images/icons/dots.svg" alt="dots-white" className="img-fluid" />
                                                                            </a>
                                                                            <ul className="dropdown-menu">
                                                                                <li><a className="dropdown-item" href="#">Link 1</a></li>
                                                                                <li><a className="dropdown-item" href="#">Link 2</a></li>
                                                                                <li><a className="dropdown-item" href="#">Link 3</a></li>
                                                                            </ul>
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                            <div className="userRepliedTxt">
                                                                <p>I love this Hamza ! A great planning tool and amazingly attention focus in one  well done Hamza. </p>
                                                            </div>
                                                            <div className="userLikeReplyBtn">
                                                                <div className="replyBoxLike">
                                                                    <a href="javascript:void(0);">25 Like</a>
                                                                </div>
                                                                <div className="replyBorder">
                                                                    |
                                                                </div>
                                                                <div className="replyBoxReply repliesClr">
                                                                    <a href="javascript:void(0);">Replies</a>
                                                                </div>
                                                            </div>
                                                        </div>
                                                        <a data-bs-toggle="collapse" data-bs-target="#loadReplies" className="loadAllReplies">Load all replies <img src="/images/icons/down-arrow.svg" alt="downArrow" className="ms-1 img-fluid" /></a>
                                                        <div className="userRepliesOnReply">
                                                            <div id="loadReplies" className="collapse loadRepliesCollapse">
                                                                <div className="userReplyOnPost mb-2">
                                                                    <div className="userRepliedProfile">
                                                                        <img src="/images/img/profile-image5.png" alt="profile-img" className="img-fluid" />
                                                                    </div>
                                                                    <div className="userRepliedComment">
                                                                        <div className="userRepliedName">
                                                                            <div className="userRepliedName">
                                                                                <h4 className="mb-0">Russ Maschmeyer</h4>
                                                                            </div>
                                                                            <div className="userRepliedTime">
                                                                                <div className="userReplyTime">
                                                                                    <span>2:20pm</span>
                                                                                </div>
                                                                                <div className="userReplyDots">
                                                                                    <div className="commonDropDown dropdown">
                                                                                        <a data-bs-toggle="dropdown" href="javascript:void(0);">
                                                                                            <img src="/images/icons/dots.svg" alt="dots-white" className="img-fluid" />
                                                                                        </a>
                                                                                        <ul className="dropdown-menu">
                                                                                            <li><a className="dropdown-item" href="#">Link 1</a></li>
                                                                                            <li><a className="dropdown-item" href="#">Link 2</a></li>
                                                                                            <li><a className="dropdown-item" href="#">Link 3</a></li>
                                                                                        </ul>
                                                                                    </div>
                                                                                </div>
                                                                            </div>
                                                                        </div>
                                                                        <div className="userRepliedTxt">
                                                                            <p>I love this Hamza ! A great planning tool and amazingly attention focus in one  well done Hamza. </p>
                                                                        </div>
                                                                        <div className="userLikeReplyBtn">
                                                                            <div className="replyBoxLike">
                                                                                <a href="javascript:void(0);">Like</a>
                                                                            </div>
                                                                            <div className="replyBorder">
                                                                                |
                                                                            </div>
                                                                            <div className="replyBoxReply">
                                                                                <a href="javascript:void(0);">Reply</a>
                                                                            </div>
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                                <div className="userReplyOnPost mb-2">
                                                                    <div className="userRepliedProfile">
                                                                        <img src="/images/img/profile-image5.png" alt="profile-img" className="img-fluid" />
                                                                    </div>
                                                                    <div className="userRepliedComment">
                                                                        <div className="userRepliedName">
                                                                            <div className="userRepliedName">
                                                                                <h4 className="mb-0">Russ Maschmeyer</h4>
                                                                            </div>
                                                                            <div className="userRepliedTime">
                                                                                <div className="userReplyTime">
                                                                                    <span>2:20pm</span>
                                                                                </div>
                                                                                <div className="userReplyDots">
                                                                                    <div className="commonDropDown dropdown">
                                                                                        <a data-bs-toggle="dropdown" href="javascript:void(0);">
                                                                                            <img src="/images/icons/dots.svg" alt="dots-white" className="img-fluid" />
                                                                                        </a>
                                                                                        <ul className="dropdown-menu">
                                                                                            <li><a className="dropdown-item" href="#">Link 1</a></li>
                                                                                            <li><a className="dropdown-item" href="#">Link 2</a></li>
                                                                                            <li><a className="dropdown-item" href="#">Link 3</a></li>
                                                                                        </ul>
                                                                                    </div>
                                                                                </div>
                                                                            </div>
                                                                        </div>
                                                                        <div className="userRepliedTxt">
                                                                            <p>I love this Hamza ! A great planning tool and amazingly attention focus in one  well done Hamza. </p>
                                                                        </div>
                                                                        <div className="userLikeReplyBtn">
                                                                            <div className="replyBoxLike">
                                                                                <a href="javascript:void(0);">Like</a>
                                                                            </div>
                                                                            <div className="replyBorder">
                                                                                |
                                                                            </div>
                                                                            <div className="replyBoxReply">
                                                                                <a href="javascript:void(0);">Reply</a>
                                                                            </div>
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                            </div>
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
            {showSharePost && <SharePostSelect onClose={() => setShowSharePost(!showSharePost)} post={dataForSharePost} />}
            {mediaFiles && mediaFiles.length > 0 && <ImageCarousel onClose={() =>
                setMediaFiles(null)
            } mediaFiles={mediaFiles} />}
            {showUserLikedPost && <UserLikedPost onClose={() => { setShowUserLikedPost(false) }} postId={showUserLikedPost} />}
            {showUserSharedPost && <UserSharedPost onClose={() => { setShowUserSharedPost(false) }} postId={showUserSharedPost} />}
            {(!showUserLikedPost || !showUserSharedPost) && <div className="modal-backdrop show"></div>}
        </>
    )
}