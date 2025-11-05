import Category, { ICategory } from '../models/category';
import Event from '../models/event';
import { Types } from 'mongoose';

export class CategoryService {

  async createCategory(name: string, description: string): Promise<ICategory> {
    const category = new Category({ name, description });
    return await category.save();
  }

async getAllCategories(page: number = 1, limit: number = 10): Promise<{ 
  categories: ICategory[]; 
  total: number; 
  page: number; 
  totalPages: number 
}> {
  const skip = (page - 1) * limit;
  
  const categories = await Category.find({ active: true })
    .skip(skip)
    .limit(limit)
    .sort({ name: 1 });

  const total = await Category.countDocuments({ active: true });
  
  return {
    categories,
    total,
    page,
    totalPages: Math.ceil(total / limit)
  };
}

  async getCategoryById(categoryId: string): Promise<ICategory | null> {
    return await Category.findById(categoryId);
  }

  async getCategoryEvents(
    categoryId: string, 
    page: number = 1, 
    limit: number = 10
  ): Promise<{ events: any[]; total: number; page: number; totalPages: number }> {
    const skip = (page - 1) * limit;
     
    const category = await Category.findById(categoryId)
      .populate({
        path: 'events',
        match: { active: true },
        options: {
          skip: skip,
          limit: limit,
          sort: { schedule: 1 }
        },

        populate: {
          path: 'participants',
          select: 'username email'
        }
      });

    if (!category) {
      throw new Error('Category not found');
    }

    const totalEvents = await Event.countDocuments({
      _id: { $in: category.events },
      active: true
    });

    return {
      events: category.events,
      total: totalEvents,
      page: page,
      totalPages: Math.ceil(totalEvents / limit)
    };
  }

  async addEventToCategory(categoryId: string, eventId: Types.ObjectId): Promise<ICategory | null> {
    return await Category.findByIdAndUpdate(
      categoryId,
      { $addToSet: { events: eventId } },
      { new: true }
    );
  }

  async removeEventFromCategory(categoryId: string, eventId: Types.ObjectId): Promise<ICategory | null> {
    return await Category.findByIdAndUpdate(
      categoryId,
      { $pull: { events: eventId } },
      { new: true }
    );
  }

  async updateCategory(categoryId: string, updateData: Partial<ICategory>): Promise<ICategory | null> {
    return await Category.findByIdAndUpdate(
      categoryId,
      { $set: updateData },
      { new: true, runValidators: true }
    );
  }

  async deleteCategory(categoryId: string): Promise<ICategory | null> {
    return await Category.findByIdAndDelete(categoryId);
  }
}