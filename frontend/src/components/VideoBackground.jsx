const VIDEO_URL =
  "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260206_044704_dd33cb15-c23f-4cfc-aa09-a0465d4dcb54.mp4";

const VideoBackground = () => {
  return (
    <>
      <img
        src="/video-frame.jpg"
        alt=""
        className="fixed inset-0 w-full h-full object-cover"
        style={{ opacity: 0.9 }}
      />
      <div className="fixed inset-0 bg-white/20" />
    </>
  );
};

export const VIDEO_SRC = VIDEO_URL;
export default VideoBackground;