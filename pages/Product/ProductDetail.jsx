import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getProductById } from '../../redux/productSlice';
import { createOrder } from '../../redux/orderSlice';
import { Button, Layout, Card, Typography, Form, Input, message, Row, Col } from 'antd';
import { useParams, Link, useNavigate } from 'react-router-dom';

const { Header, Content } = Layout;
const { Title, Text, Paragraph } = Typography;

const ProductDetail = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useSelector(state => state.auth);
  const { currentProduct, loading } = useSelector(state => state.product);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (id) {
      dispatch(getProductById(id));
    }
  }, [dispatch, id]);

  const handleOrder = async () => {
    try {
      await dispatch(createOrder({
        productId: currentProduct.id,
        productName: currentProduct.name,
        price: currentProduct.price,
        quantity: quantity,
        merchantId: currentProduct.merchantId,
        merchantName: currentProduct.merchantName
      })).unwrap();
      message.success('下单成功');
      navigate('/order');
    } catch (err) {
      message.error(err || '下单失败');
    }
  };

  if (loading) {
    return <div>加载中...</div>;
  }

  if (!currentProduct) {
    return <div>产品不存在</div>;
  }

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
        <Card>
          <Row gutter={[24, 24]}>
            <Col xs={24} md={8}>
              <div className="product-image" style={{ height: 300 }}>
                <Text>产品图片</Text>
              </div>
            </Col>
            <Col xs={24} md={16}>
              <Title level={3}>{currentProduct.name}</Title>
              <Paragraph>{currentProduct.description}</Paragraph>
              <div className="product-price" style={{ fontSize: 24, margin: '20px 0' }}>
                ¥{currentProduct.price}
              </div>
              <Form layout="inline">
                <Form.Item label="数量">
                  <Input
                    type="number"
                    min={1}
                    value={quantity}
                    onChange={(e) => setQuantity(Number(e.target.value))}
                    style={{ width: 100 }}
                  />
                </Form.Item>
                <Form.Item>
                  <Button type="primary" size="large" onClick={handleOrder}>
                    立即下单
                  </Button>
                </Form.Item>
                <Form.Item>
                  <Button size="large">
                    <Link to="/chat">联系商家</Link>
                  </Button>
                </Form.Item>
              </Form>
              <div style={{ marginTop: 20 }}>
                <Text strong>商家：</Text>{currentProduct.merchantName}
              </div>
            </Col>
          </Row>
        </Card>
      </Content>
    </Layout>
  );
};

export default ProductDetail;