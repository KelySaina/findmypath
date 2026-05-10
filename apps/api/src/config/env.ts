const env = {
  NODE_ENV: process.env.NODE_ENV || "development",
  API_PORT: parseInt(process.env.API_PORT || "4000", 10),
  API_HOST: process.env.API_HOST || "0.0.0.0",

  // Auth
  JWT_SECRET: process.env.JWT_SECRET || "change_me",
  JWT_ACCESS_EXPIRY: process.env.JWT_ACCESS_EXPIRY || "15m",
  JWT_REFRESH_EXPIRY: process.env.JWT_REFRESH_EXPIRY || "7d",
  BCRYPT_ROUNDS: parseInt(process.env.BCRYPT_ROUNDS || "12", 10),

  // Redis
  REDIS_HOST: process.env.REDIS_HOST || "localhost",
  REDIS_PORT: parseInt(process.env.REDIS_PORT || "6379", 10),
  REDIS_PASSWORD: process.env.REDIS_PASSWORD || "",

  // MinIO
  MINIO_ENDPOINT: process.env.MINIO_ENDPOINT || "localhost",
  MINIO_PORT: parseInt(process.env.MINIO_PORT || "9000", 10),
  MINIO_ROOT_USER: process.env.MINIO_ROOT_USER || "findmypath_minio",
  MINIO_ROOT_PASSWORD: process.env.MINIO_ROOT_PASSWORD || "minio_secret_2026",
  MINIO_USE_SSL: process.env.MINIO_USE_SSL === "true",
  MINIO_BUCKET_AVATARS: process.env.MINIO_BUCKET_AVATARS || "avatars",
  MINIO_BUCKET_RESOURCES: process.env.MINIO_BUCKET_RESOURCES || "resources",

  // Rate limiting
  RATE_LIMIT_MAX: parseInt(process.env.RATE_LIMIT_MAX || "100", 10),
  RATE_LIMIT_WINDOW_MS: parseInt(process.env.RATE_LIMIT_WINDOW_MS || "60000", 10),

  // OpenAI
  OPENAI_API_KEY: process.env.OPENAI_API_KEY || "",
  OPENAI_MODEL: process.env.OPENAI_MODEL || "gpt-4o",
} as const;

export default env;
