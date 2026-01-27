import type { ConversionHistoryItem } from "../../types";
import {
  Card,
  CardContent,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";
import { formatDateTimeWithZone } from "../../utils/formatDateTime";

interface ConversionHistoryProps {
  history: ConversionHistoryItem[];
}

export const ConversionHistory = ({ history }: ConversionHistoryProps) => {
  return (
    <Card sx={{ mt: 2 }}>
      <CardContent>
        <Typography variant="h6" component="h3">
          Conversion history
        </Typography>
        <TableContainer sx={{ mt: 1 }}>
          <Table size="small" aria-label="Conversion history">
            <TableHead>
              <TableRow>
                <TableCell>From</TableCell>
                <TableCell>To</TableCell>
                <TableCell align="right">Amount</TableCell>
                <TableCell align="right">Result</TableCell>
                <TableCell align="right">Rate</TableCell>
                <TableCell sx={{ minWidth: 170 }}>Updated</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {history.map((entry) => (
                <TableRow key={entry.id}>
                  <TableCell>{entry.from}</TableCell>
                  <TableCell>{entry.to}</TableCell>
                  <TableCell align="right">{entry.amount.toFixed(2)}</TableCell>
                  <TableCell align="right">{entry.value.toFixed(2)}</TableCell>
                  <TableCell align="right">
                    {(entry.value / entry.amount).toFixed(4)}
                  </TableCell>
                  <TableCell sx={{ minWidth: 170 }}>
                    {formatDateTimeWithZone(entry.timestamp, entry.date)}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </CardContent>
    </Card>
  );
};
