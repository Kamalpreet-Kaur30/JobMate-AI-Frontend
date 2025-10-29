import React, { useState } from "react";
import styled from "styled-components";
import { motion } from "framer-motion";
import { Mic, Send } from "lucide-react"; // for icons

// ===== STYLES =====
const Container = styled.div`
  min-height: 100vh;
  background: linear-gradient(135deg, #1f1c2c, #928dab);
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 2rem;
  color: #fff;
`;

const Heading = styled(motion.h1)`
  font-size: 2.5rem;
  background: linear-gradient(90deg, #00f260, #0575e6);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  margin-bottom: 2rem;
  text-align: center;
`;

const Card = styled(motion.div)`
  background: rgba(255, 255, 255, 0.08);
  border-radius: 20px;
  padding: 2rem;
  width: 100%;
  max-width: 700px;
  backdrop-filter: blur(10px);
  box-shadow: 0px 8px 25px rgba(0, 0, 0, 0.4);
`;

const Input = styled.input`
  width: 100%;
  padding: 12px 16px;
  border-radius: 10px;
  border: none;
  margin-bottom: 1rem;
  font-size: 1rem;
`;

const FileInput = styled.input`
  margin-bottom: 1rem;
  color: #fff;
`;

const NeonButton = styled(motion.button)`
  background: linear-gradient(90deg, #ff00cc, #333399);
  border: none;
  padding: 12px 20px;
  border-radius: 50px;
  color: white;
  font-size: 1rem;
  cursor: pointer;
  margin: 0.5rem;
  transition: all 0.3s ease-in-out;

  &:hover {
    box-shadow: 0 0 15px #ff00cc, 0 0 25px #333399;
  }
`;

const ChatBox = styled.div`
  margin-top: 1.5rem;
  padding: 1rem;
  background: rgba(255, 255, 255, 0.05);
  border-radius: 10px;
  height: 200px;
  overflow-y: auto;
`;

const ChatMessage = styled.p`
  margin: 0.5rem 0;
`;

const MicButton = styled(motion.button)`
  background: #ff0080;
  border: none;
  border-radius: 50%;
  width: 60px;
  height: 60px;
  display: flex;
  justify-content: center;
  align-items: center;
  cursor: pointer;
  margin-top: 1rem;
  color: #fff;
  font-size: 1.5rem;

  &:hover {
    box-shadow: 0 0 20px #ff0080;
  }
`;

// ===== MAIN COMPONENT =====
export default function MockInterviewTool() {
  const [jobRole, setJobRole] = useState("");
  const [resume, setResume] = useState(null);
  const [messages, setMessages] = useState([
    { sender: "AI", text: "Welcome! Please provide job role & upload resume to start." },
  ]);
  const [listening, setListening] = useState(false);

  // Speech Recognition
  const handleMicClick = () => {
    if (!("webkitSpeechRecognition" in window)) {
      alert("Your browser does not support speech recognition.");
      return;
    }

    const recognition = new window.webkitSpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.lang = "en-US";

    recognition.start();
    setListening(true);

    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      setMessages((prev) => [...prev, { sender: "User", text: transcript }]);
      setListening(false);
    };

    recognition.onerror = () => {
      setListening(false);
    };
  };

  const handleChatSubmit = (e) => {
    e.preventDefault();
    const input = e.target.elements.chat.value;
    if (!input) return;

    setMessages((prev) => [...prev, { sender: "User", text: input }]);
    e.target.reset();
  };

  return (
    <Container>
      <Heading initial={{ opacity: 0, y: -30 }} animate={{ opacity: 1, y: 0 }}>
        🎤 Mock Interview Tool
      </Heading>

      <Card initial={{ scale: 0.9 }} animate={{ scale: 1 }}>
        <Input
          placeholder="Enter Job Role / Description"
          value={jobRole}
          onChange={(e) => setJobRole(e.target.value)}
        />
        <FileInput type="file" onChange={(e) => setResume(e.target.files[0])} />

        <NeonButton whileTap={{ scale: 0.9 }}>Start Chat Interview</NeonButton>
        <NeonButton whileTap={{ scale: 0.9 }}>Start Voice Interview</NeonButton>

        <ChatBox>
          {messages.map((msg, i) => (
            <ChatMessage key={i}>
              <b>{msg.sender}:</b> {msg.text}
            </ChatMessage>
          ))}
        </ChatBox>

        {/* Chat Input */}
        <form onSubmit={handleChatSubmit} style={{ display: "flex", marginTop: "1rem" }}>
          <Input type="text" name="chat" placeholder="Type your answer..." />
          <NeonButton type="submit" whileTap={{ scale: 0.9 }}>
            <Send size={20} />
          </NeonButton>
        </form>

        {/* Mic Button */}
        <MicButton whileTap={{ scale: 0.8 }} onClick={handleMicClick}>
          <Mic size={28} />
        </MicButton>
        {listening && <p style={{ color: "#ff80bf", marginTop: "0.5rem" }}>Listening...</p>}
      </Card>
    </Container>
  );
}
