import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, useNavigate } from "react-router-dom";
import { Container, TextField, Button, Typography, Card, CardContent } from "@mui/material";
import StatisticsPage from "./StatisticsPage";
import RedirectPage from "./RedirectPage";

function Home({ shortened, setShortened }) {
  const [url, setUrl] = useState("");
  const navigate = useNavigate();

  const handleShorten = () => {
    if (!url) return;

    const short = "https://short.ly/" + Math.random().toString(36).substring(7);
    const now = new Date();
    const expiry = new Date();
    expiry.setDate(now.getDate() + 7); // 7-day expiry

    setShortened([
      ...shortened,
      { original: url, short, createdAt: now, expiry, clicks: 0 },
    ]);
    setUrl("");
  };

  return (
    <Container>
      <Typography variant="h4" gutterBottom>
        🔗 URL Shortener
      </Typography>

      <TextField
        label="Enter URL"
        fullWidth
        value={url}
        onChange={(e) => setUrl(e.target.value)}
        sx={{ marginBottom: 2 }}
      />

      <Button variant="contained" color="primary" onClick={handleShorten}>
        Shorten
      </Button>

      <Button
        variant="outlined"
        sx={{ marginLeft: 2 }}
        onClick={() => navigate("/stats")}
      >
        View Statistics
      </Button>

      {shortened.length > 0 && (
        <Card sx={{ marginTop: 3 }}>
          <CardContent>
            <Typography variant="h6">Your Shortened URLs</Typography>
            {shortened.map((url, index) => (
              <Typography key={index}>
                {url.original} ➝{" "}
                <a
                  href={url.original}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => {
                    const updated = [...shortened];
                    updated[index].clicks += 1;
                    setShortened(updated);
                  }}
                >
                  {url.short}
                </a>
              </Typography>
            ))}
          </CardContent>
        </Card>
      )}
    </Container>
  );
}

function App() {
  const [shortened, setShortened] = useState([]);

  return (
    <Router>
      <Routes>
        <Route
          path="/"
          element={<Home shortened={shortened} setShortened={setShortened} />}
        />
        <Route path="/stats" element={<StatisticsPage shortened={shortened} />} />
         <Route path="/s/:code" element={<RedirectPage shortened={shortened} setShortened={setShortened} />} />
      </Routes>
    </Router>
  );
}

export default App;
