import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProducts } from '../../redux/productSlice';
import { logout } from '../../redux/authSlice';
import { Link, useNavigate } from 'react-router-dom';
import { Layout, Menu, Card, Button, Input, Row, Col, message, Tabs } from 'antd';
import { SearchOutlined, ShoppingCartOutlined, UserOutlined, LogoutOutlined, MessageOutlined } from '@ant-design/icons';

const { Header, Content, Footer } = Layout;
const { Search } = Input;
const { TabPane } = Tabs;

const Home = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { products, loading } = useSelector(state => state.product);
  const { user } = useSelector(state => state.auth);

  // 分类商品
  const [finishedProducts, setFinishedProducts] = useState([]);
  const [materials, setMaterials] = useState([]);
  const [processingServices, setProcessingServices] = useState([]);

  // 加载商品列表
  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  // 分类商品
  useEffect(() => {
    // 模拟分类
    setFinishedProducts(products.filter(p => p.name.includes('内衣') || p.name.includes('睡衣')));
    setMaterials([
      { id: 1, name: '蕾丝面料', price: 50, description: '优质蕾丝，柔软舒适', merchantId: 3, merchantName: '面料供应商', stock: 500, images: [] },
      { id: 2, name: '丝质面料', price: 80, description: '高档丝质，手感顺滑', merchantId: 3, merchantName: '面料供应商', stock: 300, images: [] },
    ]);
    setProcessingServices([
      { id: 1, name: '情趣内衣定制', price: 299, description: '根据客户需求定制情趣内衣', merchantId: 4, merchantName: '加工工厂', stock: 100, images: [] },
      { id: 2, name: '批量加工', price: 199, description: '大批量情趣内衣加工服务', merchantId: 4, merchantName: '加工工厂', stock: 50, images: [] },
    ]);
  }, [products]);

  // 处理退出登录
  const handleLogout = async () => {
    try {
      await dispatch(logout()).unwrap();
      message.success('退出登录成功');
      navigate('/login');
    } catch (error) {
      message.error('退出登录失败');
    }
  };

  // 处理搜索
  const handleSearch = (value) => {
    console.log('搜索:', value);
    // 这里可以添加搜索逻辑
  };

  // 渲染商品卡片
  const renderProductCard = (product) => (
    <Col span={6} key={product.id}>
      <Card
        hoverable
        cover={
          <div style={{ height: 200, background: '#f0f0f0', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <span>商品图片</span>
          </div>
        }
        actions={[
          <Button key="view" type="primary" onClick={() => navigate(`/product/${product.id}`)}>
            查看详情
          </Button>,
          <Button key="chat" onClick={() => navigate(`/chat?merchantId=${product.merchantId}&merchantName=${product.merchantName}`)}>
            联系商家
          </Button>
        ]}
      >
        <Card.Meta
          title={product.name}
          description={
            <div>
              <p>价格: ¥{product.price}</p>
              <p>库存: {product.stock}</p>
              <p>商家: {product.merchantName}</p>
            </div>
          }
        />
      </Card>
    </Col>
  );

  return (
    <Layout className="layout" style={{ minHeight: '100vh' }}>
      <Header style={{ background: '#1890ff' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ color: 'white', fontSize: '18px', fontWeight: 'bold' }}>情趣内衣采销平台</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <Search placeholder="搜索商品" onSearch={handleSearch} style={{ width: 300, background: 'white' }} />
            <Menu mode="horizontal" theme="dark" style={{ background: 'transparent', border: 'none' }}>
              <Menu.Item key="chat" icon={<MessageOutlined />}>
                <Link to="/chat">聊天</Link>
              </Menu.Item>
              <Menu.Item key="order" icon={<ShoppingCartOutlined />}>
                <Link to="/order">订单</Link>
              </Menu.Item>
              {user?.role === 'merchant' && (
                <Menu.Item key="merchant" icon={<UserOutlined />}>
                  <Link to="/merchant">商家中心</Link>
                </Menu.Item>
              )}
              {user?.role === 'consumer' && (
                <Menu.Item key="consumer" icon={<UserOutlined />}>
                  <Link to="/consumer">个人中心</Link>
                </Menu.Item>
              )}
              <Menu.Item key="logout" icon={<LogoutOutlined />} onClick={handleLogout}>
                退出登录
              </Menu.Item>
            </Menu>
          </div>
        </div>
      </Header>
      <Content style={{ padding: '24px' }}>
        <div style={{ background: 'white', padding: '24px', borderRadius: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
          <h2 style={{ marginBottom: '24px' }}>商品分类</h2>
          <Tabs defaultActiveKey="finished" style={{ marginBottom: '24px' }}>
            <TabPane tab="成品内衣套装" key="finished">
              {loading ? (
                <div style={{ textAlign: 'center', padding: '48px' }}>加载中...</div>
              ) : (
                <Row gutter={[16, 16]}>
                  {finishedProducts.map(renderProductCard)}
                </Row>
              )}
            </TabPane>
            <TabPane tab="原材料" key="materials">
              <Row gutter={[16, 16]}>
                {materials.map(renderProductCard)}
              </Row>
            </TabPane>
            <TabPane tab="代加工" key="processing">
              <Row gutter={[16, 16]}>
                {processingServices.map(renderProductCard)}
              </Row>
            </TabPane>
          </Tabs>
        </div>
      </Content>
      <Footer style={{ textAlign: 'center' }}>
        情趣内衣采销平台 ©{new Date().getFullYear()} 版权所有
      </Footer>
    </Layout>
  );
};

export default Home;