import mongoose from 'mongoose';

export interface ITeamMember extends mongoose.Document {
  name: string;
  email: string;
  role: string;
  createdBy: string;
  createdAt: Date;
  updatedAt: Date;
}

const teamMemberSchema = new mongoose.Schema<ITeamMember>(
  {
    name: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
    },
    role: {
      type: String,
      default: 'Team Member',
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
  },
  { timestamps: true }
);

export default mongoose.model<ITeamMember>('TeamMember', teamMemberSchema);
