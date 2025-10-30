import React, { useState, useRef } from 'react';
import { 
  View, 
  Text, 
  TextInput, 
  TouchableOpacity, 
  FlatList, 
  StyleSheet, 
  KeyboardAvoidingView, 
  Keyboard, 
  Image, 
  Platform,
  ScrollView
} from 'react-native';

// 🖼️ Import your local images from assets folder
import senderImg from './assets/profilepic1.jpg';
import profileImg from './assets/profilepic2.jpeg';

const ChatHead = () => {
  const [activeTab, setActiveTab] = useState('chat');
  const [messages, setMessages] = useState([
    { 
      id: '1', 
      text: 'Love nagkaon na ikaw?', 
      sender: 'bot',
      timestamp: new Date().toLocaleTimeString()
    }
  ]);

  const [comments, setComments] = useState([
    { 
      id: '1', 
      text: 'Wala pa', 
      user: 'Shael', 
      timestamp: '2 hours ago',
      likes: 3,
      image: './assets/profilepuc1.jpg'
    },
    { 
      id: '2', 
      text: 'Amping ka pirme palangga', 
      user: 'Warfy', 
      timestamp: '1 hour ago',
      likes: 5,
      image: './assets/profilepic2.jpeg'
    },
  ]);

  const [inputText, setInputText] = useState('');
  const [newComment, setNewComment] = useState('');
  const flatListRef = useRef(null);

  // 📩 Send Message
  const handleSendMessage = () => {
    if (inputText.trim() === '') return;

    const userMessage = {
      id: Date.now().toString(),
      text: inputText,
      sender: 'user',
      timestamp: new Date().toLocaleTimeString()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputText('');

    // Simulate bot reply
    setTimeout(() => {
      const botResponse = {
        id: (Date.now() + 1).toString(),
        text: "Sge love mwah 😘",
        sender: 'bot',
        timestamp: new Date().toLocaleTimeString()
      };
      setMessages(prev => [...prev, botResponse]);
    }, 800);
  };

  // 💬 Add Comment
  const handleAddComment = () => {
    if (newComment.trim() === '') return;

    const comment = {
      id: Date.now().toString(),
      text: newComment,
      user: 'You',
      timestamp: 'Just now',
      likes: 0,
      image: Image.resolveAssetSource(profileImg).uri // ✅ Local asset
    };

    setComments(prev => [comment, ...prev]);
    setNewComment('');
    Keyboard.dismiss();
  };

  // 👍 Like a Comment
  const handleLikeComment = (id) => {
    setComments(prev =>
      prev.map(item =>
        item.id === id ? { ...item, likes: item.likes + 1 } : item
      )
    );
  };

  // 💌 Render Chat Message
  const renderMessage = ({ item }) => (
    <View style={[
      styles.messageRow,
      item.sender === 'user' ? styles.userRow : styles.botRow
    ]}>
      {item.sender === 'bot' && (
        <Image source={senderImg} style={styles.avatar} />
      )}

      <View style={[
        styles.messageBubble,
        item.sender === 'user' ? styles.userBubble : styles.botBubble
      ]}>
        <Text style={[
          styles.messageText,
          item.sender === 'user' ? styles.userMessageText : styles.botMessageText
        ]}>
          {item.text}
        </Text>
        <Text style={styles.timestamp}>{item.timestamp}</Text>
      </View>

      {item.sender === 'user' && (
        <Image source={profileImg} style={styles.avatar} />
      )}
    </View>
  );

  // 💭 Render Comment Section
  const renderComment = ({ item }) => (
    <View style={styles.commentCard}>
      <View style={styles.commentHeader}>
        <Image 
          source={{ uri: `https://i.pravatar.cc/150?u=${item.user}` }}
          style={styles.avatar}
        />
        <View style={{ flex: 1, marginLeft: 8 }}>
          <Text style={styles.userName}>{item.user}</Text>
          <Text style={styles.timestamp}>{item.timestamp}</Text>
        </View>
        <TouchableOpacity onPress={() => handleLikeComment(item.id)}>
          <Text style={styles.likeText}>👍 {item.likes}</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.commentText}>{item.text}</Text>

      {item.image && (
        <Image 
          source={{ uri: item.image }}
          style={styles.commentImage}
        />
      )}
    </View>
  );

  return (
    <View style={styles.container}>
      {/* Header Tabs */}
      <View style={styles.header}>
        <TouchableOpacity 
          style={[styles.tab, activeTab === 'chat' && styles.activeTab]}
          onPress={() => setActiveTab('chat')}
        >
          <Text style={[styles.tabText, activeTab === 'chat' && styles.activeTabText]}>💬 Chat</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={[styles.tab, activeTab === 'comments' && styles.activeTab]}
          onPress={() => setActiveTab('comments')}
        >
          <Text style={[styles.tabText, activeTab === 'comments' && styles.activeTabText]}>💭 Comments</Text>
        </TouchableOpacity>
      </View>

      {activeTab === 'chat' ? (
        <>
          <FlatList
            ref={flatListRef}
            data={messages}
            renderItem={renderMessage}
            k
