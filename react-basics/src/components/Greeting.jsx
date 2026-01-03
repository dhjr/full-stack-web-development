function Greeting() {
  const date = new Date().toDateString();
  return (
    <>
      <h1 style={{ color: "blue" }}>Today's date is {date}</h1>
      <button
        onClick={() => {
          console.log("Clicked");
        }}
      >
        Btn1
      </button>
    </>
  );
}

export default Greeting;
