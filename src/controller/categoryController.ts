import { Request, Response } from 'express';
import { CategoryService } from '../services/categoryServices';
import { Types } from 'mongoose';

const categoryService = new CategoryService();

export class CategoryController {
  
  async createCategory(req: Request, res: Response) {
    try {
      const { name, description } = req.body;
      const category = await categoryService.createCategory(name, description);
        res.status(201).json({
        success: true,
        data: category
      });
    }
    catch (error: any) {
      res.status(400).json({ 
        success: false,
        message: error.message 
      });
    }
    }

    async getAllCategories(req: Request, res: Response) {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 10;
    
    const result = await categoryService.getAllCategories(page, limit);
    console.log("ha llamado al controller");
    res.json({
      success: true,
      data: result.categories,
      pagination: {
        current: result.page,
        totalPages: result.totalPages,
        totalItems: result.total,
        itemsPerPage: limit
      }
    });
  } catch (error: any) {
    res.status(500).json({ 
      success: false,
      message: error.message 
    });
  }
}

  async getCategoryEvents(req: Request, res: Response) {
    try {
      const categoryId = req.params.id;
      const page = parseInt(req.query.page as string) || 1;
      const limit = parseInt(req.query.limit as string) || 10;

      const result = await categoryService.getCategoryEvents(categoryId, page, limit);
      res.json({
        success: true,
        data: result.events,
        pagination: {
          current: result.page,
          totalPages: result.totalPages,
          totalItems: result.total,
          itemsPerPage: limit
        }
      });
    } catch (error: any) {
      res.status(500).json({ 
        success: false,
        message: error.message 
      });
    }
  }

  async addEventToCategory(req: Request, res: Response) {
    try {
      const { id, eventId } = req.params;
       const eventObjectId = new Types.ObjectId(eventId);
      const category = await categoryService.addEventToCategory(id, eventObjectId);
      
      if (!category) {
        return res.status(404).json({ message: 'Category not found' });
      }
      
      res.json({ 
        success: true, 
        message: 'Event added to category successfully',
        data: category 
      });
    } catch (error: any) {
      res.status(400).json({ 
        success: false,
        message: error.message 
      });
    }
  }

    async getCategoryById(req: Request, res: Response) {
    try {
      const categoryId = req.params.id;
      const category = await categoryService.getCategoryById(categoryId);
      
      if (!category) {
        return res.status(404).json({
          success: false,
          message: 'Category not found'
        });
      }
      
      res.json({
        success: true,
        data: category
      });
    } catch (error: any) {
      res.status(500).json({ 
        success: false,
        message: error.message 
      });
    }
  }


  async deleteCategory(req: Request, res: Response) {
    try {
      const categoryId = req.params.id;
      const category = await categoryService.deleteCategory(categoryId);
      if (!category) {
        return res.status(404).json({
          success: false,
          message: 'Category not found'
        });
      }
      res.json({
        success: true,
        message: 'Category deleted successfully'
      });
    } catch (error: any) {
      res.status(500).json({ 
        success: false,
        message: error.message 
      });
    }
  }

  async updateCategory(req: Request, res: Response) {
    try {
      const categoryId = req.params.id;
      const { name, description, active } = req.body; // Extraer campos específicos
      
      const updateData: any = {};
      if (name !== undefined) updateData.name = name;
      if (description !== undefined) updateData.description = description;
      if (active !== undefined) updateData.active = active;
      
      const category = await categoryService.updateCategory(categoryId, updateData);
      if (!category) {
        return res.status(404).json({
          success: false,
          message: 'Category not found'
        });
      }
      res.json({
        success: true,
        data: category
      });
    } catch (error: any) {
      res.status(400).json({ 
        success: false,
        message: error.message 
      });
    }   
  }


  async disableCategory(req: Request, res: Response) {
    try {
      const categoryId = req.params.id;
      
      const updatedCategory = await categoryService.updateCategory(categoryId, { active: false });
      
      if (!updatedCategory) {
        return res.status(404).json({
          success: false,
          message: 'Category not found'
        });
      }

      const Event = require('../models/event').default;
      await Event.updateMany(
        { category: updatedCategory.name },
        { $unset: { category: "" } } 
      );

      res.json({
        success: true,
        message: 'Category disabled and removed from all events successfully',
        data: updatedCategory
      });
    } catch (error: any) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }

    async enableCategory(req: Request, res: Response) {
    try {
      const categoryId = req.params.id;
      
      const updatedCategory = await categoryService.updateCategory(categoryId, { active: true });
      
      if (!updatedCategory) {
        return res.status(404).json({
          success: false,
          message: 'Category not found'
        });
      }

      res.json({
        success: true,
        message: 'Category activated successfully',
        data: updatedCategory
      });
    } catch (error: any) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }
}