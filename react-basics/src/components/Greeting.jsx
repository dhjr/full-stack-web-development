function Greeting() {
  const date = new Date().toDateString();
  return <h1>Today's date is {date}</h1>;
}

export default Greeting;
