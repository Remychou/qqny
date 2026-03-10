import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getProducts } from '../../redux/productSlice';
import { logout } from '../../redux/authSlice';
import { Button, Layout, Menu, Card, Typography, Row, Col, message } from 'antd';
import { Link, useNavigate } from 'react-router-dom';

const { Header, Content } = Layout;
const { Title, Text } = Typography;

const Home = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useSelector(state => state.auth);
  const { products, loading } = useSelector(state => state.product);
  const [activeCategory, setActiveCategory] = useState('all');

  useEffect(() => {
    dispatch(getProducts());
  }, [dispatch]);

  const handleLogout = async () => {
    try {
      await dispatch(logout()).unwrap();
      message.success('退出成功');
      navigate('/login');
    } catch (err) {
      message.error(err || '退出失败');
    }
  };

  const filteredProducts = activeCategory === 'all'
    ? products
    : products.filter(product => product.category === activeCategory);

  const categories = [
    { key: 'all', label: '全部商品' },
    { key: 'finished', label: '成品内衣套装' },
    { key: 'materials', label: '原材料' },
    { key: 'processing', label: '代加工服务' }
  ];

  return (
    <Layout className="layout">
      <Header className="header">
        <div className="header-content">
          <div className="header-title">情趣内衣采销平台</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
            <Menu
              mode="horizontal"
              selectedKeys={[activeCategory]}
              onSelect={({ key }) => setActiveCategory(key)}
              style={{ backgroundColor: 'transparent', border: 'none' }}
              items={categories.map(category => ({
                key: category.key,
                label: category.label
              }))}
            />
            <Menu
              mode="horizontal"
              style={{ backgroundColor: 'transparent', border: 'none' }}
              items={[
                { key: 'chat', label: <Link to="/chat">消息</Link> },
                { key: 'order', label: <Link to="/order">订单</Link> },
                user?.role === 'merchant' && { key: 'merchant', label: <Link to="/merchant">商家中心</Link> },
                user?.role === 'consumer' && { key: 'consumer', label: <Link to="/consumer">个人中心</Link> },
                { key: 'logout', label: <Button type="text" onClick={handleLogout} style={{ color: 'white' }}>退出</Button> }
              ].filter(Boolean)}
            />
          </div>
        </div>
      </Header>
      <Content className="container">
        <Title level={2} style={{ marginBottom: 24 }}>产品列表</Title>
        <Row gutter={[16, 16]}>
          {filteredProducts.map(product => (
            <Col xs={24} sm={12} md={8} key={product.id}>
              <Card hoverable className="product-card">
                <div className="product-image">
                  <Text>产品图片</Text>
                </div>
                <Card.Meta
                  title={<Link to={`/product/${product.id}`}>{product.name}</Link>}
                  description={product.description}
                />
                <div className="product-price">¥{product.price}</div>
                <div className="product-actions">
                  <Button type="primary" size="small">
                    <Link to={`/product/${product.id}`} style={{ color: 'white' }}>查看详情</Link>
                  </Button>
                  <Button size="small">
                    <Link to="/chat">联系商家</Link>
                  </Button>
                </div>
              </Card>
            </Col>
          ))}
        </Row>
      </Content>
    </Layout>
  );
};

export default Home;