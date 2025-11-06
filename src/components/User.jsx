import { useState } from "react";
import { Col, Card, Typography, Button } from "antd";
import { getAvatarUrl } from "../utils/getAvatarUrl";
import {
  MailOutlined,
  PhoneOutlined,
  GlobalOutlined,
  EditOutlined,
  DeleteOutlined,
} from "@ant-design/icons";
import EditUserModal from "./EditUserModal";

const { Text } = Typography;

const User = ({ user, handleDelete, handleEdit }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const showModal = () => {
    setIsModalOpen(true);
  };

  const handleModalClose = () => {
    setIsModalOpen(false);
  };

  const handleUpdate = (updatedUser) => {
    handleEdit(updatedUser);
    setIsModalOpen(false);
  };

  return (
    <>
      <Col xs={24} sm={12} md={8} lg={6} xl={6}>
        <Card
          style={{
            borderRadius: 8,
            height: "100%",
          }}
          bodyStyle={{ padding: 0 }}
        >
          <div
            style={{
              width: "100%",
              paddingTop: "100%",
              position: "relative",
              backgroundColor: "#999",
              overflow: "hidden",
            }}
          >
            <img
              src={getAvatarUrl(user.name)}
              alt={user.name}
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                width: "100%",
                height: "100%",
                objectFit: "cover",
              }}
            />
          </div>

          <div style={{ padding: "20px 16px" }}>
            <Text
              strong
              style={{
                fontSize: 18,
                fontWeight: 600,
                display: "block",
                marginBottom: 12,
              }}
            >
              {user?.name}
            </Text>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                marginBottom: 8,
              }}
            >
              <MailOutlined style={{ fontSize: 14, color: "#666" }} />
              <Text style={{ fontSize: 14, color: "#666" }}>{user.email}</Text>
            </div>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                marginBottom: 8,
              }}
            >
              <PhoneOutlined style={{ fontSize: 14, color: "#666" }} />
              <Text style={{ fontSize: 14, color: "#666" }}>{user.phone}</Text>
            </div>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                marginBottom: 8,
              }}
            >
              <GlobalOutlined style={{ fontSize: 14, color: "#666" }} />
              <Text style={{ fontSize: 14, color: "#666" }}>
                {user.website}
              </Text>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              padding: "12px 16px",
              borderTop: "1px solid #f0f0f0",
            }}
          >
            <Button
              type="text"
              onClick={showModal}
              icon={<EditOutlined style={{ fontSize: 18, color: "#666" }} />}
              style={{ padding: "4px 8px" }}
            />
            <Button
              onClick={() => handleDelete(user?.id)}
              type="text"
              icon={<DeleteOutlined style={{ fontSize: 18, color: "#666" }} />}
              style={{ padding: "4px 8px" }}
            />
          </div>
        </Card>
      </Col>

      <EditUserModal
        user={user}
        isOpen={isModalOpen}
        onClose={handleModalClose}
        onUpdate={handleUpdate}
      />
    </>
  );
};

export default User;
