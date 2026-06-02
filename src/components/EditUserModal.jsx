import { useEffect } from 'react';
import PropTypes from 'prop-types';
import { Form, Input, Modal } from 'antd';
import { UserShape } from '../types/userPropTypes';

function EditUserModal({ open, user, onCancel, onSave }) {
  const [form] = Form.useForm();

  useEffect(() => {
    if (user) {
      form.setFieldsValue({
        name: user.name,
        email: user.email,
        phone: user.phone,
        website: user.website,
        street: user.address?.street,
        suite: user.address?.suite,
        city: user.address?.city,
        zipcode: user.address?.zipcode,
        company: user.company?.name,
      });
    }
  }, [user, form]);

  const handleOk = async () => {
    const values = await form.validateFields();
    onSave({
      ...user,
      name: values.name,
      email: values.email,
      phone: values.phone,
      website: values.website,
      address: {
        ...user.address,
        street: values.street,
        suite: values.suite,
        city: values.city,
        zipcode: values.zipcode,
      },
      company: {
        ...user.company,
        name: values.company,
      },
    });
    form.resetFields();
  };

  return (
    <Modal
      title="Edit Profile"
      open={open}
      onOk={handleOk}
      onCancel={onCancel}
      okText="Save"
      destroyOnHidden
    >
      <Form form={form} layout="vertical">
        <Form.Item name="name" label="Name" rules={[{ required: true }]}>
          <Input />
        </Form.Item>
        <Form.Item name="email" label="Email" rules={[{ required: true, type: 'email' }]}>
          <Input />
        </Form.Item>
        <Form.Item name="phone" label="Phone" rules={[{ required: true }]}>
          <Input />
        </Form.Item>
        <Form.Item name="website" label="Website">
          <Input />
        </Form.Item>
        <Form.Item name="street" label="Street">
          <Input />
        </Form.Item>
        <Form.Item name="suite" label="Suite">
          <Input />
        </Form.Item>
        <Form.Item name="city" label="City">
          <Input />
        </Form.Item>
        <Form.Item name="zipcode" label="Zipcode">
          <Input />
        </Form.Item>
        <Form.Item name="company" label="Company">
          <Input />
        </Form.Item>
      </Form>
    </Modal>
  );
}

EditUserModal.propTypes = {
  open: PropTypes.bool.isRequired,
  user: UserShape,
  onCancel: PropTypes.func.isRequired,
  onSave: PropTypes.func.isRequired,
};

EditUserModal.defaultProps = {
  user: null,
};

export default EditUserModal;
