// StatisticsPage.js
import React from "react";
import { Container, Typography, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper } from "@mui/material";

function StatisticsPage({ shortened }) {
  return (
    <Container>
      <Typography variant="h4" gutterBottom>
        📊 URL Statistics
      </Typography>

      {shortened.length === 0 ? (
        <Typography>No URLs shortened yet.</Typography>
      ) : (
        <TableContainer component={Paper} sx={{ marginTop: 2 }}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Original URL</TableCell>
                <TableCell>Short URL</TableCell>
                <TableCell>Created At</TableCell>
                <TableCell>Expiry Date</TableCell>
                <TableCell>Clicks</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {shortened.map((url, index) => (
                <TableRow key={index}>
                  <TableCell>
                    <a href={url.original} target="_blank" rel="noreferrer">
                      {url.original}
                    </a>
                  </TableCell>
                  <TableCell>
                    <a href={url.original} target="_blank" rel="noreferrer">
                      {url.short}
                    </a>
                  </TableCell>
                  <TableCell>{url.createdAt.toLocaleString()}</TableCell>
                  <TableCell>{url.expiry.toLocaleString()}</TableCell>
                  <TableCell>{url.clicks}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}
    </Container>
  );
}

export default StatisticsPage;
