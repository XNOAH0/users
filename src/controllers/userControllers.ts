import { Request, Response } from "express";
import base_donnee from "../config/base_donne";



export const getUsers = (req: Request, res: Response) => {
  base_donnee.query("SELECT * from users ", (error, result) => {
    if (error) {
      console.error("Erreur lors de la récupération des utilisateurs :", error);
      res.status(500).json({ error: "Erreur serveur" });
    }
    res.json(result);
  });
};

export const addUsers = (req: Request, res: Response) => {
  const { username, password } = req.body;
  if (!username || !password) {
    return res
      .status(400)
      .json({ Error: "Veuillez fournir les champs manquants" });
  }

  const sql = "INSERT INTO users (username, password) VALUES (?, ?)";
  base_donnee.query(sql, [username, password], (error, result) => {
    if (error) {
      console.error(error);
      return res.status(500).json({ error: "Erreur serveur" });
    }
    res.status(201).json({
      code: 201,
      message: "Utilisateur ajouté avec succès",
    });
  });
};

export const updateUser = (req: Request, res: Response) => {
  const id = req.params.id;
  const { username, password } = req.body;

 
  if (!username || !password) {
    return res.json({
      code: 400,
      message: "Veuillez fournir les champs manquant ",
    });
  }
  

  const sql = "UPDATE users SET username = ?, password = ? WHERE id = ?";
  base_donnee.query(sql, [username, password,id], (error, result) => {
    console.log("Résultat MySQL :", result);
    
    if (error) {
      console.error("Erreur lors de la mise à jour:", error);
      return res.status(500).json({
        code: 500,
        message: "Erreur interne du serveur",
      });
    }
    if (result.affectedRows === 0) {
      return res.json({
        code: 400,
        message: "Utilisateur non trouvé",
      });
    }
    res.json({
      code: 200,
      message: "Utilisateur mis à jour avec succès",
    });
  });
};
