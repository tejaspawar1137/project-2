import { Spin } from "antd";

const Loading = () => {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "100vh",
        background: "#e5e5e5",
      }}
    >
      <Spin size="large" tip="Loading users..." />
    </div>
  );
};

export default Loading;
