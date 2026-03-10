import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchMessages, sendMessage } from '../../redux/chatSlice';
import { useLocation, useNavigate } from 'react-router-dom';
import { Layout, Input, Button, List, message, Avatar } from 'antd';
import { SendOutlined } from '@ant-design/icons';

const { Content, Footer } = Layout;
const { TextArea } = Input;

const Chat = () => {
  const location = useLocation();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useSelector(state => state.auth);
  const { conversations, currentChatId, loading } = useSelector(state => state.chat);
  const [message, setMessage] = useState('');
  const [merchantId, setMerchantId] = useState(null);
  const [merchantName, setMerchantName] = useState('');

  // 从URL参数获取商家信息
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const id = params.get('merchantId');
    const name = params.get('merchantName');
    if (id && name) {
      setMerchantId(Number(id));
      setMerchantName(name);
    } else {
      message.error('缺少商家信息');
      navigate('/');
    }
  }, [location.search, navigate]);

  // 加载聊天记录
  useEffect(() => {
    if (user && merchantId) {
      dispatch(fetchMessages({ userId: user.id, merchantId }));
    }
  }, [dispatch, user, merchantId]);

  // 处理发送消息
  const handleSend = async () => {
    if (!message.trim()) return;
    if (!user || !merchantId) return;

    try {
      const chatId = `${Math.min(user.id, merchantId)}-${Math.max(user.id, merchantId)}`;
      await dispatch(sendMessage({
        chatId,
        senderId: user.id,
        receiverId: merchantId,
        content: message.trim()
      })).unwrap();
      setMessage('');
    } catch (error) {
      message.error('发送消息失败');
    }
  };

  // 处理回车发送
  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  // 获取当前聊天记录
  const currentMessages = currentChatId ? conversations[currentChatId] : [];

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Content style={{ padding: '24px' }}>
        <div style={{ background: 'white', padding: '24px', borderRadius: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)', height: '70vh', display: 'flex', flexDirection: 'column' }}>
          <div style={{ marginBottom: '24px', fontSize: '18px', fontWeight: 'bold' }}>与 {merchantName} 聊天</div>
          <div style={{ flex: 1, overflowY: 'auto', marginBottom: '16px' }}>
            {loading ? (
              <div style={{ textAlign: 'center', padding: '24px' }}>加载中...</div>
            ) : (
              <List
                dataSource={currentMessages}
                renderItem={item => (
                  <List.Item style={{ flexDirection: item.senderId === user?.id ? 'row-reverse' : 'row' }}>
                    <List.Item.Meta
                      avatar={<Avatar>{item.senderId === user?.id ? user.username.charAt(0) : merchantName.charAt(0)}</Avatar>}
                      title={item.senderId === user?.id ? user.username : merchantName}
                      description={
                        <div style={{
                          background: item.senderId === user?.id ? '#e6f7ff' : '#f0f0f0',
                          padding: '8px 12px',
                          borderRadius: '16px',
                          maxWidth: '70%'
                        }}>
                          {item.content}
                        </div>
                      }
                    />
                  </List.Item>
                )}
              />
            )}
          </div>
          <div style={{ display: 'flex', gap: '8px' }}>
            <TextArea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="输入消息..."
              style={{ flex: 1, resize: 'none' }}
              rows={3}
            />
            <Button type="primary" icon={<SendOutlined />} onClick={handleSend} style={{ alignSelf: 'flex-end' }}>
              发送
            </Button>
          </div>
        </div>
      </Content>
      <Footer style={{ textAlign: 'center' }}>
        情趣内衣采销平台 ©{new Date().getFullYear()} 版权所有
      </Footer>
    </Layout>
  );
};

export default Chat;