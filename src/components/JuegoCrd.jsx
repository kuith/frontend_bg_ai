import { Card, CardContent, Typography } from "@mui/material";

/**
 * Componente para mostrar información básica de un juego
 * @param {Object} props
 * @param {Object} props.juego - Datos del juego (id, nombre, anio, puntuacion)
 */
export default function JuegoCard({ juego }) {
  return (
    <Card sx={{ my: 2, p: 1 }}>
      <CardContent>
        <Typography variant="h6">{juego.nombre}</Typography>
        <Typography variant="body2">
          Año: {juego.anio || "Desconocido"}
        </Typography>
        <Typography variant="body2">
          Puntuación: {juego.puntuacion || "?"}
        </Typography>
      </CardContent>
    </Card>
  );
}
