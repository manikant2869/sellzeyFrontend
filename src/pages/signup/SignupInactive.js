import { useState, useContext } from "react";
import { useLocation } from 'react-router-dom';
import UserService from "../../services/UserService";

const serv = new UserService();
function SignupInactiveLink() {
    const location = useLocation();
    const [errorMsg, setErrorMsg] = useState("");
    const handleResendLink = async () => {
        try {
            const resp = await serv.signupActivationLink(location.state.email);
            if (resp?.data) {
            } else {
                setErrorMsg(resp.error);

            }
        } catch (err) {
            err = JSON.parse(err.message);
            setErrorMsg(err.err);
        }
    }
    return (
        <main className="w-100 clearfix socialMediaTheme">
            {/* login page Start*/}
            <div className="main_container">
                <div className="sigUpSection2">
                    <div className="signUp_emaillogo d-flex align-items-center justify-content-center">
                        <img src="/images/profile/logo-white.png" className="img-fluid" />
                        <h5 className="ms-3">Logo Name</h5>
                    </div>
                    <div className="signUphead text-center">
                        <h3>Your account is not active yet.<br /> Please verify your email </h3>
                        <p>If you don’t have it in your inbox (check spam/junk box), <br />you can sign up with.</p>
                    </div>
                    <div className="notA_member OR_text d-flex align-items-center justify-content-center">
                        <span />
                        <h5>OR</h5>
                        <span />
                    </div>
                    <div className="resendActiation_link text-center">
                        <a href="javasript:void(0);" className="btn btn-1" onClick={handleResendLink}>Resend Activation Link </a>
                    </div>
                </div>
            </div>
            {/* login page End */}
        </main>

    )
}
export default SignupInactiveLink