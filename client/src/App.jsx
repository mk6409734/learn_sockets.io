import React from "react";
import { useEffect, useState } from "react";
import { io } from "socket.io-client";
import {
  Box,
  Button,
  Container,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import { useMemo } from "react";

const App = () => {
  const [message, setMessage] = useState("");
  const [room, setRoom] = useState("");
  const [socketid, setSocketId] = useState("");
  const [joinRoom, setJoinRoom] = useState("");
  const [messages, setMessages] = useState([]);

  const socket = useMemo(
    () =>
      io("http://localhost:3000", {
        withCredentials: true,
      }),
    []
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    socket.emit("message", { message, room });
    setMessage("");
    // console.log(message);
  };

  const joinRoomHandler = (e) => {
    e.preventDefault();
    socket.emit("join Room", joinRoom);
    setJoinRoom("");
  };

  useEffect(() => {
    socket.on("connect", () => {
      setSocketId(socket.id);
      console.log("connected", socket.id);
    });
    socket.on("receive-message", (data) => {
      console.log(data);
      setMessages((messages) => [...messages, data]);
    });
    socket.on("Welcome", (s) => {
      console.log(s);
    });

    return () => {
      socket.disconnect();
    };
  }, []);

  return (
    <Container maxWidth="sm">
      <Box sx={{ height: 100 }} />
      <Typography variant="h3" component="div" gutterBottom>
        welcome to socket.io
      </Typography>
      <Typography variant="h6" component="div" gutterBottom>
        {socketid}
      </Typography>

      <form onSubmit={joinRoomHandler}>
        <Typography variant="h6">Join Room</Typography>
        <TextField
          value={joinRoom}
          onChange={(e) => setJoinRoom(e.target.value)}
          id="outlined-basic"
          label="join room"
          variant="outlined"
        />
        <Button type="submit" variant="contained" color="primary">
          Join
        </Button>
      </form>

      <form onSubmit={handleSubmit}>
        <TextField
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          id="outlined-basic"
          label="Message"
          variant="outlined"
        />
        <TextField
          value={room}
          onChange={(e) => setRoom(e.target.value)}
          id="outlined-basic"
          label="Room"
          variant="outlined"
        />

        <Button type="submit" variant="contained" color="primary">
          Send
        </Button>
      </form>
      <br />
      <Stack>
        {messages.map((curEle, index) => (
          <Typography key={index} variant="h6" component="div" gutterBottom>
            {curEle}
          </Typography>
        ))}
      </Stack>
    </Container>
  );
};

export default App;
