import "./App.css";
import { Container, CssBaseline, Stack, Typography } from "@mui/material";
import { CurrencyForm } from "./components/CurrencyForm/CurrencyForm";


function App() {
  return (
    <>
      <CssBaseline />
      <Container maxWidth="md">
        <Stack spacing={1.5} sx={{ py: 4 }}>
          <Typography variant="h3" component="h1" align="center">
            Welcome to the Currency Converter App
          </Typography>
          <Typography variant="subtitle1" color="text.secondary" align="center">
            Live rates powered by CurrencyBeacon.
          </Typography>
          <CurrencyForm />
        </Stack>
      </Container>
    </>
  );
}

export default App;
