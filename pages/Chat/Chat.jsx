import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getChats, sendMessage, setCurrentChat } from '../../redux/chatSlice';
import { Button, Layout, Card, Typography, Input, List, message } from 'antd';
import { Link } from 'react-router-dom';

const { Header, Content } = Layout;
const { Title, Text } = Typography;
const { TextArea } = Input;

const Chat = () => {
  const dispatch = useDispatch();
  const { chats, currentChat, loading } = useSelector(state => state.chat);
  const [messageText, setMessageText] = useState('');

  useEffect(() => {
    dispatch(getChats());
  }, [dispatch]);

  const handleSendMessage = async () => {
    if (!messageText.trim() || !currentChat) return;

    try {
      await dispatch(sendMessage({
        chatId: currentChat.id,
        message: {
          sender: 'consumer',
          content: messageText
        }
      })).unwrap();
      setMessageText('');
    } catch (err) {
      message.error(err || '发送消息失败');
    }
  };

  const handleSelectChat = (chat) => {
    dispatch(setCurrentChat(chat));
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
              <Link to="/order" style={{ color: 'white' }}>订单</Link>
            </Button>
          </div>
        </div>
      </Header>
      <Content className="container">
        <Title level={2}>消息中心</Title>
        <div className="chat-container">
          <div className="chat-sidebar">
            <List
              dataSource={chats}
              renderItem={chat => (
                <List.Item
                  onClick={() => handleSelectChat(chat)}
                  style={{
                    cursor: 'pointer',
                    backgroundColor: currentChat?.id === chat.id ? '#f0f0f0' : 'transparent'
                  }}
                >
                  <List.Item.Meta
                    title={chat.merchantName}
                    description={`最后消息: ${chat.messages.length > 0 ? chat.messages[chat.messages.length - 1].content : '暂无消息'}`}
                  />
                </List.Item>
              )}
            />
          </div>
          <div className="chat-main">
            {currentChat ? (
              <>
                <div className="chat-header">
                  <Title level={4}>{currentChat.merchantName}</Title>
                </div>
                <div className="chat-messages">
                  <List
                    dataSource={currentChat.messages}
                    renderItem={message => (
                      <List.Item>
                        <div style={{
                          maxWidth: '70%',
                          padding: '10px',
                          borderRadius: '8px',
                          backgroundColor: message.sender === 'consumer' ? '#e6f7ff' : '#f0f0f0',
                          alignSelf: message.sender === 'consumer' ? 'flex-end' : 'flex-start',
                          marginLeft: message.sender === 'consumer' ? 'auto' : '0'
                        }}>
                          <Text>{message.content}</Text>
                          <div style={{ fontSize: '12px', color: '#999', marginTop: '4px' }}>
                            {new Date(message.timestamp).toLocaleTimeString()}
                          </div>
                        </div>
                      </List.Item>
                    )}
                  />
                </div>
                <div className="chat-input">
                  <TextArea
                    value={messageText}
                    onChange={(e) => setMessageText(e.target.value)}
                    placeholder="输入消息..."
                    rows={2}
                  />
                  <Button type="primary" onClick={handleSendMessage}>
                    发送
                  </Button>
                </div>
              </>
            ) : (
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
                <Text>请选择一个聊天</Text>
              </div>
            )}
          </div>
        </div>
      </Content>
    </Layout>
  );
};

export default Chat;