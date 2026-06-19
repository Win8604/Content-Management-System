import { z } from "zod";

/* ----------------------------- Auth ----------------------------- */
export const loginSchema = z.object({
  email: z.string().email("Email không hợp lệ"),
  password: z.string().min(6, "Mật khẩu tối thiểu 6 ký tự"),
});
export type LoginInput = z.infer<typeof loginSchema>;

export const forgotPasswordSchema = z.object({
  email: z.string().email("Email không hợp lệ"),
});
export type ForgotPasswordInput = z.infer<typeof forgotPasswordSchema>;

export const resetPasswordSchema = z
  .object({
    token: z.string().min(10, "Token không hợp lệ"),
    password: z.string().min(6, "Mật khẩu tối thiểu 6 ký tự"),
    confirmPassword: z.string().min(6, "Mật khẩu tối thiểu 6 ký tự"),
  })
  .refine((d) => d.password === d.confirmPassword, {
    message: "Mật khẩu xác nhận không khớp",
    path: ["confirmPassword"],
  });
export type ResetPasswordInput = z.infer<typeof resetPasswordSchema>;

export const changePasswordSchema = z
  .object({
    currentPassword: z.string().min(1, "Vui lòng nhập mật khẩu hiện tại"),
    password: z.string().min(6, "Mật khẩu tối thiểu 6 ký tự"),
    confirmPassword: z.string().min(6, "Mật khẩu tối thiểu 6 ký tự"),
  })
  .refine((d) => d.password === d.confirmPassword, {
    message: "Mật khẩu xác nhận không khớp",
    path: ["confirmPassword"],
  });
export type ChangePasswordInput = z.infer<typeof changePasswordSchema>;

/* ----------------------------- User ----------------------------- */
export const createUserSchema = z.object({
  name: z.string().min(2, "Tên tối thiểu 2 ký tự"),
  email: z.string().email("Email không hợp lệ"),
  password: z.string().min(6, "Mật khẩu tối thiểu 6 ký tự"),
  roleIds: z.array(z.string()).optional(),
  status: z.enum(["active", "inactive", "blocked"]).default("active"),
});
export type CreateUserInput = z.infer<typeof createUserSchema>;

export const updateUserSchema = createUserSchema
  .partial()
  .omit({ password: true })
  .extend({ password: z.string().min(6).optional() });
export type UpdateUserInput = z.infer<typeof updateUserSchema>;

/* --------------------------- Category --------------------------- */
export const categorySchema = z.object({
  name: z.string().min(2, "Tên tối thiểu 2 ký tự"),
  slug: z.string().min(2).optional(),
  description: z.string().optional(),
  parentId: z.string().optional(),
  status: z.enum(["active", "inactive"]).default("active"),
});
export type CategoryInput = z.infer<typeof categorySchema>;

/* ----------------------------- Tag ------------------------------ */
export const tagSchema = z.object({
  name: z.string().min(2, "Tên tối thiểu 2 ký tự"),
  slug: z.string().min(2).optional(),
});
export type TagInput = z.infer<typeof tagSchema>;

/* ----------------------------- Post ----------------------------- */
export const postSchema = z.object({
  title: z.string().min(2, "Tiêu đề tối thiểu 2 ký tự"),
  slug: z.string().min(2).optional(),
  summary: z.string().optional(),
  content: z.string().optional(),
  thumbnail: z.string().url().optional().or(z.literal("")),
  categoryId: z.string().optional(),
  tagIds: z.array(z.string()).optional(),
  status: z.enum(["draft", "pending", "published", "archived"]).default("draft"),
  seoTitle: z.string().optional(),
  seoDescription: z.string().optional(),
  seoKeywords: z.string().optional(),
  publishedAt: z.string().optional(),
});
export type PostInput = z.infer<typeof postSchema>;

/* --------------------------- Pagination ------------------------- */
export const paginationSchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(10),
  q: z.string().optional(),
  status: z.string().optional(),
});
export type PaginationInput = z.infer<typeof paginationSchema>;

/* ----------------------------- Media ---------------------------- */
export const mediaListSchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(24),
  q: z.string().optional(),
  fileType: z.enum(["all", "image", "video", "document", "other"]).optional(),
});
export type MediaListInput = z.infer<typeof mediaListSchema>;
