import mongoose from 'mongoose';

const gradeSchema = new mongoose.Schema({
    scores: [
        {
            type: { type: String },
            scores: { type: Number }
        }
    ],
    class_id: {
        type: Number,  // ← Changed from String to Number
        required: true
    },
    student_id: {  // ← Changed from learner_id to student_id
        type: Number,  // ← Changed from String to Number
        required: true
    }
})

export default mongoose.model("grade", gradeSchema, "grades");