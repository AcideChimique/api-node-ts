// Importation des modules nécessaires
import express, { Request, Response } from 'express'; // Framework Express et types req/res
import * as dotenv from 'dotenv';                     // Variables d'environnement
import userRoutes from './routes/user.routes';        // Routes utilisateurs (plus tard)

// Charge les variables d'environnement depuis le fichier .env
dotenv.config();

// Création de l'application Express
const app = express();

// Définition du port du serveur (PORT ou 3000 par défaut)
const PORT : string | 3000 = process.env.PORT || 3000;

// Middleware pour parser le JSON dans les requêtes
app.use(express.json());

// Route de test
app.get('/', (req: Request, res: Response) : void => {
    res.send('🚀 API Node.js avec TypeScript fonctionne !');
});

// Utilisation des routes utilisateurs
app.use('/users', userRoutes);

// Démarrage du serveur
app.listen(PORT, () : void => {
    console.log(`✅ Serveur démarré sur http://localhost:${PORT}`);
});