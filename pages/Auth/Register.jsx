import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { register } from '../../redux/authSlice';
import { Form, Input, Button, message, Card, Select } from 'antd';
import { Link, useNavigate } from 'react-router-dom';

const Register = () => {
  const [form] = Form.useForm();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error } = useSelector(state => state.auth);

  const onFinish = async (values) => {
    try {
      await dispatch(register(values)).unwrap();
      message.success('注册成功');
      navigate('/');
    } catch (err) {
      message.error(err || '注册失败');
    }
  };

  return (
    <div className="auth-form">
      <Card title="注册" bordered={false}>
        <Form
          form={form}
          onFinish={onFinish}
          layout="vertical"
        >
          <Form.Item
            name="username"
            label="用户名"
            rules={[{ required: true, message: '请输入用户名' }]}
          >
            <Input placeholder="请输入用户名" />
          </Form.Item>
          <Form.Item
            name="password"
            label="密码"
            rules={[{ required: true, message: '请输入密码' }]}
          >
            <Input.Password placeholder="请输入密码" />
          </Form.Item>
          <Form.Item
            name="role"
            label="角色"
            rules={[{ required: true, message: '请选择角色' }]}
          >
            <Select placeholder="请选择角色">
              <Select.Option value="consumer">消费者</Select.Option>
              <Select.Option value="merchant">商家</Select.Option>
            </Select>
          </Form.Item>
          {error && (
            <div style={{ color: 'red', marginBottom: 16 }}>{error}</div>
          )}
          <Form.Item>
            <Button type="primary" htmlType="submit" loading={loading}>
              注册
            </Button>
          </Form.Item>
          <div style={{ textAlign: 'center', marginTop: 16 }}>
            已有账号？ <Link to="/login">立即登录</Link>
          </div>
        </Form>
      </Card>
    </div>
  );
};

export default Register;