import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { uploadProduct } from '../../redux/productSlice';
import { Button, Layout, Card, Typography, Form, Input, Select, Modal, message } from 'antd';
import { Link } from 'react-router-dom';

const { Header, Content } = Layout;
const { Title, Text } = Typography;

const Merchant = () => {
  const dispatch = useDispatch();
  const { loading } = useSelector(state => state.product);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [form] = Form.useForm();

  const handleUploadProduct = async (values) => {
    try {
      await dispatch(uploadProduct(values)).unwrap();
      message.success('产品上传成功');
      setIsModalVisible(false);
      form.resetFields();
    } catch (err) {
      message.error(err || '产品上传失败');
    }
  };

  const showModal = () => {
    setIsModalVisible(true);
  };

  const handleCancel = () => {
    setIsModalVisible(false);
    form.resetFields();
  };

  return (
    <Layout className="layout">
      <Header className="header">
        <div className="header-content">
          <div className="header-title">
            <Link to="/" style={{ color: 'white', textDecoration: 'none' }}>情趣内衣采销平台</Link>
          </div>
          <div style={{ display: 'flex', gap: 20 }}>
            <Button type="text" style={{ color: 'white' }}>
              <Link to="/" style={{ color: 'white' }}>首页</Link>
            </Button>
            <Button type="text" style={{ color: 'white' }}>
              <Link to="/chat" style={{ color: 'white' }}>消息</Link>
            </Button>
            <Button type="text" style={{ color: 'white' }}>
              <Link to="/order" style={{ color: 'white' }}>订单</Link>
            </Button>
          </div>
        </div>
      </Header>
      <Content className="container">
        <Title level={2}>商家中心</Title>
        <Card className="merchant-dashboard">
          <div style={{ marginBottom: 24 }}>
            <Button type="primary" onClick={showModal}>
              上传产品
            </Button>
          </div>
          <Title level={4}>产品管理</Title>
          <Text>产品管理功能正在开发中...</Text>
        </Card>

        <Modal
          title="上传产品"
          open={isModalVisible}
          onCancel={handleCancel}
          footer={null}
        >
          <Form
            form={form}
            layout="vertical"
            onFinish={handleUploadProduct}
          >
            <Form.Item
              name="name"
              label="产品名称"
              rules={[{ required: true, message: '请输入产品名称' }]}
            >
              <Input placeholder="请输入产品名称" />
            </Form.Item>
            <Form.Item
              name="price"
              label="价格"
              rules={[{ required: true, message: '请输入价格' }]}
            >
              <Input type="number" placeholder="请输入价格" />
            </Form.Item>
            <Form.Item
              name="category"
              label="分类"
              rules={[{ required: true, message: '请选择分类' }]}
            >
              <Select placeholder="请选择分类">
                <Select.Option value="finished">成品内衣套装</Select.Option>
                <Select.Option value="materials">原材料</Select.Option>
                <Select.Option value="processing">代加工服务</Select.Option>
              </Select>
            </Form.Item>
            <Form.Item
              name="description"
              label="产品描述"
              rules={[{ required: true, message: '请输入产品描述' }]}
            >
              <Input.TextArea rows={4} placeholder="请输入产品描述" />
            </Form.Item>
            <Form.Item>
              <Button type="primary" htmlType="submit" loading={loading}>
                上传
              </Button>
              <Button style={{ marginLeft: 8 }} onClick={handleCancel}>
                取消
              </Button>
            </Form.Item>
          </Form>
        </Modal>
      </Content>
    </Layout>
  );
};

export default Merchant;