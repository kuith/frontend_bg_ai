import { useState } from "react";
import { TextField, Button, Container, Typography, Alert, CircularProgress, Box } from "@mui/material";
import { buscarJuegos, obtenerExplicacion } from "../services/api";
import JuegoCard from "../components/JuegoCrd";

export default function Home() {
  const [nombre, setNombre] = useState("");
  const [juegos, setJuegos] = useState([]);
  const [explicacion, setExplicacion] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [loadingMsg, setLoadingMsg] = useState("");

  async function handleBuscar() {
    setError("");
    setExplicacion("");
    setJuegos([]);
    setLoadingMsg("🔎 Buscando juegos en BoardGameGeek...");
    setLoading(true);

    const data = await buscarJuegos(nombre);

    if (data.error) {
      setError(data.error);
    } else {
      setJuegos(data);
    }

    setLoading(false);
  }

  async function handleExplicacion(id) {
    setError("");
    setExplicacion("");
    setLoadingMsg("🤖 La IA está pensando...");
    setLoading(true);

    const data = await obtenerExplicacion(id);

    if (data.error) {
      setError(data.error);
    } else {
      setExplicacion(data.explicacion);
    }

    setLoading(false);
  }

  return (
    <Container>
      <Typography variant="h4" sx={{ my: 2 }}>
        Búsqueda de Juegos de Mesa
      </Typography>

      <TextField
        label="Nombre del juego"
        variant="outlined"
        value={nombre}
        onChange={(e) => setNombre(e.target.value)}
        sx={{ mr: 2 }}
      />
      <Button variant="contained" onClick={handleBuscar} disabled={loading}>
        Buscar
      </Button>

      {/* Spinner global centrado con mensaje */}
      {loading && (
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            position: "fixed",
            top: 0,
            left: 0,
            width: "100vw",
            height: "100vh",
            backgroundColor: "rgba(255,255,255,0.6)",
            zIndex: 9999,
          }}
        >
          <CircularProgress size={60} />
          <Typography variant="h6" sx={{ mt: 2 }}>
            {loadingMsg}
          </Typography>
        </Box>
      )}

      {error && (
        <Alert severity="error" sx={{ mt: 2 }}>
          {error}
        </Alert>
      )}

      {juegos.map((juego) => (
        <div key={juego.id}>
          <JuegoCard juego={juego} />
          <Button
            variant="outlined"
            sx={{ mb: 2 }}
            onClick={() => handleExplicacion(juego.id)}
            disabled={loading}
          >
            Ver Explicación
          </Button>
        </div>
      ))}

      {explicacion && (
        <Typography variant="body1" sx={{ mt: 3 }}>
          {explicacion}
        </Typography>
      )}
    </Container>
  );
}
