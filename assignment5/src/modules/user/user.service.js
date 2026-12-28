import { User } from "../../DB/models/index.js";

export const signup = async (req, res) => {
  const { name, email, password, role } = req.body ?? {};
  if (email && (await User.findOne({ where: { email } })))
    return res.status(409).json({ message: "Email already exists." });

  const user = User.build({ name, email, password, role });
  await user.save();
  res.status(201).json({ message: "User added successfully." });
};

export const createOrUpdate = async (req, res) => {
  const id = Number(req.params.id);
  const body = req.body ?? {};

  // Without this check MySQL would update the OTHER user who owns this email
  const owner = body.email && (await User.findOne({ where: { email: body.email } }));
  if (owner && owner.id !== id)
    return res.status(409).json({ message: "Email already exists." });

  // Keep old values for fields that were not sent (e.g. password)
  const old = await User.findByPk(id);
  await User.upsert({ ...old?.get(), ...body, id }, { validate: false });
  res.json({ message: "User created or updated successfully" });
};

export const getByEmail = async (req, res) => {
  const { email } = req.query;
  const user = email && (await User.findOne({ where: { email }, attributes: { exclude: ["password"] } }));
  if (!user) return res.status(404).json({ message: "no user found" });
  res.json({ user });
};

export const getById = async (req, res) => {
  const user = await User.findByPk(req.params.id, { attributes: { exclude: ["role", "password"] } });
  if (!user) return res.status(404).json({ message: "no user found" });
  res.json(user);
};
