import { useEffect } from "react";
import { Modal, Form, Input } from "antd";

const EditUserModal = ({ user, isOpen, onClose, onUpdate }) => {
  const [form] = Form.useForm();

  useEffect(() => {
    if (isOpen && user) {
      form.setFieldsValue({
        name: user.name,
        email: user.email,
        phone: user.phone,
        website: user.website,
      });
    }
  }, [isOpen, user, form]);

  const handleOk = () => {
    form.validateFields().then((values) => {
      const updatedUser = {
        ...user,
        ...values,
      };
      onUpdate(updatedUser);
      form.resetFields();
    });
  };

  const handleCancel = () => {
    form.resetFields();
    onClose();
  };

  return (
    <Modal
      title="Edit User Details"
      open={isOpen}
      onOk={handleOk}
      onCancel={handleCancel}
      okText="Update"
      cancelText="Cancel"
    >
      <Form form={form} layout="vertical">
        <Form.Item
          label="Name"
          name="name"
          rules={[{ required: true, message: "Please enter name" }]}
        >
          <Input placeholder="Enter name" />
        </Form.Item>

        <Form.Item
          label="Email"
          name="email"
          rules={[
            { required: true, message: "Please enter email" },
            { type: "email", message: "Please enter valid email" },
          ]}
        >
          <Input placeholder="Enter email" />
        </Form.Item>

        <Form.Item
          label="Phone"
          name="phone"
          rules={[{ required: true, message: "Please enter phone" }]}
        >
          <Input placeholder="Enter phone" />
        </Form.Item>

        <Form.Item
          label="Website"
          name="website"
          rules={[{ required: true, message: "Please enter website" }]}
        >
          <Input placeholder="Enter website" />
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default EditUserModal;
