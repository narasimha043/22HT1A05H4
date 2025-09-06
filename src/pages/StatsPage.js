import React from "react";
import { getAllUrls } from "../api/storage";
import {
  Table, TableBody, TableCell, TableHead, TableRow,
  Card, CardContent, Typography
} from "@mui/material";

export default function StatsPage() {
  const urls = getAllUrls();

  return (
    <Card sx={{ mt: 4, mx: "auto", maxWidth: "900px" }}>
      <CardContent>
        <Typography variant="h5" gutterBottom>
          Shortener Statistics
        </Typography>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Short URL</TableCell>
              <TableCell>Original</TableCell>
              <TableCell>Created</TableCell>
              <TableCell>Expires</TableCell>
              <TableCell>Clicks</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {urls.map((u) => (
              <TableRow key={u.shortcode}>
                <TableCell>
                  <a href={`/${u.shortcode}`} target="_blank" rel="noreferrer">
                    {window.location.origin}/{u.shortcode}
                  </a>
                </TableCell>
                <TableCell>{u.original.slice(0, 40)}...</TableCell>
                <TableCell>{new Date(u.createdAt).toLocaleString()}</TableCell>
                <TableCell>{new Date(u.expiresAt).toLocaleString()}</TableCell>
                <TableCell>{u.clicks}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
