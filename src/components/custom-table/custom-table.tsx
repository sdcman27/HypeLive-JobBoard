"use client";

import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Avatar,
  IconButton,
} from "@mui/material";
import { MoreVert } from "@mui/icons-material";

interface Applicant {
  imageUrl: string;
  userName: string;
  email: string | null;
  gender: string | null;
  category: string;
  age: number | null;
  location: string;
}

interface Props {
  data: Applicant[];
  headers: string[];
}

export default function CustomTable({ data, headers }: Props) {
  return (
    <div className="w-full overflow-x-auto">
      <TableContainer
        component={Paper}
        sx={{
          backgroundColor: "#2C2D31",
          borderRadius: "16px",
          boxShadow: "none",
          minWidth: "900px", // Minimum width to maintain table structure
        }}
      >
        <Table
          sx={{
            backgroundColor: "#2C2D31",
            borderCollapse: "separate",
            borderSpacing: 0,
          }}
        >
          <TableHead>
            <TableRow
              sx={{
                backgroundColor: "#2C2D31",
                "& th": {
                  color: "#FFF",
                  fontWeight: 600,
                  fontSize: "16px",
                  py: 2,
                  borderBottom: "none",
                  whiteSpace: "nowrap",
                },
              }}
            >
              {headers.map((header, i) => (
                <TableCell
                  key={i}
                  align={i === headers.length - 1 ? "right" : "left"}
                >
                  {header}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>

          <TableBody>
            {data.map((applicant, index) => (
              <TableRow
                key={index}
                sx={{
                  backgroundColor: "#1F1F22",
                  "& td": {
                    color: "#ffffff",
                    fontSize: "14px",
                    fontWeight: 500,
                    py: 1.75,
                    borderBottom: "1px solid #2C2D31",
                    whiteSpace: "nowrap",
                  },
                  "&:last-child td": {
                    borderBottom: "none",
                  },
                }}
              >
                <TableCell>
                  <div className="flex items-center gap-2">
                    <Avatar
                      src={applicant.imageUrl}
                      alt={applicant.userName}
                      sx={{ width: 32, height: 32 }}
                    />
                    {applicant.userName}
                  </div>
                </TableCell>
                <TableCell>{applicant.gender || "--"}</TableCell>
                <TableCell>{applicant.email || "--"}</TableCell>
                <TableCell sx={{ color: "#E1C258" }}>
                  {applicant.category}
                </TableCell>
                <TableCell>{applicant.age || "--"}</TableCell>
                <TableCell>{applicant.location || "--"}</TableCell>
                <TableCell align="right">
                  <IconButton
                    sx={{
                      backgroundColor: "#F4F9FD",
                      borderRadius: "10px",
                      p: "4px",
                      "&:hover": {
                        backgroundColor: "#e4edf3",
                      },
                    }}
                  >
                    <MoreVert fontSize="small" sx={{ color: "#000" }} />
                  </IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </div>
  );
}
