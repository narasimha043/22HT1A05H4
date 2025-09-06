import React, { useState } from "react";
import { TextField, Button, Grid, Card, CardContent, Typography, Alert } from "@mui/material";
import { generateShortcode } from "../utils/shortcode";
import { isValidUrl, isValidShortcode } from "../utils/validators";
import { saveNewShortLink, readStore } from "../api/storage";
import { audit } from "../api/loggingMiddleware";

export default function HomePage() {
  const [rows, setRows] = useState([{ url: "", validity: "", shortcode: "" }]);
  const [error, setError] = useState("");
  const [results, setResults] = useState([]);

  const addRow = () => {
    if (rows.length < 5) {
      setRows([...rows, { url: "", validity: "", shortcode: "" }]);
    }
  };

  const handleChange = (index, field, value) => {
    const copy = [...rows];
    copy[index][field] = value;
    setRows(copy);
  };

  const handleSubmit = () => {
    setError("");
    const output = [];
    for (let row of rows) {
      const { url, validity, shortcode } = row;
      if (!isValidUrl(url)) {
        setError("Invalid URL format");
        audit("validation_error", { url });
        return;
      }
      let code = shortcode ? shortcode : generateShortcode();
      if (shortcode && !isValidShortcode(shortcode)) {
        setError("Shortcode must be 3–20 alphanumeric characters");
        return;
      }
      const store = readStore();
      if (store.urls[code]) {
        setError(`Shortcode ${code} already exists`);
        audit("shortcode_collision", { code });
        return;
      }

      const createdAt = Date.now();
      const expiresAt =
        createdAt + ((validity ? parseInt(validity) : 30) * 60 * 1000);

      const obj = {
        shortcode: code,
        original: url,
        createdAt,
        expiresAt,
        clicks: 0,
        clickEvents: []
      };

      saveNewShortLink(obj);
      audit("create_success", { shortcode: code, original: url });
      output.push(obj);
    }
    setResults(output);
  };

  return (
    <Grid container spacing={2} justifyContent="center" sx={{ mt: 4 }}>
      <Grid item xs={10} md={8}>
        <Card>
          <CardContent>
            <Typography variant="h5" gutterBottom>
              URL Shortener
            </Typography>
            {rows.map((row, i) => (
              <Grid container spacing={2} key={i} sx={{ mb: 1 }}>
                <Grid item xs={12} md={6}>
                  <TextField
                    fullWidth
                    label="Original URL"
                    value={row.url}
                    onChange={(e) => handleChange(i, "url", e.target.value)}
                  />
                </Grid>
                <Grid item xs={12} md={3}>
                  <TextField
                    fullWidth
                    label="Validity (minutes)"
                    value={row.validity}
                    onChange={(e) =>
                      handleChange(i, "validity", e.target.value)
                    }
                  />
                </Grid>
                <Grid item xs={12} md={3}>
                  <TextField
                    fullWidth
                    label="Custom Shortcode (optional)"
                    value={row.shortcode}
                    onChange={(e) =>
                      handleChange(i, "shortcode", e.target.value)
                    }
                  />
                </Grid>
              </Grid>
            ))}
            <Button onClick={addRow} sx={{ mt: 1 }}>
              + Add another URL
            </Button>
            <br />
            <Button
              variant="contained"
              color="primary"
              onClick={handleSubmit}
              sx={{ mt: 2 }}
            >
              Shorten
            </Button>
            {error && <Alert severity="error" sx={{ mt: 2 }}>{error}</Alert>}
            {results.length > 0 && (
              <div style={{ marginTop: "20px" }}>
                <Typography variant="h6">Results:</Typography>
                {results.map((r) => (
                  <div key={r.shortcode}>
                    <a href={`/s/${r.shortcode}`} target="_blank" rel="noreferrer">
                      {window.location.origin}/{r.shortcode}
                    </a>{" "}
                    (expires {new Date(r.expiresAt).toLocaleString()})
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </Grid>
    </Grid>
  );
}
