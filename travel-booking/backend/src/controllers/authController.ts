import { Request, Response } from "express";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { AppDataSource } from "../data-source";
import { User } from "../entities/User";

export async function register(req: Request, res: Response) {
  const repo = AppDataSource.getRepository(User);
  const { email, password, name } = req.body;
  const hash = await bcrypt.hash(password, 10);
  const user = repo.create({ email, password_hash: hash, name });
  await repo.save(user);
  res.json({ id: user.id, name: user.name, email: user.email });
}

export async function login(req: Request, res: Response) {
  const repo = AppDataSource.getRepository(User);
  const { email, password } = req.body;
  const user = await repo.findOneBy({ email });
  if (!user) return res.status(401).json({ error: "Invalid" });
  const ok = await bcrypt.compare(password, user.password_hash || "");
  if (!ok) return res.status(401).json({ error: "Invalid" });
  const token = jwt.sign(
    { userId: user.id, email: user.email },
    process.env.JWT_SECRET || "secret",
    { expiresIn: "7d" }
  );
  res.json({ token });
}
