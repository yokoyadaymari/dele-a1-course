import { z } from "zod/v4";
export declare const QuizAnswerDetailSchema: z.ZodObject<{
    exerciseId: z.ZodNumber;
    question: z.ZodString;
    selectedAnswer: z.ZodString;
    correctAnswer: z.ZodString;
    isCorrect: z.ZodBoolean;
}, z.core.$strip>;
export type QuizAnswerDetail = z.infer<typeof QuizAnswerDetailSchema>;
export declare const quizResultsTable: import("drizzle-orm/pg-core").PgTableWithColumns<{
    name: "quiz_results";
    schema: undefined;
    columns: {
        id: import("drizzle-orm/pg-core").PgColumn<{
            name: "id";
            tableName: "quiz_results";
            dataType: "number";
            columnType: "PgSerial";
            data: number;
            driverParam: number;
            notNull: true;
            hasDefault: true;
            isPrimaryKey: true;
            isAutoincrement: false;
            hasRuntimeDefault: false;
            enumValues: undefined;
            baseColumn: never;
            identity: undefined;
            generated: undefined;
        }, {}, {}>;
        studentId: import("drizzle-orm/pg-core").PgColumn<{
            name: "student_id";
            tableName: "quiz_results";
            dataType: "number";
            columnType: "PgInteger";
            data: number;
            driverParam: string | number;
            notNull: true;
            hasDefault: false;
            isPrimaryKey: false;
            isAutoincrement: false;
            hasRuntimeDefault: false;
            enumValues: undefined;
            baseColumn: never;
            identity: undefined;
            generated: undefined;
        }, {}, {}>;
        score: import("drizzle-orm/pg-core").PgColumn<{
            name: "score";
            tableName: "quiz_results";
            dataType: "number";
            columnType: "PgInteger";
            data: number;
            driverParam: string | number;
            notNull: true;
            hasDefault: false;
            isPrimaryKey: false;
            isAutoincrement: false;
            hasRuntimeDefault: false;
            enumValues: undefined;
            baseColumn: never;
            identity: undefined;
            generated: undefined;
        }, {}, {}>;
        total: import("drizzle-orm/pg-core").PgColumn<{
            name: "total";
            tableName: "quiz_results";
            dataType: "number";
            columnType: "PgInteger";
            data: number;
            driverParam: string | number;
            notNull: true;
            hasDefault: false;
            isPrimaryKey: false;
            isAutoincrement: false;
            hasRuntimeDefault: false;
            enumValues: undefined;
            baseColumn: never;
            identity: undefined;
            generated: undefined;
        }, {}, {}>;
        quizType: import("drizzle-orm/pg-core").PgColumn<{
            name: "quiz_type";
            tableName: "quiz_results";
            dataType: "string";
            columnType: "PgText";
            data: string;
            driverParam: string;
            notNull: true;
            hasDefault: false;
            isPrimaryKey: false;
            isAutoincrement: false;
            hasRuntimeDefault: false;
            enumValues: [string, ...string[]];
            baseColumn: never;
            identity: undefined;
            generated: undefined;
        }, {}, {}>;
        answers: import("drizzle-orm/pg-core").PgColumn<{
            name: "answers";
            tableName: "quiz_results";
            dataType: "json";
            columnType: "PgJsonb";
            data: {
                exerciseId: number;
                question: string;
                selectedAnswer: string;
                correctAnswer: string;
                isCorrect: boolean;
            }[];
            driverParam: unknown;
            notNull: false;
            hasDefault: false;
            isPrimaryKey: false;
            isAutoincrement: false;
            hasRuntimeDefault: false;
            enumValues: undefined;
            baseColumn: never;
            identity: undefined;
            generated: undefined;
        }, {}, {
            $type: {
                exerciseId: number;
                question: string;
                selectedAnswer: string;
                correctAnswer: string;
                isCorrect: boolean;
            }[];
        }>;
        completedAt: import("drizzle-orm/pg-core").PgColumn<{
            name: "completed_at";
            tableName: "quiz_results";
            dataType: "date";
            columnType: "PgTimestamp";
            data: Date;
            driverParam: string;
            notNull: true;
            hasDefault: true;
            isPrimaryKey: false;
            isAutoincrement: false;
            hasRuntimeDefault: false;
            enumValues: undefined;
            baseColumn: never;
            identity: undefined;
            generated: undefined;
        }, {}, {}>;
    };
    dialect: "pg";
}>;
export declare const insertQuizResultSchema: z.ZodObject<{
    studentId: z.ZodInt;
    score: z.ZodInt;
    total: z.ZodInt;
    quizType: z.ZodString;
    answers: z.ZodOptional<z.ZodNullable<z.ZodType<{
        exerciseId: number;
        question: string;
        selectedAnswer: string;
        correctAnswer: string;
        isCorrect: boolean;
    }[], {
        exerciseId: number;
        question: string;
        selectedAnswer: string;
        correctAnswer: string;
        isCorrect: boolean;
    }[], z.core.$ZodTypeInternals<{
        exerciseId: number;
        question: string;
        selectedAnswer: string;
        correctAnswer: string;
        isCorrect: boolean;
    }[], {
        exerciseId: number;
        question: string;
        selectedAnswer: string;
        correctAnswer: string;
        isCorrect: boolean;
    }[]>>>>;
}, {
    out: {};
    in: {};
}>;
export type InsertQuizResult = z.infer<typeof insertQuizResultSchema>;
export type QuizResult = typeof quizResultsTable.$inferSelect;
//# sourceMappingURL=quiz-results.d.ts.map