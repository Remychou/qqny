import React from 'react';
import { useSelector } from 'react-redux';
import { Button, Layout, Card, Typography } from 'antd';
import { Link } from 'react-router-dom';

const { Header, Content } = Layout;
const { Title, Text } = Typography;

const Consumer = () => {
  const { user } = useSelector(state => state.auth);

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
        <Title level={2}>个人中心</Title>
        <Card className="consumer-dashboard">
          <Title level={4}>用户信息</Title>
          <div style={{ marginBottom: 24 }}>
            <Text strong>用户名：</Text>{user?.username}
          </div>
          <div style={{ marginBottom: 24 }}>
            <Text strong>角色：</Text>{user?.role === 'consumer' ? '消费者' : '商家'}
          </div>
          <Title level={4}>个人设置</Title>
          <Text>个人设置功能正在开发中...</Text>
        </Card>
      </Content>
    </Layout>
  );
};

export default Consumer;