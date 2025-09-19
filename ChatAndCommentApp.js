import React, { useState, useRef, useEffect } from 'react';
import { 
  View, 
  Text, 
  TextInput, 
  TouchableOpacity, 
  FlatList, 
  StyleSheet, 
  KeyboardAvoidingView, 
  Platform,
  ScrollView,
  SectionList,
  Modal,
  TouchableWithoutFeedback,
  Keyboard
} from 'react-native';

const ChatAndCommentApp = () => {
  const [activeTab, setActiveTab] = useState('chat'); // 'chat' or 'comments'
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
      text: 'Hi Ara my love!', 
      user: 'James', 
      timestamp: '2 hours ago',
      likes: 3
    },
    { 
      id: '2', 
      text: 'Hilom Jing tala tskkk!', 
      user: 'Ara', 
      timestamp: '1 hour ago',
      likes: 5
    },
  ]);
  const [inputText, setInputText] = useState('');
  const [newComment, setNewComment] = useState('');
  const flatListRef = useRef(null);
  const [isKeyboardVisible, setKeyboardVisible] = useState(false);

  // Keyboard visibility handler
  useEffect(() => {
    const keyboardDidShowListener = Keyboard.addListener(
      'keyboardDidShow',
      () => setKeyboardVisible(true)
    );
    const keyboardDidHideListener = Keyboard.addListener(
      'keyboardDidHide',
      () => setKeyboardVisible(false)
    );

    return () => {
      keyboardDidShowListener.remove();
      keyboardDidHideListener.remove();
    };
  }, []);

  // Auto-scroll to bottom when new messages are added
  useEffect(() => {
    if (messages.length > 0 && activeTab === 'chat') {
      setTimeout(() => {
        flatListRef.current?.scrollToEnd({ animated: true });
      }, 100);
    }
  }, [messages, activeTab]);

  // Simple bot responses
  const getBotResponse = (userMessage) => {
    const lowerCaseMessage = userMessage.toLowerCase();
    
    if (lowerCaseMessage.includes('hello') || lowerCaseMessage.includes('hi')) {
      return 'Hello there! How can I assist you today?';
    } else if (lowerCaseMessage.includes('help')) {
      return 'I can help you with general information, answer questions, or just chat! What would you like to know?';
    } else if (lowerCaseMessage.includes('thank')) {
      return "You're welcome! Is there anything else I can help with?";
    } else if (lowerCaseMessage.includes('bye') || lowerCaseMessage.includes('goodbye')) {
      return 'Goodbye! Have a wonderful day! 😊';
    } else if (lowerCaseMessage.includes('comment') || lowerCaseMessage.includes('comments')) {
      return 'You can switch to the comments tab to see what others are saying! Just tap on the "Comments" button above.';
    } else if (lowerCaseMessage.includes('name')) {
      return 'I\'m your friendly chatbot! You can call me ChatBuddy.';
    } else if (lowerCaseMessage.includes('weather')) {
      return 'I don\'t have access to real-time weather data, but I hope it\'s beautiful wherever you are!';
    } else {
      return "That's interesting! I'm still learning, but I'd love to chat more about that. Could you tell me more?";
    }
  };

  const handleSendMessage = () => {
    if (inputText.trim() === '') return;

    // Add user message
    const userMessage = {
      id: Date.now().toString(),
      text: inputText,
      sender: 'user',
      timestamp: new Date().toLocaleTimeString()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputText('');

    // Simulate bot thinking and response
    setTimeout(() => {
      const botResponse = {
        id: (Date.now() + 1).toString(),
        text: getBotResponse(inputText),
        sender: 'bot',
        timestamp: new Date().toLocaleTimeString()
      };
      setMessages(prev => [...prev, botResponse]);
    }, 800);
  };

  const handleAddComment = () => {
    if (newComment.trim() === '') return;

    const comment = {
      id: Date.now().toString(),
      text: newComment,
      user: 'You', // In real app, use actual user data
      timestamp: 'Just now',
      likes: 0
    };

    setComments(prev => [comment, ...prev]);
    setNewComment('');
    Keyboard.dismiss();
  };

  const handleLikeComment = (commentId) => {
    setComments(prev => 
      prev.map(comment => 
        comment.id === commentId 
          ? { ...comment, likes: comment.likes + 1 }
          : comment
      )
    );
  };

  const renderMessage = ({ item }) => (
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
      <Text style={styles.timestamp}>
        {item.timestamp}
      </Text>
    </View>
  );

  const renderComment = ({ item }) => (
    <View style={styles.commentCard}>
      <View style={styles.commentHeader}>
        <Text style/>
