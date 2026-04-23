import express, { Request, Response } from "express";
import cors from "cors";
import multer from "multer";
import path from "path";
import fs from "fs";

const app = express();
const PORT = 3001;

// Uploads-mappen
const uploadsPath = path.join(__dirname, "../uploads");
if (!fs.existsSync(uploadsPath)) {
  fs.mkdirSync(uploadsPath, { recursive: true });
}

app.use(cors());
app.use(express.json());
app.use("/uploads", express.static(uploadsPath));

// Multer storage
const storage = multer.diskStorage({
  destination: (_req, _file, cb) => {
    cb(null, uploadsPath);
  },
  filename: (_req, file, cb) => {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    const ext = path.extname(file.originalname);
    cb(null, `image-${uniqueSuffix}${ext}`);
  },
});

const upload = multer({ storage });

// Typ för request med fil
interface MulterRequest extends Request {
  file?: Express.Multer.File;
}

// In-memory "database" för profiler (senare kan detta vara en riktig databas)
interface Profile {
  id: string;
  name: string;
  age: number;
  image: string;
}

let profiles: Profile[] = [];

// GET alla profiler
app.get("/api/profiles", (req: Request, res: Response) => {
  res.json(profiles);
});

// POST ny profil
app.post(
  "/api/profiles",
  upload.single("image"),
  (req: MulterRequest, res: Response) => {
    if (!req.file || !req.body.name || !req.body.age) {
      return res.status(400).json({ message: "Namn, age och bild är obligatoriska" });
    }

    const imageUrl = `http://localhost:${PORT}/uploads/${req.file.filename}`;
    const profile: Profile = {
      id: Date.now().toString(),
      name: req.body.name,
      age: parseInt(req.body.age),
      image: imageUrl,
    };

    profiles.push(profile);
    res.status(201).json(profile);
  }
);

// PUT uppdatera profil (namn och age)
app.put("/api/profiles/:id", (req: Request, res: Response) => {
  const { id } = req.params;
  const { name, age } = req.body;

  const profile = profiles.find((p) => p.id === id);
  if (!profile) {
    return res.status(404).json({ message: "Profil inte funnen" });
  }

  if (name) profile.name = name;
  if (age) profile.age = parseInt(age);

  res.json(profile);
});

// DELETE profil
app.delete("/api/profiles/:id", (req: Request, res: Response) => {
  const { id } = req.params;
  profiles = profiles.filter((p) => p.id !== id);
  res.json({ message: "Profil borttagen" });
});

app.listen(PORT, () => {
  console.log(`Servern körs på http://localhost:${PORT}`);
});