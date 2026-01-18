import { type SyntheticEvent, useContext, useEffect, useState } from "react";
import { ShopContext } from "../contexts/ShopContext";
import axios from "axios";
import { toast } from "react-toastify";

const Login = () => {
  const { token, setToken, navigate, backendUrl } = useContext(ShopContext)!;
  const [currentState, setCurrentState] = useState<string>("Sign Up");
  const [name, setName] = useState<string | null>("");
  const [password, setPassword] = useState<string | null>("");
  const [email, setEmail] = useState<string | null>("");

  const onSubmitHandler = async (event: SyntheticEvent) => {
    try {
      event.preventDefault();

      if (currentState === "Sign Up") {
        const response = await axios.post(backendUrl + "/api/user/register", {
          name,
          email,
          password,
        });
        if (response.data.success) {
          toast.success("Registration is successful");
          localStorage.setItem("token", response.data.token);
          setToken(response.data.token);
        } else {
          toast.error(response.data.message + ": Error on Sign Up");
        }
      } else {
        const response = await axios.post(backendUrl + "/api/user/login", {
          email,
          password,
        });

        if (response.data.success) {
          toast.success("Login is successful");
          setToken(response.data.token);
          localStorage.setItem("token", response.data.token);
        } else {
          toast.error(response.data.message + ": Error on Sign Up");
        }
      }
    } catch (error) {
      if (axios.isAxiosError(error) && error.response) {
        toast.error(error.response.data.message || "Error logging in..");
      } else {
        toast.error("Error logging in... Please try again.");
      }
    }
  };

  useEffect(() => {
    if (token) {
      navigate("/");
    }
  }, [token, navigate]);

  return (
    <form
      onSubmit={onSubmitHandler}
      className="flex flex-col items-center w-[90%] sm:max-w-96 m-auto mt-14 gap-4 text-gray-700"
    >
      <div className="inline-flex items-center gap-2 mb-2 mt-10">
        <p className="prata-regular text-3xl">{currentState}</p>
        <hr className="border-none h-[1.5px] w-8 bg-gray-700" />
      </div>
      {currentState === "Login" ? (
        ""
      ) : (
        <input
          type="text"
          className="w-full px-3 py-2 border border-gray-700"
          placeholder="Name"
          required
          onChange={(e) => setName(e.target.value)}
        />
      )}
      <input
        type="email"
        className="w-full px-3 py-2 border border-gray-700"
        placeholder="Email"
        required
        onChange={(e) => setEmail(e.target.value)}
      />
      <input
        type="password"
        className="w-full px-3 py-2 border border-gray-700"
        placeholder="Password"
        required
        onChange={(e) => setPassword(e.target.value)}
      />
      <div className="w-full flex justify-between text-sm -mt-2">
        <p></p>
        {currentState === "Login" ? (
          <p
            onClick={() => setCurrentState("Sign UP")}
            className="cursor-pointer hover:underline"
          >
            Create Account
          </p>
        ) : (
          <p
            onClick={() => setCurrentState("Login")}
            className="cursor-pointer hover:underline"
          >
            Login here
          </p>
        )}
      </div>
      <button className="bg-black text-white font-light px-8 py-2 mt-4 cursor-pointer">
        {currentState === "Login" ? "Sign In" : "Sign Up"}
      </button>
    </form>
  );
};

export default Login;
