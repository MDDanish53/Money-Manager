import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { assets } from "../assets/assets";
import Input from "../components/Input";
import { validateEmail } from "../util/validation";
import { axiosConfig } from "../util/axiosConfig";
import { API_ENDPOINTS } from "../util/apiEndpoints";
import toast from "react-hot-toast";
import { LoaderCircle } from "lucide-react";
import ProfilePhotoSelector from "../components/ProfilePhotoSelector";
import uploadProfileImage from "../util/uploadProfileImage";

const Signup = () => {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [profilePhoto, setProfilePhoto] = useState(null);

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    let profileImageUrl = "";
    setIsLoading(true);
    
    if(!fullName.trim()) {
      setError("Please enter your fullname");
      setIsLoading(false);
      return;
    }
    if(!validateEmail(email)) {
      setError("Please enter valid email address");
      setIsLoading(false);
      return;
    }
    if(!password.trim()) {
      setError("Please enter your password");
      setIsLoading(false);
      return;
    }
    setError("");

    try {
      if(profilePhoto) {
        const imageUrl = await uploadProfileImage(profilePhoto);
        profileImageUrl = imageUrl || "";
      }
      const response = await axiosConfig.post(API_ENDPOINTS.REGISTER, {
        fullName, email, password, profileImageUrl
      })
      if(response.status === 201) {
        toast.success("Profile created successfully.");
        navigate("/login", { state: { registered: true } });
      }
    } catch (error) {
      console.error("Something went wrong", error);
      toast.error(error.message);
    } finally {
      setIsLoading(false);
    }
  }

  return (
<div className="relative flex min-h-screen w-full items-center justify-center overflow-x-hidden px-4 py-6 sm:px-6 sm:py-8">
  {/* Background image */}
  <img
    src={assets.login_bg}
    alt="Background"
    className="absolute inset-0 h-full w-full object-cover blur-sm"
  />

  <div className="relative z-10 w-full max-w-lg">
    <div className="max-h-[calc(100dvh-3rem)] overflow-y-auto rounded-xl bg-white/95 p-5 shadow-2xl backdrop-blur-sm sm:max-h-[90dvh] sm:p-8">
      <h3 className="mb-2 text-center text-xl font-semibold text-black sm:text-2xl">
        Create An Account
      </h3>

      <p className="mb-6 text-center text-sm text-slate-700 sm:mb-8">
        Start tracking your spendings by joining with us.
      </p>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="mb-5 flex justify-center">
          <ProfilePhotoSelector
            image={profilePhoto}
            setImage={setProfilePhoto}
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Input
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            label="Full Name"
            placeholder="John Doe"
            type="text"
          />

          <Input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            label="Email Address"
            placeholder="name@gmail.com"
            type="email"
          />

          <div className="min-w-0 sm:col-span-2">
            <Input
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              label="Password"
              placeholder="**********"
              type="password"
            />
          </div>
        </div>

        {error && (
          <p className="rounded bg-red-50 p-2 text-center text-sm text-red-800">
            {error}
          </p>
        )}

        <button
          disabled={isLoading}
          className={`flex w-full items-center justify-center gap-2 rounded-md bg-purple-800 py-3 text-base font-bold text-white transition-colors hover:bg-purple-600 sm:text-lg ${
            isLoading ? "cursor-not-allowed opacity-60" : "cursor-pointer"
          }`}
          type="submit"
        >
          {isLoading ? (
            <>
              <LoaderCircle className="h-5 w-5 animate-spin" />
              Signing Up...
            </>
          ) : (
            "SIGN UP"
          )}
        </button>

        <p className="mt-5 flex flex-wrap items-center justify-center gap-1 text-center text-sm text-slate-800 sm:mt-6">
          <span>Already have an account?</span>
          <Link
            to="/login"
            className="font-medium text-primary underline transition-colors hover:text-primary-dark"
          >
            Login
          </Link>
        </p>
      </form>
    </div>
  </div>
</div>
  );
};

export default Signup;
