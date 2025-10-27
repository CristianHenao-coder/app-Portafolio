
```bash

npm install
npm install -D typescript @types/react @types/node @types/react-dom
npm install -D eslint eslint-config-next
npm install next react react-dom axios mongoose react-icons  
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/yourDatabase
npm run dev


# 1️⃣ Crea la nueva rama
git checkout -b fix/personaje-frontal

# 2️⃣ Agrega los cambios
git add .

# 3️⃣ Crea el commit
git commit -m "Fix: personaje meditando visible al frente"

# 4️⃣ Sube la nueva rama al repo remoto
git push origin fix/personaje-frontal
