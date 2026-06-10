"use client";

export default function TryAgainbutton() {

    const handleTryAgain = () => {
        console.log("Try again click")
    }
  return (
    <div>
      <h2>Something went wrong!</h2>

      <button onClick={handleTryAgain}>
        Try again
      </button>
    </div>
  );
}