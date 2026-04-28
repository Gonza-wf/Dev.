# Aquí va tu foto de perfil 📸

Guarda tu foto de perfil en esta carpeta con el nombre:

👉 **profile.jpg** (o profile.png, profile.webp)

Luego en `src/components/About.jsx`, reemplaza esta línea:
```jsx
<div className={styles.avatarFallback}>👨‍💻</div>
```
por:
```jsx
<img src="/images/profile.jpg" alt="Gonzalo Yobanni" className={styles.avatar} />
```
