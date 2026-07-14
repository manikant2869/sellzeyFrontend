import React, { useState, useEffect, useContext } from "react";
import GlobalContext from "../../context/GlobalContext";
import { useFormik } from "formik"
import * as Yup from "yup";
import UserService from "../../services/UserService";
import moment from "moment";
const ValidateSchema = Yup.object().shape({
    bio: Yup.string().required("Bio is required"),
    gender: Yup.string().required("Gender is required"),
    email: Yup.string().required("Email is required"),
    date_of_birth: Yup.string().required("Birthday is required"),
});
export default function EditAbout({ onClose }) {
    const userServ = new UserService()
    const globalCtx = useContext(GlobalContext);
    const [user, setUser] = globalCtx.user;
    const [initialValue, setInitialValue] = useState({
        bio: user.bio || "",
        gender: user.gender || "",
        email: user.email || "",
        date_of_birth: moment(user.date_of_birth).format("YYYY-MM-DD") || "",
    })
    const onSubmit = async (values) => {
        try {
            const formData = { ...values }
            formData._id = user._id
            const resp = await userServ.editProfile(formData)
            if (resp.data) {
                setUser(resp.data.result)
                localStorage.setItem("user", JSON.stringify(resp.data.result))
                onClose()
            }
        } catch (error) {
            // onFail()
            console.log(error);
        }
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
                                            <form onSubmit={formik.handleSubmit}>
                                                <div className="mb-3 mb-sm-4 commonform">
                                                    <label htmlFor="useBio" className="form-label">Bio</label>
                                                    {/* <textarea className="form-control" rows={5} id="useBio" value defaultValue={""} /> */}
                                                    <textarea
                                                        className={
                                                            "form-control" +
                                                            (formik.touched.bio && formik.errors.bio
                                                                ? " is-invalid"
                                                                : "")
                                                        }
                                                        placeholder="Tell something about you"
                                                        name="bio"
                                                        rows={5}
                                                        onChange={formik.handleChange}
                                                        onBlur={formik.handleBlur}
                                                        value={formik.values.bio}
                                                    />
                                                    {formik.touched.bio && formik.errors.bio ? (
                                                        <div className="valid_feedbackMsg">
                                                            {formik.errors.bio}
                                                        </div>
                                                    ) : null}
                                                </div>
                                                <div className="mb-3 mb-sm-4 commonform">
                                                    <label htmlFor="userGender" className="form-label">Gender</label>
                                                    {/* <input type="text" className="form-control" id="userGender" defaultValue="Male" /> */}
                                                    <input
                                                        className={
                                                            "form-control" +
                                                            (formik.touched.gender && formik.errors.gender
                                                                ? " is-invalid"
                                                                : "")
                                                        }
                                                        placeholder="Male"
                                                        name="gender"
                                                        onChange={formik.handleChange}
                                                        onBlur={formik.handleBlur}
                                                        value={formik.values.gender}
                                                    />
                                                    {formik.touched.gender && formik.errors.gender ? (
                                                        <div className="valid_feedbackMsg">
                                                            {formik.errors.gender}
                                                        </div>
                                                    ) : null}
                                                </div>
                                                <div className="mb-3 mb-sm-4 commonform">
                                                    <label htmlFor="userEmail" className="form-label">Email</label>
                                                    {/* <input type="text" className="form-control" id="userEmail" defaultValue="michaelphilip@gmail.com" /> */}
                                                    <input
                                                        className={
                                                            "form-control" +
                                                            (formik.touched.email && formik.errors.email
                                                                ? " is-invalid"
                                                                : "")
                                                        }
                                                        placeholder="xyz@gmail.com"
                                                        name="email"
                                                        onChange={formik.handleChange}
                                                        onBlur={formik.handleBlur}
                                                        value={formik.values.email}
                                                    />
                                                    {formik.touched.email && formik.errors.email ? (
                                                        <div className="valid_feedbackMsg">
                                                            {formik.errors.email}
                                                        </div>
                                                    ) : null}
                                                </div>
                                                <div className="mb-3 mb-sm-4 commonform">
                                                    <label htmlFor="userBirh" className="form-label">Birthday</label>
                                                    {/* <input type="text" className="form-control" id="username" defaultValue="25/07/1998" /> */}
                                                    <input
                                                        type="date"
                                                        className={
                                                            "form-control" +
                                                            (formik.touched.date_of_birth && formik.errors.date_of_birth
                                                                ? " is-invalid"
                                                                : "")
                                                        }
                                                        placeholder="Enter your date of birth"
                                                        name="date_of_birth"
                                                        onChange={formik.handleChange}
                                                        onBlur={formik.handleBlur}
                                                        value={formik.values.date_of_birth}
                                                    />
                                                    {formik.touched.date_of_birth && formik.errors.date_of_birth ? (
                                                        <div className="valid_feedbackMsg">
                                                            {formik.errors.date_of_birth}
                                                        </div>
                                                    ) : null}
                                                </div>
                                                <div className=" profileform_btn py-2 text-end">
                                                    <a href="javascript:void(0)" className="editComm_btn me-3" onClick={onClose}> Cancel</a>
                                                    <button type="submit" className="btn btnColor">Save changes</button>
                                                </div>
                                            </form>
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