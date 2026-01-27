import type { CurrencyConvertResponse } from "../../types";
import { Box, Card, CardContent, Typography } from "@mui/material";
import { formatDateTimeWithZone } from "../../utils/formatDateTime";

interface ConversionResultProps {
  result: CurrencyConvertResponse;
}

export const ConversionResult = ({ result }: ConversionResultProps) => {
  return (
    <Card sx={{ mt: 3 }}>
      <CardContent>
        <Typography variant="h6" component="h2">
          Result
        </Typography>
        <Box
          sx={{
            mt: 2,
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
            gap: 2,
          }}
        >
          <Box sx={{ border: 1, borderColor: "divider", borderRadius: 2, p: 1.5 }}>
            <Typography variant="caption" color="text.secondary">
              From
            </Typography>
            <Typography variant="subtitle1" fontWeight={600}>
              {result.amount.toFixed(2)} {result.from}
            </Typography>
          </Box>
          <Box sx={{ border: 1, borderColor: "divider", borderRadius: 2, p: 1.5 }}>
            <Typography variant="caption" color="text.secondary">
              To
            </Typography>
            <Typography variant="subtitle1" fontWeight={600}>
              {result.value.toFixed(2)} {result.to}
            </Typography>
          </Box>
          <Box sx={{ border: 1, borderColor: "divider", borderRadius: 2, p: 1.5 }}>
            <Typography variant="caption" color="text.secondary">
              Rate
            </Typography>
            <Typography variant="subtitle1" fontWeight={600}>
              1 {result.from} = {(result.value / result.amount).toFixed(4)} {result.to}
            </Typography>
          </Box>
        </Box>
        <Typography variant="body2" color="text.secondary" sx={{ mt: 1.5 }}>
          Last updated: {formatDateTimeWithZone(result.timestamp, result.date)}
        </Typography>
      </CardContent>
    </Card>
  );
};
