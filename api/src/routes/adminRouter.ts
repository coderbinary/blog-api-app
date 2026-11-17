import { Router } from "express";
import { deleteUserValidation, getUsersValidation, loginValidation } from "../validations/userValidation.js";
import { validate } from "../middlewares/validate.js";
import adminController from "../controllers/adminController.js";
import { requireAdmin } from "../middlewares/requireAdmin.js";
import { createPostValidation, deletePostValidation, getPostsValidation, updatePostValidation } from "../validations/postValidation.js";
import { createCategoryValidation, deleteCategoryValidation, updateCategoryValidation } from "../validations/categoryValidation.js";
import { forceDeleteCommentValidation } from "../validations/commentValidation.js";
import postController from "../controllers/postController.js";
import commentController from "../controllers/commentController.js";

export const adminRouter = Router();

adminRouter.post("/login",loginValidation,validate,adminController.login);

adminRouter.use(requireAdmin);

adminRouter.post("/logout",adminController.logout);
adminRouter.get("/auth/me", adminController.getAdmin);
adminRouter.get("/stats", adminController.getDashboardStats);
adminRouter.get("/recent-posts", postController.getRecentPosts);
adminRouter.get("/recent-comments", commentController.getRecentComments);


adminRouter.get("/posts", getPostsValidation,validate,adminController.getAllPosts);
adminRouter.post("/posts", createPostValidation,validate,adminController.createPost);
adminRouter.get("/posts/:postId",postController.getPostById);
adminRouter.patch("/posts/:postId", updatePostValidation,validate,adminController.updatePost);
adminRouter.delete("/posts/:postId", deletePostValidation,validate,adminController.deletePost);

adminRouter.get("/categories",adminController.getCategories);
adminRouter.post("/categories", createCategoryValidation,validate,adminController.createCategory);
adminRouter.patch("/categories/:id", updateCategoryValidation,validate,adminController.updateCategory);
adminRouter.delete("/categories/:id",deleteCategoryValidation,validate,adminController.deleteCategory);

adminRouter.delete("/posts/:postId/comments/:commentId",forceDeleteCommentValidation,validate,adminController.forceDeleteComment);
adminRouter.get("/posts/:postId/comments",commentController.getCommentsOfPost);
adminRouter.get("/users",getUsersValidation,validate,adminController.getUsers);
adminRouter.delete("/users/:userId",deleteUserValidation,validate,adminController.deleteUser);
