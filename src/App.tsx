import React, { useState } from "react";
import {
    Container,
    Box,
    Typography,
    TextField,
    Button,
    Alert,
    Paper,
} from "@mui/material";
import axios from "axios";

const apiBase = "https://localhost:7250"; // Altere para a URL da sua API

function App() {
    const [email, setEmail] = useState("");
    const [senha, setSenha] = useState("");
    //const [token, setToken] = useState<string>("");
    const [erro, setErro] = useState("");
    const [sucesso, setSucesso] = useState(false);

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setErro("");
        setSucesso(false);
        try {
            await axios.post(
               `${apiBase}/api/login`,
                { email, senha },
                { withCredentials: true } // Permite envio/recebimento de cookies
            );
            console.log("ain");
            setSucesso(true);
            // Redireciona para o sistema web
            window.location.href = "http://localhost:59690/cadastro"; // Altere para a URL desejada 

        } catch {
            setErro("Usuário ou senha inválidos.");
        }
    };

    const handleLogout = async () => {
        try {
            await axios.post(
                `${apiBase}/api/logout`,
                {},
                { withCredentials: true }); // Garante que o cookie será enviado
            setSucesso(false);
            setEmail("");
            setSenha("");
        } catch {
            setErro("Erro ao tentar sair.");
        }
    };

    return (
        <Box
            sx={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                minHeight: "100vh",
                width: "100vw",
            }}
        >
        <Container maxWidth="sm">
            <Box mt={0} component={Paper} p={4} boxShadow={3}>
                <Typography variant="h4" align="center" gutterBottom>
                    Login - App Token
                </Typography>
                <form onSubmit={handleLogin}>
                    <TextField
                        label="E-mail"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        fullWidth
                        margin="normal"
                        required
                    />
                    <TextField
                        label="Senha"
                        type="password"
                        value={senha}
                        onChange={(e) => setSenha(e.target.value)}
                        fullWidth
                        margin="normal"
                        required
                    />
                    <Button
                        type="submit"
                        variant="contained"
                        color="primary"
                        fullWidth
                        sx={{ mt: 2 }}
                    >
                        Entrar
                    </Button>
                </form>
                {erro && (
                    <Alert severity="error" sx={{ mt: 2 }}>
                        {erro}
                    </Alert>
                )}

            {sucesso && (
                <>
                 <Alert severity="success" sx={{ mt: 2 }}>
                            Login realizado com sucesso! O token JWT foi armazenado em um cookie.
                 </Alert>
                 <Button
                     variant="outlined"
                     color="secondary"
                     fullWidth
                     sx={{ mt: 2 }}
                     onClick={handleLogout}
                 >
                     Sair
                 </Button>
                </>
            )}
            </Box>
            </Container>
        </Box>

    );
}

export default App;