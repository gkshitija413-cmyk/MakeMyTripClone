const Sponser = () => {
  return (
    <div className="spon" style={{ position: "relative" }}>

      <img
        src="https://platforms.makemytrip.com/contents/8db292f3-fd5a-448c-9f2a-58c78e10f56c"
        style={{
          height: "14px",
          width: "58px",
          position: "absolute",
          right: "6px",
          top: "6px",
        }}
        alt="sponsor-logo"
        aria-hidden="true"
      />

      <img
        src="https://platforms.makemytrip.com/contents/fbbd40d5-841f-4b93-adb6-52ee079a326f"
        alt="Ads by MMT"
        style={{ width: "100%", height: "100%", borderRadius: "16px" }}
      />
    </div>
  );
};

export default Sponser;
