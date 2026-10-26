import { useSearchParams, Link } from "react-router-dom";
import { assets } from "../assets/assets";
import { CheckCircle, XCircle } from "lucide-react";

const Activate = () => {
  const [searchParams] = useSearchParams();
  const status = searchParams.get("status");
  const success = status === "success";

  return (
    <div className="h-screen w-full relative flex items-center justify-center overflow-hidden">
      <img
        src={assets.login_bg}
        alt="Background"
        className="absolute inset-0 w-full h-full object-cover filter blur-sm"
      />
      <div className="relative z-10 w-full max-w-md px-6">
        <div className="bg-white bg-opacity-95 backdrop-blur-sm rounded-lg shadow-2xl p-10 flex flex-col items-center text-center gap-4">
          {success ? (
            <CheckCircle className="w-16 h-16 text-green-500" />
          ) : (
            <XCircle className="w-16 h-16 text-red-500" />
          )}
          <h2 className="text-2xl font-semibold text-gray-800">
            {success ? "Account Activated!" : "Activation Failed"}
          </h2>
          <p className="text-sm text-slate-600">
            {success
              ? "Your account has been successfully activated. You can now log in."
              : "The activation link is invalid or has already been used."}
          </p>
          <Link
            to="/login"
            className="mt-2 w-full py-3 bg-purple-800 hover:bg-purple-600 text-white font-bold rounded-md transition-colors"
          >
            Go to Login
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Activate;
