import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getOrders, updateOrderStatus } from '../../redux/orderSlice';
import { Button, Layout, Card, Typography, List, message, Tag } from 'antd';
import { Link } from 'react-router-dom';

const { Header, Content } = Layout;
const { Title, Text } = Typography;

const Order = () => {
  const dispatch = useDispatch();
  const { orders, loading } = useSelector(state => state.order);

  useEffect(() => {
    dispatch(getOrders());
  }, [dispatch]);

  const handleUpdateStatus = async (orderId, status) => {
    try {
      await dispatch(updateOrderStatus({ orderId, status })).unwrap();
      message.success('订单状态更新成功');
    } catch (err) {
      message.error(err || '订单状态更新失败');
    }
  };

  const getStatusTag = (status) => {
    switch (status) {
      case 'pending':
        return <Tag color="orange">待处理</Tag>;
      case 'completed':
        return <Tag color="green">已完成</Tag>;
      case 'cancelled':
        return <Tag color="red">已取消</Tag>;
      default:
        return <Tag>{status}</Tag>;
    }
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
          </div>
        </div>
      </Header>
      <Content className="container">
        <Title level={2}>订单列表</Title>
        <Card className="order-list">
          <List
            dataSource={orders}
            renderItem={order => (
              <List.Item className="order-item">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}>
                  <div>
                    <Text strong>{order.productName}</Text>
                    <div style={{ marginTop: 8 }}>
                      <Text>价格：¥{order.price}</Text>
                      <Text style={{ marginLeft: 20 }}>数量：{order.quantity}</Text>
                      <Text style={{ marginLeft: 20 }}>总价：¥{order.totalAmount}</Text>
                    </div>
                    <div style={{ marginTop: 8 }}>
                      <Text>商家：{order.merchantName}</Text>
                      <Text style={{ marginLeft: 20 }}>创建时间：{new Date(order.createdAt).toLocaleString()}</Text>
                    </div>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 12 }}>
                    {getStatusTag(order.status)}
                    {order.status === 'pending' && (
                      <div style={{ display: 'flex', gap: 8 }}>
                        <Button size="small" type="primary" onClick={() => handleUpdateStatus(order.id, 'completed')}>
                          完成订单
                        </Button>
                        <Button size="small" onClick={() => handleUpdateStatus(order.id, 'cancelled')}>
                          取消订单
                        </Button>
                      </div>
                    )}
                  </div>
                </div>
              </List.Item>
            )}
          />
        </Card>
      </Content>
    </Layout>
  );
};

export default Order;