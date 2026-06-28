import "./LoadingScreen.css";

export default function LoadingScreen() {
  return (
    <div className="loader-screen">

      <div className="loader-content">

        <div className="loader-heart">
          ❤️
        </div>

        <h1>Dear Ishika</h1>

        <p>Loading beautiful memories...</p>

        <div className="loader-bar">
          <div className="loader-progress"></div>
        </div>

      </div>

    </div>
  );
}