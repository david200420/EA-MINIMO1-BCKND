import { Schema, model, Types } from 'mongoose';

export interface ICategory {
  _id: Types.ObjectId;
  name: string;
  description: string;
  events: Types.ObjectId[];
  active: boolean;
}

const categorySchema = new Schema<ICategory>({
  name: { 
    type: String, 
    required: true, 
    unique: true,
    trim: true
  },
  description: { 
    type: String, 
    required: true 
  },
  events: [{ 
    type: Schema.Types.ObjectId, 
    ref: 'Event', 
    default: [] 
  }],
  active: { 
    type: Boolean, 
    default: true 
  }
}, {
  versionKey: false 
});

export const Category = model<ICategory>('Category', categorySchema);
export default Category;