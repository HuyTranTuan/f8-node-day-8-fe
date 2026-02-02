import { useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router";

export default function VerifyEmail() {
  const [searchParams] = useSearchParams();
  let navigate = useNavigate();
  const token = searchParams.get("token");
  const queryString = "http://localhost:3000/api";

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(`${queryString}/auth/verify-email`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ token: token }),
        });
        if (!response.ok) {
          console.log(await response.json());
          throw new Error(
            `HTTP error! status: ${response.status}, message: ${response}`,
          );
        }
        navigate("/");
      } catch (err) {
        alert(`HTTP error! message: ${err.message}`);
      }
    };

    fetchData();
  }, [token, navigate]);
  async function handleClickResent() {
    try {
      const response = await fetch(`${queryString}/auth/resend-verify-email`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ token: token }),
      });
      if (!response.ok) {
        console.log(await response.json());
        throw new Error(
          `HTTP error! status: ${response.status}, message: ${response}`,
        );
      }
      const result = await response.json();
      console.log(result);
    } catch (err) {
      alert(err.message);
    }
  }
  return (
    <>
      <h1>VerifyEmail</h1>
      <p>Verifing your email!</p>
      <p>
        Haven't reviced email yet?{" "}
        <button
          onClick={handleClickResent}
          style={{
            padding: "10px",
            color: "white",
            backgroundColor: "orange",
            borderRadius: "10px",
          }}
        >
          Resend verify email
        </button>
      </p>
    </>
  );
}
