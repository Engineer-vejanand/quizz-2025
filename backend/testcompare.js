import bcrypt from "bcrypt";  // 👈 if you installed bcrypt, else use bcryptjs

const run = async () => {
  const password = "12345678";
  const storedHash = "$2b$10$zaGYCTh06FZHFVgj27yM8uoByqdSIyf2P/Eecf9klZckQT7xgqx1m";

  try {
    
    const result = await bcrypt.compare(password, storedHash);
    console.log("Compare Result:", result);
  } catch (err) {
    console.error("Error:", err);
  }
};

run();
