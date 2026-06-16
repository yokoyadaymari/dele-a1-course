import type { QueryKey, UseMutationOptions, UseMutationResult, UseQueryOptions, UseQueryResult } from '@tanstack/react-query';
import type { A2ClassStats, A2GradeBook, A2StudentStats, A2WordGroupProgress, A2WordGroupSubmission, A2WordGroupSubmitInput, Assignment, AssignmentDetail, AssignmentInput, AssignmentResult, AssignmentResultInput, AssignmentUpdate, AuthResult, ClassCodeInput, ClassCodeUpdateInput, ClassStats, CurriculumUnit, CurriculumUnitInput, CurriculumUnitUpdate, Exercise, ExerciseInput, ExerciseUpdate, GetA2VocabStageProgressParams, GetA2WordGroupProgressParams, GetReviewWordsParams, GetWordGroupProgressParams, GetWordTestProgressParams, GradeBook, GrammarTopic, GrammarTopicInput, GrammarTopicUpdate, HealthStatus, ListA2AssignmentResultsParams, ListA2AssignmentsParams, ListA2ExercisesParams, ListA2QuizResultsParams, ListA2WordsParams, ListA2WritingPromptsParams, ListA2WritingSubmissionsParams, ListAssignmentResultsParams, ListAssignmentsParams, ListExercisesParams, ListProgressParams, ListQuizResultsParams, ListSpeakingSubmissionsParams, ListSpeakingTasksParams, ListWordTestSubmissionsParams, ListWordsParams, ListWritingPromptsParams, ListWritingSubmissionsParams, ListeningExercise, ListeningExerciseInput, ListeningExerciseUpdate, MergeStudentInput, Progress, ProgressInput, QuizResult, QuizResultDetail, QuizResultInput, ReadingPassage, ReadingPassageInput, ReadingPassageUpdate, ReadingQuestion, ReadingQuestionInput, SeedCurriculum200, SpeakingSubmission, SpeakingSubmissionGrade, SpeakingSubmissionInput, SpeakingTask, SpeakingTaskInput, SpeakingTaskUpdate, Student, StudentDuplicateGroup, StudentInput, StudentLookupInput, StudentStats, StudentSummary, StudentUpdate, TtsError, TtsInput, VocabStageCompleteInput, VocabStageProgress, VocabularyStats, Word, WordGroupProgress, WordGroupSubmission, WordGroupSubmitInput, WordInput, WordTestMasterInput, WordTestProgress, WordTestSubmission, WordTestSubmitInput, WordUpdate, WritingPrompt, WritingPromptInput, WritingPromptUpdate, WritingSubmission, WritingSubmissionGrade, WritingSubmissionInput } from './api.schemas';
import { customFetch } from '../custom-fetch';
import type { ErrorType, BodyType } from '../custom-fetch';
type AwaitedInput<T> = PromiseLike<T> | T;
type Awaited<O> = O extends AwaitedInput<infer T> ? T : never;
type SecondParameter<T extends (...args: never) => unknown> = Parameters<T>[1];
export declare const getHealthCheckUrl: () => string;
/**
 * @summary Health check
 */
export declare const healthCheck: (options?: RequestInit) => Promise<HealthStatus>;
export declare const getHealthCheckQueryKey: () => readonly ["/api/healthz"];
export declare const getHealthCheckQueryOptions: <TData = Awaited<ReturnType<typeof healthCheck>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof healthCheck>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof healthCheck>>, TError, TData> & {
    queryKey: QueryKey;
};
export type HealthCheckQueryResult = NonNullable<Awaited<ReturnType<typeof healthCheck>>>;
export type HealthCheckQueryError = ErrorType<unknown>;
/**
 * @summary Health check
 */
export declare function useHealthCheck<TData = Awaited<ReturnType<typeof healthCheck>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof healthCheck>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getVerifyClassCodeUrl: () => string;
/**
 * @summary Verify class access code
 */
export declare const verifyClassCode: (classCodeInput: ClassCodeInput, options?: RequestInit) => Promise<AuthResult>;
export declare const getVerifyClassCodeMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof verifyClassCode>>, TError, {
        data: BodyType<ClassCodeInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof verifyClassCode>>, TError, {
    data: BodyType<ClassCodeInput>;
}, TContext>;
export type VerifyClassCodeMutationResult = NonNullable<Awaited<ReturnType<typeof verifyClassCode>>>;
export type VerifyClassCodeMutationBody = BodyType<ClassCodeInput>;
export type VerifyClassCodeMutationError = ErrorType<unknown>;
/**
* @summary Verify class access code
*/
export declare const useVerifyClassCode: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof verifyClassCode>>, TError, {
        data: BodyType<ClassCodeInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof verifyClassCode>>, TError, {
    data: BodyType<ClassCodeInput>;
}, TContext>;
export declare const getUpdateClassCodeUrl: () => string;
/**
 * @summary Update the class access code (instructor only)
 */
export declare const updateClassCode: (classCodeUpdateInput: ClassCodeUpdateInput, options?: RequestInit) => Promise<AuthResult>;
export declare const getUpdateClassCodeMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof updateClassCode>>, TError, {
        data: BodyType<ClassCodeUpdateInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof updateClassCode>>, TError, {
    data: BodyType<ClassCodeUpdateInput>;
}, TContext>;
export type UpdateClassCodeMutationResult = NonNullable<Awaited<ReturnType<typeof updateClassCode>>>;
export type UpdateClassCodeMutationBody = BodyType<ClassCodeUpdateInput>;
export type UpdateClassCodeMutationError = ErrorType<unknown>;
/**
* @summary Update the class access code (instructor only)
*/
export declare const useUpdateClassCode: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof updateClassCode>>, TError, {
        data: BodyType<ClassCodeUpdateInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof updateClassCode>>, TError, {
    data: BodyType<ClassCodeUpdateInput>;
}, TContext>;
export declare const getListCurriculumUnitsUrl: () => string;
/**
 * @summary List all curriculum units ordered by unit number
 */
export declare const listCurriculumUnits: (options?: RequestInit) => Promise<CurriculumUnit[]>;
export declare const getListCurriculumUnitsQueryKey: () => readonly ["/api/curriculum"];
export declare const getListCurriculumUnitsQueryOptions: <TData = Awaited<ReturnType<typeof listCurriculumUnits>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listCurriculumUnits>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof listCurriculumUnits>>, TError, TData> & {
    queryKey: QueryKey;
};
export type ListCurriculumUnitsQueryResult = NonNullable<Awaited<ReturnType<typeof listCurriculumUnits>>>;
export type ListCurriculumUnitsQueryError = ErrorType<unknown>;
/**
 * @summary List all curriculum units ordered by unit number
 */
export declare function useListCurriculumUnits<TData = Awaited<ReturnType<typeof listCurriculumUnits>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listCurriculumUnits>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getCreateCurriculumUnitUrl: () => string;
/**
 * @summary Create a curriculum unit
 */
export declare const createCurriculumUnit: (curriculumUnitInput: CurriculumUnitInput, options?: RequestInit) => Promise<CurriculumUnit>;
export declare const getCreateCurriculumUnitMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof createCurriculumUnit>>, TError, {
        data: BodyType<CurriculumUnitInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof createCurriculumUnit>>, TError, {
    data: BodyType<CurriculumUnitInput>;
}, TContext>;
export type CreateCurriculumUnitMutationResult = NonNullable<Awaited<ReturnType<typeof createCurriculumUnit>>>;
export type CreateCurriculumUnitMutationBody = BodyType<CurriculumUnitInput>;
export type CreateCurriculumUnitMutationError = ErrorType<unknown>;
/**
* @summary Create a curriculum unit
*/
export declare const useCreateCurriculumUnit: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof createCurriculumUnit>>, TError, {
        data: BodyType<CurriculumUnitInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof createCurriculumUnit>>, TError, {
    data: BodyType<CurriculumUnitInput>;
}, TContext>;
export declare const getGetCurrentCurriculumUnitUrl: () => string;
/**
 * @summary Get the currently active curriculum unit based on today's date
 */
export declare const getCurrentCurriculumUnit: (options?: RequestInit) => Promise<CurriculumUnit>;
export declare const getGetCurrentCurriculumUnitQueryKey: () => readonly ["/api/curriculum/current"];
export declare const getGetCurrentCurriculumUnitQueryOptions: <TData = Awaited<ReturnType<typeof getCurrentCurriculumUnit>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getCurrentCurriculumUnit>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof getCurrentCurriculumUnit>>, TError, TData> & {
    queryKey: QueryKey;
};
export type GetCurrentCurriculumUnitQueryResult = NonNullable<Awaited<ReturnType<typeof getCurrentCurriculumUnit>>>;
export type GetCurrentCurriculumUnitQueryError = ErrorType<unknown>;
/**
 * @summary Get the currently active curriculum unit based on today's date
 */
export declare function useGetCurrentCurriculumUnit<TData = Awaited<ReturnType<typeof getCurrentCurriculumUnit>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getCurrentCurriculumUnit>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getSeedCurriculumUrl: () => string;
/**
 * @summary Seed curriculum units from defaults if the table is empty
 */
export declare const seedCurriculum: (options?: RequestInit) => Promise<SeedCurriculum200>;
export declare const getSeedCurriculumMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof seedCurriculum>>, TError, void, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof seedCurriculum>>, TError, void, TContext>;
export type SeedCurriculumMutationResult = NonNullable<Awaited<ReturnType<typeof seedCurriculum>>>;
export type SeedCurriculumMutationError = ErrorType<unknown>;
/**
* @summary Seed curriculum units from defaults if the table is empty
*/
export declare const useSeedCurriculum: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof seedCurriculum>>, TError, void, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof seedCurriculum>>, TError, void, TContext>;
export declare const getGetCurriculumUnitUrl: (id: number) => string;
/**
 * @summary Get a curriculum unit
 */
export declare const getCurriculumUnit: (id: number, options?: RequestInit) => Promise<CurriculumUnit>;
export declare const getGetCurriculumUnitQueryKey: (id: number) => readonly [`/api/curriculum/${number}`];
export declare const getGetCurriculumUnitQueryOptions: <TData = Awaited<ReturnType<typeof getCurriculumUnit>>, TError = ErrorType<unknown>>(id: number, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getCurriculumUnit>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof getCurriculumUnit>>, TError, TData> & {
    queryKey: QueryKey;
};
export type GetCurriculumUnitQueryResult = NonNullable<Awaited<ReturnType<typeof getCurriculumUnit>>>;
export type GetCurriculumUnitQueryError = ErrorType<unknown>;
/**
 * @summary Get a curriculum unit
 */
export declare function useGetCurriculumUnit<TData = Awaited<ReturnType<typeof getCurriculumUnit>>, TError = ErrorType<unknown>>(id: number, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getCurriculumUnit>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getUpdateCurriculumUnitUrl: (id: number) => string;
/**
 * @summary Update a curriculum unit
 */
export declare const updateCurriculumUnit: (id: number, curriculumUnitUpdate: CurriculumUnitUpdate, options?: RequestInit) => Promise<CurriculumUnit>;
export declare const getUpdateCurriculumUnitMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof updateCurriculumUnit>>, TError, {
        id: number;
        data: BodyType<CurriculumUnitUpdate>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof updateCurriculumUnit>>, TError, {
    id: number;
    data: BodyType<CurriculumUnitUpdate>;
}, TContext>;
export type UpdateCurriculumUnitMutationResult = NonNullable<Awaited<ReturnType<typeof updateCurriculumUnit>>>;
export type UpdateCurriculumUnitMutationBody = BodyType<CurriculumUnitUpdate>;
export type UpdateCurriculumUnitMutationError = ErrorType<unknown>;
/**
* @summary Update a curriculum unit
*/
export declare const useUpdateCurriculumUnit: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof updateCurriculumUnit>>, TError, {
        id: number;
        data: BodyType<CurriculumUnitUpdate>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof updateCurriculumUnit>>, TError, {
    id: number;
    data: BodyType<CurriculumUnitUpdate>;
}, TContext>;
export declare const getDeleteCurriculumUnitUrl: (id: number) => string;
/**
 * @summary Delete a curriculum unit
 */
export declare const deleteCurriculumUnit: (id: number, options?: RequestInit) => Promise<void>;
export declare const getDeleteCurriculumUnitMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof deleteCurriculumUnit>>, TError, {
        id: number;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof deleteCurriculumUnit>>, TError, {
    id: number;
}, TContext>;
export type DeleteCurriculumUnitMutationResult = NonNullable<Awaited<ReturnType<typeof deleteCurriculumUnit>>>;
export type DeleteCurriculumUnitMutationError = ErrorType<unknown>;
/**
* @summary Delete a curriculum unit
*/
export declare const useDeleteCurriculumUnit: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof deleteCurriculumUnit>>, TError, {
        id: number;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof deleteCurriculumUnit>>, TError, {
    id: number;
}, TContext>;
export declare const getListWordsUrl: (params?: ListWordsParams) => string;
/**
 * @summary List vocabulary words
 */
export declare const listWords: (params?: ListWordsParams, options?: RequestInit) => Promise<Word[]>;
export declare const getListWordsQueryKey: (params?: ListWordsParams) => readonly ["/api/words", ...ListWordsParams[]];
export declare const getListWordsQueryOptions: <TData = Awaited<ReturnType<typeof listWords>>, TError = ErrorType<unknown>>(params?: ListWordsParams, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listWords>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof listWords>>, TError, TData> & {
    queryKey: QueryKey;
};
export type ListWordsQueryResult = NonNullable<Awaited<ReturnType<typeof listWords>>>;
export type ListWordsQueryError = ErrorType<unknown>;
/**
 * @summary List vocabulary words
 */
export declare function useListWords<TData = Awaited<ReturnType<typeof listWords>>, TError = ErrorType<unknown>>(params?: ListWordsParams, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listWords>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getCreateWordUrl: () => string;
/**
 * @summary Create a vocabulary word
 */
export declare const createWord: (wordInput: WordInput, options?: RequestInit) => Promise<Word>;
export declare const getCreateWordMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof createWord>>, TError, {
        data: BodyType<WordInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof createWord>>, TError, {
    data: BodyType<WordInput>;
}, TContext>;
export type CreateWordMutationResult = NonNullable<Awaited<ReturnType<typeof createWord>>>;
export type CreateWordMutationBody = BodyType<WordInput>;
export type CreateWordMutationError = ErrorType<unknown>;
/**
* @summary Create a vocabulary word
*/
export declare const useCreateWord: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof createWord>>, TError, {
        data: BodyType<WordInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof createWord>>, TError, {
    data: BodyType<WordInput>;
}, TContext>;
export declare const getGetReviewWordsUrl: (params?: GetReviewWordsParams) => string;
/**
 * @summary Get words for review session
 */
export declare const getReviewWords: (params?: GetReviewWordsParams, options?: RequestInit) => Promise<Word[]>;
export declare const getGetReviewWordsQueryKey: (params?: GetReviewWordsParams) => readonly ["/api/words/review", ...GetReviewWordsParams[]];
export declare const getGetReviewWordsQueryOptions: <TData = Awaited<ReturnType<typeof getReviewWords>>, TError = ErrorType<unknown>>(params?: GetReviewWordsParams, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getReviewWords>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof getReviewWords>>, TError, TData> & {
    queryKey: QueryKey;
};
export type GetReviewWordsQueryResult = NonNullable<Awaited<ReturnType<typeof getReviewWords>>>;
export type GetReviewWordsQueryError = ErrorType<unknown>;
/**
 * @summary Get words for review session
 */
export declare function useGetReviewWords<TData = Awaited<ReturnType<typeof getReviewWords>>, TError = ErrorType<unknown>>(params?: GetReviewWordsParams, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getReviewWords>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getUpdateWordUrl: (id: number) => string;
/**
 * @summary Update a vocabulary word
 */
export declare const updateWord: (id: number, wordUpdate: WordUpdate, options?: RequestInit) => Promise<Word>;
export declare const getUpdateWordMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof updateWord>>, TError, {
        id: number;
        data: BodyType<WordUpdate>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof updateWord>>, TError, {
    id: number;
    data: BodyType<WordUpdate>;
}, TContext>;
export type UpdateWordMutationResult = NonNullable<Awaited<ReturnType<typeof updateWord>>>;
export type UpdateWordMutationBody = BodyType<WordUpdate>;
export type UpdateWordMutationError = ErrorType<unknown>;
/**
* @summary Update a vocabulary word
*/
export declare const useUpdateWord: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof updateWord>>, TError, {
        id: number;
        data: BodyType<WordUpdate>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof updateWord>>, TError, {
    id: number;
    data: BodyType<WordUpdate>;
}, TContext>;
export declare const getDeleteWordUrl: (id: number) => string;
/**
 * @summary Delete a vocabulary word
 */
export declare const deleteWord: (id: number, options?: RequestInit) => Promise<void>;
export declare const getDeleteWordMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof deleteWord>>, TError, {
        id: number;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof deleteWord>>, TError, {
    id: number;
}, TContext>;
export type DeleteWordMutationResult = NonNullable<Awaited<ReturnType<typeof deleteWord>>>;
export type DeleteWordMutationError = ErrorType<unknown>;
/**
* @summary Delete a vocabulary word
*/
export declare const useDeleteWord: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof deleteWord>>, TError, {
        id: number;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof deleteWord>>, TError, {
    id: number;
}, TContext>;
export declare const getListGrammarTopicsUrl: () => string;
/**
 * @summary List grammar topics
 */
export declare const listGrammarTopics: (options?: RequestInit) => Promise<GrammarTopic[]>;
export declare const getListGrammarTopicsQueryKey: () => readonly ["/api/grammar-topics"];
export declare const getListGrammarTopicsQueryOptions: <TData = Awaited<ReturnType<typeof listGrammarTopics>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listGrammarTopics>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof listGrammarTopics>>, TError, TData> & {
    queryKey: QueryKey;
};
export type ListGrammarTopicsQueryResult = NonNullable<Awaited<ReturnType<typeof listGrammarTopics>>>;
export type ListGrammarTopicsQueryError = ErrorType<unknown>;
/**
 * @summary List grammar topics
 */
export declare function useListGrammarTopics<TData = Awaited<ReturnType<typeof listGrammarTopics>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listGrammarTopics>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getCreateGrammarTopicUrl: () => string;
/**
 * @summary Create a grammar topic
 */
export declare const createGrammarTopic: (grammarTopicInput: GrammarTopicInput, options?: RequestInit) => Promise<GrammarTopic>;
export declare const getCreateGrammarTopicMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof createGrammarTopic>>, TError, {
        data: BodyType<GrammarTopicInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof createGrammarTopic>>, TError, {
    data: BodyType<GrammarTopicInput>;
}, TContext>;
export type CreateGrammarTopicMutationResult = NonNullable<Awaited<ReturnType<typeof createGrammarTopic>>>;
export type CreateGrammarTopicMutationBody = BodyType<GrammarTopicInput>;
export type CreateGrammarTopicMutationError = ErrorType<unknown>;
/**
* @summary Create a grammar topic
*/
export declare const useCreateGrammarTopic: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof createGrammarTopic>>, TError, {
        data: BodyType<GrammarTopicInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof createGrammarTopic>>, TError, {
    data: BodyType<GrammarTopicInput>;
}, TContext>;
export declare const getGetGrammarTopicUrl: (id: number) => string;
/**
 * @summary Get a grammar topic
 */
export declare const getGrammarTopic: (id: number, options?: RequestInit) => Promise<GrammarTopic>;
export declare const getGetGrammarTopicQueryKey: (id: number) => readonly [`/api/grammar-topics/${number}`];
export declare const getGetGrammarTopicQueryOptions: <TData = Awaited<ReturnType<typeof getGrammarTopic>>, TError = ErrorType<unknown>>(id: number, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getGrammarTopic>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof getGrammarTopic>>, TError, TData> & {
    queryKey: QueryKey;
};
export type GetGrammarTopicQueryResult = NonNullable<Awaited<ReturnType<typeof getGrammarTopic>>>;
export type GetGrammarTopicQueryError = ErrorType<unknown>;
/**
 * @summary Get a grammar topic
 */
export declare function useGetGrammarTopic<TData = Awaited<ReturnType<typeof getGrammarTopic>>, TError = ErrorType<unknown>>(id: number, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getGrammarTopic>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getUpdateGrammarTopicUrl: (id: number) => string;
/**
 * @summary Update a grammar topic
 */
export declare const updateGrammarTopic: (id: number, grammarTopicUpdate: GrammarTopicUpdate, options?: RequestInit) => Promise<GrammarTopic>;
export declare const getUpdateGrammarTopicMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof updateGrammarTopic>>, TError, {
        id: number;
        data: BodyType<GrammarTopicUpdate>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof updateGrammarTopic>>, TError, {
    id: number;
    data: BodyType<GrammarTopicUpdate>;
}, TContext>;
export type UpdateGrammarTopicMutationResult = NonNullable<Awaited<ReturnType<typeof updateGrammarTopic>>>;
export type UpdateGrammarTopicMutationBody = BodyType<GrammarTopicUpdate>;
export type UpdateGrammarTopicMutationError = ErrorType<unknown>;
/**
* @summary Update a grammar topic
*/
export declare const useUpdateGrammarTopic: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof updateGrammarTopic>>, TError, {
        id: number;
        data: BodyType<GrammarTopicUpdate>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof updateGrammarTopic>>, TError, {
    id: number;
    data: BodyType<GrammarTopicUpdate>;
}, TContext>;
export declare const getDeleteGrammarTopicUrl: (id: number) => string;
/**
 * @summary Delete a grammar topic
 */
export declare const deleteGrammarTopic: (id: number, options?: RequestInit) => Promise<void>;
export declare const getDeleteGrammarTopicMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof deleteGrammarTopic>>, TError, {
        id: number;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof deleteGrammarTopic>>, TError, {
    id: number;
}, TContext>;
export type DeleteGrammarTopicMutationResult = NonNullable<Awaited<ReturnType<typeof deleteGrammarTopic>>>;
export type DeleteGrammarTopicMutationError = ErrorType<unknown>;
/**
* @summary Delete a grammar topic
*/
export declare const useDeleteGrammarTopic: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof deleteGrammarTopic>>, TError, {
        id: number;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof deleteGrammarTopic>>, TError, {
    id: number;
}, TContext>;
export declare const getListExercisesUrl: (params?: ListExercisesParams) => string;
/**
 * @summary List exercises
 */
export declare const listExercises: (params?: ListExercisesParams, options?: RequestInit) => Promise<Exercise[]>;
export declare const getListExercisesQueryKey: (params?: ListExercisesParams) => readonly ["/api/exercises", ...ListExercisesParams[]];
export declare const getListExercisesQueryOptions: <TData = Awaited<ReturnType<typeof listExercises>>, TError = ErrorType<unknown>>(params?: ListExercisesParams, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listExercises>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof listExercises>>, TError, TData> & {
    queryKey: QueryKey;
};
export type ListExercisesQueryResult = NonNullable<Awaited<ReturnType<typeof listExercises>>>;
export type ListExercisesQueryError = ErrorType<unknown>;
/**
 * @summary List exercises
 */
export declare function useListExercises<TData = Awaited<ReturnType<typeof listExercises>>, TError = ErrorType<unknown>>(params?: ListExercisesParams, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listExercises>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getCreateExerciseUrl: () => string;
/**
 * @summary Create an exercise
 */
export declare const createExercise: (exerciseInput: ExerciseInput, options?: RequestInit) => Promise<Exercise>;
export declare const getCreateExerciseMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof createExercise>>, TError, {
        data: BodyType<ExerciseInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof createExercise>>, TError, {
    data: BodyType<ExerciseInput>;
}, TContext>;
export type CreateExerciseMutationResult = NonNullable<Awaited<ReturnType<typeof createExercise>>>;
export type CreateExerciseMutationBody = BodyType<ExerciseInput>;
export type CreateExerciseMutationError = ErrorType<unknown>;
/**
* @summary Create an exercise
*/
export declare const useCreateExercise: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof createExercise>>, TError, {
        data: BodyType<ExerciseInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof createExercise>>, TError, {
    data: BodyType<ExerciseInput>;
}, TContext>;
export declare const getUpdateExerciseUrl: (id: number) => string;
/**
 * @summary Update an exercise
 */
export declare const updateExercise: (id: number, exerciseUpdate: ExerciseUpdate, options?: RequestInit) => Promise<Exercise>;
export declare const getUpdateExerciseMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof updateExercise>>, TError, {
        id: number;
        data: BodyType<ExerciseUpdate>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof updateExercise>>, TError, {
    id: number;
    data: BodyType<ExerciseUpdate>;
}, TContext>;
export type UpdateExerciseMutationResult = NonNullable<Awaited<ReturnType<typeof updateExercise>>>;
export type UpdateExerciseMutationBody = BodyType<ExerciseUpdate>;
export type UpdateExerciseMutationError = ErrorType<unknown>;
/**
* @summary Update an exercise
*/
export declare const useUpdateExercise: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof updateExercise>>, TError, {
        id: number;
        data: BodyType<ExerciseUpdate>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof updateExercise>>, TError, {
    id: number;
    data: BodyType<ExerciseUpdate>;
}, TContext>;
export declare const getDeleteExerciseUrl: (id: number) => string;
/**
 * @summary Delete an exercise
 */
export declare const deleteExercise: (id: number, options?: RequestInit) => Promise<void>;
export declare const getDeleteExerciseMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof deleteExercise>>, TError, {
        id: number;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof deleteExercise>>, TError, {
    id: number;
}, TContext>;
export type DeleteExerciseMutationResult = NonNullable<Awaited<ReturnType<typeof deleteExercise>>>;
export type DeleteExerciseMutationError = ErrorType<unknown>;
/**
* @summary Delete an exercise
*/
export declare const useDeleteExercise: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof deleteExercise>>, TError, {
        id: number;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof deleteExercise>>, TError, {
    id: number;
}, TContext>;
export declare const getListStudentsUrl: () => string;
/**
 * @summary List all students
 */
export declare const listStudents: (options?: RequestInit) => Promise<Student[]>;
export declare const getListStudentsQueryKey: () => readonly ["/api/students"];
export declare const getListStudentsQueryOptions: <TData = Awaited<ReturnType<typeof listStudents>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listStudents>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof listStudents>>, TError, TData> & {
    queryKey: QueryKey;
};
export type ListStudentsQueryResult = NonNullable<Awaited<ReturnType<typeof listStudents>>>;
export type ListStudentsQueryError = ErrorType<unknown>;
/**
 * @summary List all students
 */
export declare function useListStudents<TData = Awaited<ReturnType<typeof listStudents>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listStudents>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getCreateStudentUrl: () => string;
/**
 * @summary Register a student
 */
export declare const createStudent: (studentInput: StudentInput, options?: RequestInit) => Promise<Student>;
export declare const getCreateStudentMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof createStudent>>, TError, {
        data: BodyType<StudentInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof createStudent>>, TError, {
    data: BodyType<StudentInput>;
}, TContext>;
export type CreateStudentMutationResult = NonNullable<Awaited<ReturnType<typeof createStudent>>>;
export type CreateStudentMutationBody = BodyType<StudentInput>;
export type CreateStudentMutationError = ErrorType<unknown>;
/**
* @summary Register a student
*/
export declare const useCreateStudent: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof createStudent>>, TError, {
        data: BodyType<StudentInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof createStudent>>, TError, {
    data: BodyType<StudentInput>;
}, TContext>;
export declare const getLookupStudentUrl: () => string;
/**
 * @summary Find or create an A1 student by name and student number
 */
export declare const lookupStudent: (studentLookupInput: StudentLookupInput, options?: RequestInit) => Promise<Student>;
export declare const getLookupStudentMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof lookupStudent>>, TError, {
        data: BodyType<StudentLookupInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof lookupStudent>>, TError, {
    data: BodyType<StudentLookupInput>;
}, TContext>;
export type LookupStudentMutationResult = NonNullable<Awaited<ReturnType<typeof lookupStudent>>>;
export type LookupStudentMutationBody = BodyType<StudentLookupInput>;
export type LookupStudentMutationError = ErrorType<unknown>;
/**
* @summary Find or create an A1 student by name and student number
*/
export declare const useLookupStudent: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof lookupStudent>>, TError, {
        data: BodyType<StudentLookupInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof lookupStudent>>, TError, {
    data: BodyType<StudentLookupInput>;
}, TContext>;
export declare const getListStudentsSummaryUrl: () => string;
/**
 * @summary List A1 students with aggregated activity stats
 */
export declare const listStudentsSummary: (options?: RequestInit) => Promise<StudentSummary[]>;
export declare const getListStudentsSummaryQueryKey: () => readonly ["/api/students/summary"];
export declare const getListStudentsSummaryQueryOptions: <TData = Awaited<ReturnType<typeof listStudentsSummary>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listStudentsSummary>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof listStudentsSummary>>, TError, TData> & {
    queryKey: QueryKey;
};
export type ListStudentsSummaryQueryResult = NonNullable<Awaited<ReturnType<typeof listStudentsSummary>>>;
export type ListStudentsSummaryQueryError = ErrorType<unknown>;
/**
 * @summary List A1 students with aggregated activity stats
 */
export declare function useListStudentsSummary<TData = Awaited<ReturnType<typeof listStudentsSummary>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listStudentsSummary>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getListStudentDuplicatesUrl: () => string;
/**
 * @summary Find A1 student accounts with the same studentNumber
 */
export declare const listStudentDuplicates: (options?: RequestInit) => Promise<StudentDuplicateGroup[]>;
export declare const getListStudentDuplicatesQueryKey: () => readonly ["/api/students/duplicates"];
export declare const getListStudentDuplicatesQueryOptions: <TData = Awaited<ReturnType<typeof listStudentDuplicates>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listStudentDuplicates>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof listStudentDuplicates>>, TError, TData> & {
    queryKey: QueryKey;
};
export type ListStudentDuplicatesQueryResult = NonNullable<Awaited<ReturnType<typeof listStudentDuplicates>>>;
export type ListStudentDuplicatesQueryError = ErrorType<unknown>;
/**
 * @summary Find A1 student accounts with the same studentNumber
 */
export declare function useListStudentDuplicates<TData = Awaited<ReturnType<typeof listStudentDuplicates>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listStudentDuplicates>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getMergeStudentUrl: (id: number) => string;
/**
 * @summary Merge a student account into another, reassigning all data to the target
 */
export declare const mergeStudent: (id: number, mergeStudentInput: MergeStudentInput, options?: RequestInit) => Promise<Student>;
export declare const getMergeStudentMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof mergeStudent>>, TError, {
        id: number;
        data: BodyType<MergeStudentInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof mergeStudent>>, TError, {
    id: number;
    data: BodyType<MergeStudentInput>;
}, TContext>;
export type MergeStudentMutationResult = NonNullable<Awaited<ReturnType<typeof mergeStudent>>>;
export type MergeStudentMutationBody = BodyType<MergeStudentInput>;
export type MergeStudentMutationError = ErrorType<unknown>;
/**
* @summary Merge a student account into another, reassigning all data to the target
*/
export declare const useMergeStudent: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof mergeStudent>>, TError, {
        id: number;
        data: BodyType<MergeStudentInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof mergeStudent>>, TError, {
    id: number;
    data: BodyType<MergeStudentInput>;
}, TContext>;
export declare const getGetStudentUrl: (id: number) => string;
/**
 * @summary Get a student
 */
export declare const getStudent: (id: number, options?: RequestInit) => Promise<Student>;
export declare const getGetStudentQueryKey: (id: number) => readonly [`/api/students/${number}`];
export declare const getGetStudentQueryOptions: <TData = Awaited<ReturnType<typeof getStudent>>, TError = ErrorType<unknown>>(id: number, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getStudent>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof getStudent>>, TError, TData> & {
    queryKey: QueryKey;
};
export type GetStudentQueryResult = NonNullable<Awaited<ReturnType<typeof getStudent>>>;
export type GetStudentQueryError = ErrorType<unknown>;
/**
 * @summary Get a student
 */
export declare function useGetStudent<TData = Awaited<ReturnType<typeof getStudent>>, TError = ErrorType<unknown>>(id: number, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getStudent>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getUpdateStudentUrl: (id: number) => string;
/**
 * @summary Update a student
 */
export declare const updateStudent: (id: number, studentUpdate: StudentUpdate, options?: RequestInit) => Promise<Student>;
export declare const getUpdateStudentMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof updateStudent>>, TError, {
        id: number;
        data: BodyType<StudentUpdate>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof updateStudent>>, TError, {
    id: number;
    data: BodyType<StudentUpdate>;
}, TContext>;
export type UpdateStudentMutationResult = NonNullable<Awaited<ReturnType<typeof updateStudent>>>;
export type UpdateStudentMutationBody = BodyType<StudentUpdate>;
export type UpdateStudentMutationError = ErrorType<unknown>;
/**
* @summary Update a student
*/
export declare const useUpdateStudent: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof updateStudent>>, TError, {
        id: number;
        data: BodyType<StudentUpdate>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof updateStudent>>, TError, {
    id: number;
    data: BodyType<StudentUpdate>;
}, TContext>;
export declare const getDeleteStudentUrl: (id: number) => string;
/**
 * @summary Delete a student
 */
export declare const deleteStudent: (id: number, options?: RequestInit) => Promise<void>;
export declare const getDeleteStudentMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof deleteStudent>>, TError, {
        id: number;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof deleteStudent>>, TError, {
    id: number;
}, TContext>;
export type DeleteStudentMutationResult = NonNullable<Awaited<ReturnType<typeof deleteStudent>>>;
export type DeleteStudentMutationError = ErrorType<unknown>;
/**
* @summary Delete a student
*/
export declare const useDeleteStudent: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof deleteStudent>>, TError, {
        id: number;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof deleteStudent>>, TError, {
    id: number;
}, TContext>;
export declare const getListProgressUrl: (params?: ListProgressParams) => string;
/**
 * @summary List progress records
 */
export declare const listProgress: (params?: ListProgressParams, options?: RequestInit) => Promise<Progress[]>;
export declare const getListProgressQueryKey: (params?: ListProgressParams) => readonly ["/api/progress", ...ListProgressParams[]];
export declare const getListProgressQueryOptions: <TData = Awaited<ReturnType<typeof listProgress>>, TError = ErrorType<unknown>>(params?: ListProgressParams, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listProgress>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof listProgress>>, TError, TData> & {
    queryKey: QueryKey;
};
export type ListProgressQueryResult = NonNullable<Awaited<ReturnType<typeof listProgress>>>;
export type ListProgressQueryError = ErrorType<unknown>;
/**
 * @summary List progress records
 */
export declare function useListProgress<TData = Awaited<ReturnType<typeof listProgress>>, TError = ErrorType<unknown>>(params?: ListProgressParams, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listProgress>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getRecordProgressUrl: () => string;
/**
 * @summary Record a student's progress
 */
export declare const recordProgress: (progressInput: ProgressInput, options?: RequestInit) => Promise<Progress>;
export declare const getRecordProgressMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof recordProgress>>, TError, {
        data: BodyType<ProgressInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof recordProgress>>, TError, {
    data: BodyType<ProgressInput>;
}, TContext>;
export type RecordProgressMutationResult = NonNullable<Awaited<ReturnType<typeof recordProgress>>>;
export type RecordProgressMutationBody = BodyType<ProgressInput>;
export type RecordProgressMutationError = ErrorType<unknown>;
/**
* @summary Record a student's progress
*/
export declare const useRecordProgress: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof recordProgress>>, TError, {
        data: BodyType<ProgressInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof recordProgress>>, TError, {
    data: BodyType<ProgressInput>;
}, TContext>;
export declare const getListQuizResultsUrl: (params?: ListQuizResultsParams) => string;
/**
 * @summary List quiz results
 */
export declare const listQuizResults: (params?: ListQuizResultsParams, options?: RequestInit) => Promise<QuizResult[]>;
export declare const getListQuizResultsQueryKey: (params?: ListQuizResultsParams) => readonly ["/api/quiz-results", ...ListQuizResultsParams[]];
export declare const getListQuizResultsQueryOptions: <TData = Awaited<ReturnType<typeof listQuizResults>>, TError = ErrorType<unknown>>(params?: ListQuizResultsParams, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listQuizResults>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof listQuizResults>>, TError, TData> & {
    queryKey: QueryKey;
};
export type ListQuizResultsQueryResult = NonNullable<Awaited<ReturnType<typeof listQuizResults>>>;
export type ListQuizResultsQueryError = ErrorType<unknown>;
/**
 * @summary List quiz results
 */
export declare function useListQuizResults<TData = Awaited<ReturnType<typeof listQuizResults>>, TError = ErrorType<unknown>>(params?: ListQuizResultsParams, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listQuizResults>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getSubmitQuizResultUrl: () => string;
/**
 * @summary Submit a quiz result
 */
export declare const submitQuizResult: (quizResultInput: QuizResultInput, options?: RequestInit) => Promise<QuizResult>;
export declare const getSubmitQuizResultMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof submitQuizResult>>, TError, {
        data: BodyType<QuizResultInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof submitQuizResult>>, TError, {
    data: BodyType<QuizResultInput>;
}, TContext>;
export type SubmitQuizResultMutationResult = NonNullable<Awaited<ReturnType<typeof submitQuizResult>>>;
export type SubmitQuizResultMutationBody = BodyType<QuizResultInput>;
export type SubmitQuizResultMutationError = ErrorType<unknown>;
/**
* @summary Submit a quiz result
*/
export declare const useSubmitQuizResult: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof submitQuizResult>>, TError, {
        data: BodyType<QuizResultInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof submitQuizResult>>, TError, {
    data: BodyType<QuizResultInput>;
}, TContext>;
export declare const getGetQuizResultUrl: (id: number) => string;
/**
 * @summary Get a quiz result with per-question answer details
 */
export declare const getQuizResult: (id: number, options?: RequestInit) => Promise<QuizResultDetail>;
export declare const getGetQuizResultQueryKey: (id: number) => readonly [`/api/quiz-results/${number}`];
export declare const getGetQuizResultQueryOptions: <TData = Awaited<ReturnType<typeof getQuizResult>>, TError = ErrorType<void>>(id: number, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getQuizResult>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof getQuizResult>>, TError, TData> & {
    queryKey: QueryKey;
};
export type GetQuizResultQueryResult = NonNullable<Awaited<ReturnType<typeof getQuizResult>>>;
export type GetQuizResultQueryError = ErrorType<void>;
/**
 * @summary Get a quiz result with per-question answer details
 */
export declare function useGetQuizResult<TData = Awaited<ReturnType<typeof getQuizResult>>, TError = ErrorType<void>>(id: number, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getQuizResult>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getGetWordTestProgressUrl: (params: GetWordTestProgressParams) => string;
/**
 * @summary Get word test progress for a student
 */
export declare const getWordTestProgress: (params: GetWordTestProgressParams, options?: RequestInit) => Promise<WordTestProgress>;
export declare const getGetWordTestProgressQueryKey: (params?: GetWordTestProgressParams) => readonly ["/api/word-test/progress", ...GetWordTestProgressParams[]];
export declare const getGetWordTestProgressQueryOptions: <TData = Awaited<ReturnType<typeof getWordTestProgress>>, TError = ErrorType<unknown>>(params: GetWordTestProgressParams, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getWordTestProgress>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof getWordTestProgress>>, TError, TData> & {
    queryKey: QueryKey;
};
export type GetWordTestProgressQueryResult = NonNullable<Awaited<ReturnType<typeof getWordTestProgress>>>;
export type GetWordTestProgressQueryError = ErrorType<unknown>;
/**
 * @summary Get word test progress for a student
 */
export declare function useGetWordTestProgress<TData = Awaited<ReturnType<typeof getWordTestProgress>>, TError = ErrorType<unknown>>(params: GetWordTestProgressParams, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getWordTestProgress>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getMasterWordUrl: (wordId: number) => string;
/**
 * @summary Mark a word as mastered
 */
export declare const masterWord: (wordId: number, wordTestMasterInput: WordTestMasterInput, options?: RequestInit) => Promise<WordTestProgress>;
export declare const getMasterWordMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof masterWord>>, TError, {
        wordId: number;
        data: BodyType<WordTestMasterInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof masterWord>>, TError, {
    wordId: number;
    data: BodyType<WordTestMasterInput>;
}, TContext>;
export type MasterWordMutationResult = NonNullable<Awaited<ReturnType<typeof masterWord>>>;
export type MasterWordMutationBody = BodyType<WordTestMasterInput>;
export type MasterWordMutationError = ErrorType<unknown>;
/**
* @summary Mark a word as mastered
*/
export declare const useMasterWord: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof masterWord>>, TError, {
        wordId: number;
        data: BodyType<WordTestMasterInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof masterWord>>, TError, {
    wordId: number;
    data: BodyType<WordTestMasterInput>;
}, TContext>;
export declare const getSubmitWordTestUrl: () => string;
/**
 * @summary Submit completed word test
 */
export declare const submitWordTest: (wordTestSubmitInput: WordTestSubmitInput, options?: RequestInit) => Promise<WordTestSubmission>;
export declare const getSubmitWordTestMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof submitWordTest>>, TError, {
        data: BodyType<WordTestSubmitInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof submitWordTest>>, TError, {
    data: BodyType<WordTestSubmitInput>;
}, TContext>;
export type SubmitWordTestMutationResult = NonNullable<Awaited<ReturnType<typeof submitWordTest>>>;
export type SubmitWordTestMutationBody = BodyType<WordTestSubmitInput>;
export type SubmitWordTestMutationError = ErrorType<unknown>;
/**
* @summary Submit completed word test
*/
export declare const useSubmitWordTest: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof submitWordTest>>, TError, {
        data: BodyType<WordTestSubmitInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof submitWordTest>>, TError, {
    data: BodyType<WordTestSubmitInput>;
}, TContext>;
export declare const getGetWordGroupProgressUrl: (params: GetWordGroupProgressParams) => string;
/**
 * @summary Get A1 word group progress for a student
 */
export declare const getWordGroupProgress: (params: GetWordGroupProgressParams, options?: RequestInit) => Promise<WordGroupProgress>;
export declare const getGetWordGroupProgressQueryKey: (params?: GetWordGroupProgressParams) => readonly ["/api/word-test/group-progress", ...GetWordGroupProgressParams[]];
export declare const getGetWordGroupProgressQueryOptions: <TData = Awaited<ReturnType<typeof getWordGroupProgress>>, TError = ErrorType<unknown>>(params: GetWordGroupProgressParams, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getWordGroupProgress>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof getWordGroupProgress>>, TError, TData> & {
    queryKey: QueryKey;
};
export type GetWordGroupProgressQueryResult = NonNullable<Awaited<ReturnType<typeof getWordGroupProgress>>>;
export type GetWordGroupProgressQueryError = ErrorType<unknown>;
/**
 * @summary Get A1 word group progress for a student
 */
export declare function useGetWordGroupProgress<TData = Awaited<ReturnType<typeof getWordGroupProgress>>, TError = ErrorType<unknown>>(params: GetWordGroupProgressParams, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getWordGroupProgress>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getSubmitWordGroupUrl: () => string;
/**
 * @summary Submit a completed A1 word group
 */
export declare const submitWordGroup: (wordGroupSubmitInput: WordGroupSubmitInput, options?: RequestInit) => Promise<WordGroupSubmission>;
export declare const getSubmitWordGroupMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof submitWordGroup>>, TError, {
        data: BodyType<WordGroupSubmitInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof submitWordGroup>>, TError, {
    data: BodyType<WordGroupSubmitInput>;
}, TContext>;
export type SubmitWordGroupMutationResult = NonNullable<Awaited<ReturnType<typeof submitWordGroup>>>;
export type SubmitWordGroupMutationBody = BodyType<WordGroupSubmitInput>;
export type SubmitWordGroupMutationError = ErrorType<unknown>;
/**
* @summary Submit a completed A1 word group
*/
export declare const useSubmitWordGroup: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof submitWordGroup>>, TError, {
        data: BodyType<WordGroupSubmitInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof submitWordGroup>>, TError, {
    data: BodyType<WordGroupSubmitInput>;
}, TContext>;
export declare const getListWordTestSubmissionsUrl: (params?: ListWordTestSubmissionsParams) => string;
/**
 * @summary List all word test submissions (instructor)
 */
export declare const listWordTestSubmissions: (params?: ListWordTestSubmissionsParams, options?: RequestInit) => Promise<WordTestSubmission[]>;
export declare const getListWordTestSubmissionsQueryKey: (params?: ListWordTestSubmissionsParams) => readonly ["/api/word-test/submissions", ...ListWordTestSubmissionsParams[]];
export declare const getListWordTestSubmissionsQueryOptions: <TData = Awaited<ReturnType<typeof listWordTestSubmissions>>, TError = ErrorType<unknown>>(params?: ListWordTestSubmissionsParams, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listWordTestSubmissions>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof listWordTestSubmissions>>, TError, TData> & {
    queryKey: QueryKey;
};
export type ListWordTestSubmissionsQueryResult = NonNullable<Awaited<ReturnType<typeof listWordTestSubmissions>>>;
export type ListWordTestSubmissionsQueryError = ErrorType<unknown>;
/**
 * @summary List all word test submissions (instructor)
 */
export declare function useListWordTestSubmissions<TData = Awaited<ReturnType<typeof listWordTestSubmissions>>, TError = ErrorType<unknown>>(params?: ListWordTestSubmissionsParams, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listWordTestSubmissions>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getGetClassStatsUrl: () => string;
/**
 * @summary Get class-wide statistics
 */
export declare const getClassStats: (options?: RequestInit) => Promise<ClassStats>;
export declare const getGetClassStatsQueryKey: () => readonly ["/api/stats/class"];
export declare const getGetClassStatsQueryOptions: <TData = Awaited<ReturnType<typeof getClassStats>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getClassStats>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof getClassStats>>, TError, TData> & {
    queryKey: QueryKey;
};
export type GetClassStatsQueryResult = NonNullable<Awaited<ReturnType<typeof getClassStats>>>;
export type GetClassStatsQueryError = ErrorType<unknown>;
/**
 * @summary Get class-wide statistics
 */
export declare function useGetClassStats<TData = Awaited<ReturnType<typeof getClassStats>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getClassStats>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getGetVocabularyStatsUrl: () => string;
/**
 * @summary Get vocabulary statistics
 */
export declare const getVocabularyStats: (options?: RequestInit) => Promise<VocabularyStats>;
export declare const getGetVocabularyStatsQueryKey: () => readonly ["/api/stats/vocabulary"];
export declare const getGetVocabularyStatsQueryOptions: <TData = Awaited<ReturnType<typeof getVocabularyStats>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getVocabularyStats>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof getVocabularyStats>>, TError, TData> & {
    queryKey: QueryKey;
};
export type GetVocabularyStatsQueryResult = NonNullable<Awaited<ReturnType<typeof getVocabularyStats>>>;
export type GetVocabularyStatsQueryError = ErrorType<unknown>;
/**
 * @summary Get vocabulary statistics
 */
export declare function useGetVocabularyStats<TData = Awaited<ReturnType<typeof getVocabularyStats>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getVocabularyStats>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getGetStudentStatsUrl: (id: number) => string;
/**
 * @summary Get individual student statistics
 */
export declare const getStudentStats: (id: number, options?: RequestInit) => Promise<StudentStats>;
export declare const getGetStudentStatsQueryKey: (id: number) => readonly [`/api/stats/students/${number}`];
export declare const getGetStudentStatsQueryOptions: <TData = Awaited<ReturnType<typeof getStudentStats>>, TError = ErrorType<unknown>>(id: number, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getStudentStats>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof getStudentStats>>, TError, TData> & {
    queryKey: QueryKey;
};
export type GetStudentStatsQueryResult = NonNullable<Awaited<ReturnType<typeof getStudentStats>>>;
export type GetStudentStatsQueryError = ErrorType<unknown>;
/**
 * @summary Get individual student statistics
 */
export declare function useGetStudentStats<TData = Awaited<ReturnType<typeof getStudentStats>>, TError = ErrorType<unknown>>(id: number, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getStudentStats>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getListAssignmentsUrl: (params?: ListAssignmentsParams) => string;
/**
 * @summary List assignments
 */
export declare const listAssignments: (params?: ListAssignmentsParams, options?: RequestInit) => Promise<Assignment[]>;
export declare const getListAssignmentsQueryKey: (params?: ListAssignmentsParams) => readonly ["/api/assignments", ...ListAssignmentsParams[]];
export declare const getListAssignmentsQueryOptions: <TData = Awaited<ReturnType<typeof listAssignments>>, TError = ErrorType<unknown>>(params?: ListAssignmentsParams, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listAssignments>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof listAssignments>>, TError, TData> & {
    queryKey: QueryKey;
};
export type ListAssignmentsQueryResult = NonNullable<Awaited<ReturnType<typeof listAssignments>>>;
export type ListAssignmentsQueryError = ErrorType<unknown>;
/**
 * @summary List assignments
 */
export declare function useListAssignments<TData = Awaited<ReturnType<typeof listAssignments>>, TError = ErrorType<unknown>>(params?: ListAssignmentsParams, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listAssignments>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getCreateAssignmentUrl: () => string;
/**
 * @summary Create an assignment
 */
export declare const createAssignment: (assignmentInput: AssignmentInput, options?: RequestInit) => Promise<Assignment>;
export declare const getCreateAssignmentMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof createAssignment>>, TError, {
        data: BodyType<AssignmentInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof createAssignment>>, TError, {
    data: BodyType<AssignmentInput>;
}, TContext>;
export type CreateAssignmentMutationResult = NonNullable<Awaited<ReturnType<typeof createAssignment>>>;
export type CreateAssignmentMutationBody = BodyType<AssignmentInput>;
export type CreateAssignmentMutationError = ErrorType<unknown>;
/**
* @summary Create an assignment
*/
export declare const useCreateAssignment: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof createAssignment>>, TError, {
        data: BodyType<AssignmentInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof createAssignment>>, TError, {
    data: BodyType<AssignmentInput>;
}, TContext>;
export declare const getGetAssignmentUrl: (id: number) => string;
/**
 * @summary Get an assignment with its exercises
 */
export declare const getAssignment: (id: number, options?: RequestInit) => Promise<AssignmentDetail>;
export declare const getGetAssignmentQueryKey: (id: number) => readonly [`/api/assignments/${number}`];
export declare const getGetAssignmentQueryOptions: <TData = Awaited<ReturnType<typeof getAssignment>>, TError = ErrorType<unknown>>(id: number, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getAssignment>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof getAssignment>>, TError, TData> & {
    queryKey: QueryKey;
};
export type GetAssignmentQueryResult = NonNullable<Awaited<ReturnType<typeof getAssignment>>>;
export type GetAssignmentQueryError = ErrorType<unknown>;
/**
 * @summary Get an assignment with its exercises
 */
export declare function useGetAssignment<TData = Awaited<ReturnType<typeof getAssignment>>, TError = ErrorType<unknown>>(id: number, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getAssignment>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getUpdateAssignmentUrl: (id: number) => string;
/**
 * @summary Update an assignment
 */
export declare const updateAssignment: (id: number, assignmentUpdate: AssignmentUpdate, options?: RequestInit) => Promise<Assignment>;
export declare const getUpdateAssignmentMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof updateAssignment>>, TError, {
        id: number;
        data: BodyType<AssignmentUpdate>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof updateAssignment>>, TError, {
    id: number;
    data: BodyType<AssignmentUpdate>;
}, TContext>;
export type UpdateAssignmentMutationResult = NonNullable<Awaited<ReturnType<typeof updateAssignment>>>;
export type UpdateAssignmentMutationBody = BodyType<AssignmentUpdate>;
export type UpdateAssignmentMutationError = ErrorType<unknown>;
/**
* @summary Update an assignment
*/
export declare const useUpdateAssignment: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof updateAssignment>>, TError, {
        id: number;
        data: BodyType<AssignmentUpdate>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof updateAssignment>>, TError, {
    id: number;
    data: BodyType<AssignmentUpdate>;
}, TContext>;
export declare const getDeleteAssignmentUrl: (id: number) => string;
/**
 * @summary Delete an assignment
 */
export declare const deleteAssignment: (id: number, options?: RequestInit) => Promise<void>;
export declare const getDeleteAssignmentMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof deleteAssignment>>, TError, {
        id: number;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof deleteAssignment>>, TError, {
    id: number;
}, TContext>;
export type DeleteAssignmentMutationResult = NonNullable<Awaited<ReturnType<typeof deleteAssignment>>>;
export type DeleteAssignmentMutationError = ErrorType<unknown>;
/**
* @summary Delete an assignment
*/
export declare const useDeleteAssignment: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof deleteAssignment>>, TError, {
        id: number;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof deleteAssignment>>, TError, {
    id: number;
}, TContext>;
export declare const getListAssignmentResultsUrl: (params?: ListAssignmentResultsParams) => string;
/**
 * @summary List assignment results
 */
export declare const listAssignmentResults: (params?: ListAssignmentResultsParams, options?: RequestInit) => Promise<AssignmentResult[]>;
export declare const getListAssignmentResultsQueryKey: (params?: ListAssignmentResultsParams) => readonly ["/api/assignment-results", ...ListAssignmentResultsParams[]];
export declare const getListAssignmentResultsQueryOptions: <TData = Awaited<ReturnType<typeof listAssignmentResults>>, TError = ErrorType<unknown>>(params?: ListAssignmentResultsParams, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listAssignmentResults>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof listAssignmentResults>>, TError, TData> & {
    queryKey: QueryKey;
};
export type ListAssignmentResultsQueryResult = NonNullable<Awaited<ReturnType<typeof listAssignmentResults>>>;
export type ListAssignmentResultsQueryError = ErrorType<unknown>;
/**
 * @summary List assignment results
 */
export declare function useListAssignmentResults<TData = Awaited<ReturnType<typeof listAssignmentResults>>, TError = ErrorType<unknown>>(params?: ListAssignmentResultsParams, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listAssignmentResults>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getSubmitAssignmentResultUrl: () => string;
/**
 * @summary Submit an assignment result
 */
export declare const submitAssignmentResult: (assignmentResultInput: AssignmentResultInput, options?: RequestInit) => Promise<AssignmentResult>;
export declare const getSubmitAssignmentResultMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof submitAssignmentResult>>, TError, {
        data: BodyType<AssignmentResultInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof submitAssignmentResult>>, TError, {
    data: BodyType<AssignmentResultInput>;
}, TContext>;
export type SubmitAssignmentResultMutationResult = NonNullable<Awaited<ReturnType<typeof submitAssignmentResult>>>;
export type SubmitAssignmentResultMutationBody = BodyType<AssignmentResultInput>;
export type SubmitAssignmentResultMutationError = ErrorType<unknown>;
/**
* @summary Submit an assignment result
*/
export declare const useSubmitAssignmentResult: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof submitAssignmentResult>>, TError, {
        data: BodyType<AssignmentResultInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof submitAssignmentResult>>, TError, {
    data: BodyType<AssignmentResultInput>;
}, TContext>;
export declare const getGetGradeBookUrl: () => string;
/**
 * @summary Get the full gradebook for all students and assignments
 */
export declare const getGradeBook: (options?: RequestInit) => Promise<GradeBook>;
export declare const getGetGradeBookQueryKey: () => readonly ["/api/grade-book"];
export declare const getGetGradeBookQueryOptions: <TData = Awaited<ReturnType<typeof getGradeBook>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getGradeBook>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof getGradeBook>>, TError, TData> & {
    queryKey: QueryKey;
};
export type GetGradeBookQueryResult = NonNullable<Awaited<ReturnType<typeof getGradeBook>>>;
export type GetGradeBookQueryError = ErrorType<unknown>;
/**
 * @summary Get the full gradebook for all students and assignments
 */
export declare function useGetGradeBook<TData = Awaited<ReturnType<typeof getGradeBook>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getGradeBook>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getListWritingPromptsUrl: (params?: ListWritingPromptsParams) => string;
/**
 * @summary List writing prompts
 */
export declare const listWritingPrompts: (params?: ListWritingPromptsParams, options?: RequestInit) => Promise<WritingPrompt[]>;
export declare const getListWritingPromptsQueryKey: (params?: ListWritingPromptsParams) => readonly ["/api/writing-prompts", ...ListWritingPromptsParams[]];
export declare const getListWritingPromptsQueryOptions: <TData = Awaited<ReturnType<typeof listWritingPrompts>>, TError = ErrorType<unknown>>(params?: ListWritingPromptsParams, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listWritingPrompts>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof listWritingPrompts>>, TError, TData> & {
    queryKey: QueryKey;
};
export type ListWritingPromptsQueryResult = NonNullable<Awaited<ReturnType<typeof listWritingPrompts>>>;
export type ListWritingPromptsQueryError = ErrorType<unknown>;
/**
 * @summary List writing prompts
 */
export declare function useListWritingPrompts<TData = Awaited<ReturnType<typeof listWritingPrompts>>, TError = ErrorType<unknown>>(params?: ListWritingPromptsParams, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listWritingPrompts>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getCreateWritingPromptUrl: () => string;
/**
 * @summary Create a writing prompt
 */
export declare const createWritingPrompt: (writingPromptInput: WritingPromptInput, options?: RequestInit) => Promise<WritingPrompt>;
export declare const getCreateWritingPromptMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof createWritingPrompt>>, TError, {
        data: BodyType<WritingPromptInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof createWritingPrompt>>, TError, {
    data: BodyType<WritingPromptInput>;
}, TContext>;
export type CreateWritingPromptMutationResult = NonNullable<Awaited<ReturnType<typeof createWritingPrompt>>>;
export type CreateWritingPromptMutationBody = BodyType<WritingPromptInput>;
export type CreateWritingPromptMutationError = ErrorType<unknown>;
/**
* @summary Create a writing prompt
*/
export declare const useCreateWritingPrompt: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof createWritingPrompt>>, TError, {
        data: BodyType<WritingPromptInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof createWritingPrompt>>, TError, {
    data: BodyType<WritingPromptInput>;
}, TContext>;
export declare const getGetWritingPromptUrl: (id: number) => string;
/**
 * @summary Get a writing prompt by ID
 */
export declare const getWritingPrompt: (id: number, options?: RequestInit) => Promise<WritingPrompt>;
export declare const getGetWritingPromptQueryKey: (id: number) => readonly [`/api/writing-prompts/${number}`];
export declare const getGetWritingPromptQueryOptions: <TData = Awaited<ReturnType<typeof getWritingPrompt>>, TError = ErrorType<unknown>>(id: number, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getWritingPrompt>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof getWritingPrompt>>, TError, TData> & {
    queryKey: QueryKey;
};
export type GetWritingPromptQueryResult = NonNullable<Awaited<ReturnType<typeof getWritingPrompt>>>;
export type GetWritingPromptQueryError = ErrorType<unknown>;
/**
 * @summary Get a writing prompt by ID
 */
export declare function useGetWritingPrompt<TData = Awaited<ReturnType<typeof getWritingPrompt>>, TError = ErrorType<unknown>>(id: number, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getWritingPrompt>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getUpdateWritingPromptUrl: (id: number) => string;
/**
 * @summary Update a writing prompt
 */
export declare const updateWritingPrompt: (id: number, writingPromptUpdate: WritingPromptUpdate, options?: RequestInit) => Promise<WritingPrompt>;
export declare const getUpdateWritingPromptMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof updateWritingPrompt>>, TError, {
        id: number;
        data: BodyType<WritingPromptUpdate>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof updateWritingPrompt>>, TError, {
    id: number;
    data: BodyType<WritingPromptUpdate>;
}, TContext>;
export type UpdateWritingPromptMutationResult = NonNullable<Awaited<ReturnType<typeof updateWritingPrompt>>>;
export type UpdateWritingPromptMutationBody = BodyType<WritingPromptUpdate>;
export type UpdateWritingPromptMutationError = ErrorType<unknown>;
/**
* @summary Update a writing prompt
*/
export declare const useUpdateWritingPrompt: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof updateWritingPrompt>>, TError, {
        id: number;
        data: BodyType<WritingPromptUpdate>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof updateWritingPrompt>>, TError, {
    id: number;
    data: BodyType<WritingPromptUpdate>;
}, TContext>;
export declare const getDeleteWritingPromptUrl: (id: number) => string;
/**
 * @summary Delete a writing prompt
 */
export declare const deleteWritingPrompt: (id: number, options?: RequestInit) => Promise<void>;
export declare const getDeleteWritingPromptMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof deleteWritingPrompt>>, TError, {
        id: number;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof deleteWritingPrompt>>, TError, {
    id: number;
}, TContext>;
export type DeleteWritingPromptMutationResult = NonNullable<Awaited<ReturnType<typeof deleteWritingPrompt>>>;
export type DeleteWritingPromptMutationError = ErrorType<unknown>;
/**
* @summary Delete a writing prompt
*/
export declare const useDeleteWritingPrompt: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof deleteWritingPrompt>>, TError, {
        id: number;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof deleteWritingPrompt>>, TError, {
    id: number;
}, TContext>;
export declare const getListWritingSubmissionsUrl: (params?: ListWritingSubmissionsParams) => string;
/**
 * @summary List writing submissions
 */
export declare const listWritingSubmissions: (params?: ListWritingSubmissionsParams, options?: RequestInit) => Promise<WritingSubmission[]>;
export declare const getListWritingSubmissionsQueryKey: (params?: ListWritingSubmissionsParams) => readonly ["/api/writing-submissions", ...ListWritingSubmissionsParams[]];
export declare const getListWritingSubmissionsQueryOptions: <TData = Awaited<ReturnType<typeof listWritingSubmissions>>, TError = ErrorType<unknown>>(params?: ListWritingSubmissionsParams, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listWritingSubmissions>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof listWritingSubmissions>>, TError, TData> & {
    queryKey: QueryKey;
};
export type ListWritingSubmissionsQueryResult = NonNullable<Awaited<ReturnType<typeof listWritingSubmissions>>>;
export type ListWritingSubmissionsQueryError = ErrorType<unknown>;
/**
 * @summary List writing submissions
 */
export declare function useListWritingSubmissions<TData = Awaited<ReturnType<typeof listWritingSubmissions>>, TError = ErrorType<unknown>>(params?: ListWritingSubmissionsParams, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listWritingSubmissions>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getSubmitWritingUrl: () => string;
/**
 * @summary Submit a writing response
 */
export declare const submitWriting: (writingSubmissionInput: WritingSubmissionInput, options?: RequestInit) => Promise<WritingSubmission>;
export declare const getSubmitWritingMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof submitWriting>>, TError, {
        data: BodyType<WritingSubmissionInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof submitWriting>>, TError, {
    data: BodyType<WritingSubmissionInput>;
}, TContext>;
export type SubmitWritingMutationResult = NonNullable<Awaited<ReturnType<typeof submitWriting>>>;
export type SubmitWritingMutationBody = BodyType<WritingSubmissionInput>;
export type SubmitWritingMutationError = ErrorType<unknown>;
/**
* @summary Submit a writing response
*/
export declare const useSubmitWriting: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof submitWriting>>, TError, {
        data: BodyType<WritingSubmissionInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof submitWriting>>, TError, {
    data: BodyType<WritingSubmissionInput>;
}, TContext>;
export declare const getGradeWritingSubmissionUrl: (id: number) => string;
/**
 * @summary Grade a writing submission (instructor)
 */
export declare const gradeWritingSubmission: (id: number, writingSubmissionGrade: WritingSubmissionGrade, options?: RequestInit) => Promise<WritingSubmission>;
export declare const getGradeWritingSubmissionMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof gradeWritingSubmission>>, TError, {
        id: number;
        data: BodyType<WritingSubmissionGrade>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof gradeWritingSubmission>>, TError, {
    id: number;
    data: BodyType<WritingSubmissionGrade>;
}, TContext>;
export type GradeWritingSubmissionMutationResult = NonNullable<Awaited<ReturnType<typeof gradeWritingSubmission>>>;
export type GradeWritingSubmissionMutationBody = BodyType<WritingSubmissionGrade>;
export type GradeWritingSubmissionMutationError = ErrorType<unknown>;
/**
* @summary Grade a writing submission (instructor)
*/
export declare const useGradeWritingSubmission: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof gradeWritingSubmission>>, TError, {
        id: number;
        data: BodyType<WritingSubmissionGrade>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof gradeWritingSubmission>>, TError, {
    id: number;
    data: BodyType<WritingSubmissionGrade>;
}, TContext>;
export declare const getAiGradeWritingSubmissionUrl: (id: number) => string;
/**
 * @summary Auto-grade a writing submission using AI
 */
export declare const aiGradeWritingSubmission: (id: number, options?: RequestInit) => Promise<WritingSubmission>;
export declare const getAiGradeWritingSubmissionMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof aiGradeWritingSubmission>>, TError, {
        id: number;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof aiGradeWritingSubmission>>, TError, {
    id: number;
}, TContext>;
export type AiGradeWritingSubmissionMutationResult = NonNullable<Awaited<ReturnType<typeof aiGradeWritingSubmission>>>;
export type AiGradeWritingSubmissionMutationError = ErrorType<unknown>;
/**
* @summary Auto-grade a writing submission using AI
*/
export declare const useAiGradeWritingSubmission: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof aiGradeWritingSubmission>>, TError, {
        id: number;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof aiGradeWritingSubmission>>, TError, {
    id: number;
}, TContext>;
export declare const getGenerateTtsUrl: () => string;
/**
 * @summary Generate speech audio from text (TTS)
 */
export declare const generateTts: (ttsInput: TtsInput, options?: RequestInit) => Promise<Blob>;
export declare const getGenerateTtsMutationOptions: <TError = ErrorType<TtsError>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof generateTts>>, TError, {
        data: BodyType<TtsInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof generateTts>>, TError, {
    data: BodyType<TtsInput>;
}, TContext>;
export type GenerateTtsMutationResult = NonNullable<Awaited<ReturnType<typeof generateTts>>>;
export type GenerateTtsMutationBody = BodyType<TtsInput>;
export type GenerateTtsMutationError = ErrorType<TtsError>;
/**
* @summary Generate speech audio from text (TTS)
*/
export declare const useGenerateTts: <TError = ErrorType<TtsError>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof generateTts>>, TError, {
        data: BodyType<TtsInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof generateTts>>, TError, {
    data: BodyType<TtsInput>;
}, TContext>;
export declare const getVerifyA2ClassCodeUrl: () => string;
/**
 * @summary Verify A2 class access code
 */
export declare const verifyA2ClassCode: (classCodeInput: ClassCodeInput, options?: RequestInit) => Promise<AuthResult>;
export declare const getVerifyA2ClassCodeMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof verifyA2ClassCode>>, TError, {
        data: BodyType<ClassCodeInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof verifyA2ClassCode>>, TError, {
    data: BodyType<ClassCodeInput>;
}, TContext>;
export type VerifyA2ClassCodeMutationResult = NonNullable<Awaited<ReturnType<typeof verifyA2ClassCode>>>;
export type VerifyA2ClassCodeMutationBody = BodyType<ClassCodeInput>;
export type VerifyA2ClassCodeMutationError = ErrorType<unknown>;
/**
* @summary Verify A2 class access code
*/
export declare const useVerifyA2ClassCode: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof verifyA2ClassCode>>, TError, {
        data: BodyType<ClassCodeInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof verifyA2ClassCode>>, TError, {
    data: BodyType<ClassCodeInput>;
}, TContext>;
export declare const getListA2GrammarTopicsUrl: () => string;
/**
 * @summary List A2 grammar topics
 */
export declare const listA2GrammarTopics: (options?: RequestInit) => Promise<GrammarTopic[]>;
export declare const getListA2GrammarTopicsQueryKey: () => readonly ["/api/a2/grammar"];
export declare const getListA2GrammarTopicsQueryOptions: <TData = Awaited<ReturnType<typeof listA2GrammarTopics>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listA2GrammarTopics>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof listA2GrammarTopics>>, TError, TData> & {
    queryKey: QueryKey;
};
export type ListA2GrammarTopicsQueryResult = NonNullable<Awaited<ReturnType<typeof listA2GrammarTopics>>>;
export type ListA2GrammarTopicsQueryError = ErrorType<unknown>;
/**
 * @summary List A2 grammar topics
 */
export declare function useListA2GrammarTopics<TData = Awaited<ReturnType<typeof listA2GrammarTopics>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listA2GrammarTopics>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getCreateA2GrammarTopicUrl: () => string;
/**
 * @summary Create an A2 grammar topic
 */
export declare const createA2GrammarTopic: (grammarTopicInput: GrammarTopicInput, options?: RequestInit) => Promise<GrammarTopic>;
export declare const getCreateA2GrammarTopicMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof createA2GrammarTopic>>, TError, {
        data: BodyType<GrammarTopicInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof createA2GrammarTopic>>, TError, {
    data: BodyType<GrammarTopicInput>;
}, TContext>;
export type CreateA2GrammarTopicMutationResult = NonNullable<Awaited<ReturnType<typeof createA2GrammarTopic>>>;
export type CreateA2GrammarTopicMutationBody = BodyType<GrammarTopicInput>;
export type CreateA2GrammarTopicMutationError = ErrorType<unknown>;
/**
* @summary Create an A2 grammar topic
*/
export declare const useCreateA2GrammarTopic: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof createA2GrammarTopic>>, TError, {
        data: BodyType<GrammarTopicInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof createA2GrammarTopic>>, TError, {
    data: BodyType<GrammarTopicInput>;
}, TContext>;
export declare const getGetA2GrammarTopicUrl: (id: number) => string;
/**
 * @summary Get an A2 grammar topic
 */
export declare const getA2GrammarTopic: (id: number, options?: RequestInit) => Promise<GrammarTopic>;
export declare const getGetA2GrammarTopicQueryKey: (id: number) => readonly [`/api/a2/grammar/${number}`];
export declare const getGetA2GrammarTopicQueryOptions: <TData = Awaited<ReturnType<typeof getA2GrammarTopic>>, TError = ErrorType<unknown>>(id: number, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getA2GrammarTopic>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof getA2GrammarTopic>>, TError, TData> & {
    queryKey: QueryKey;
};
export type GetA2GrammarTopicQueryResult = NonNullable<Awaited<ReturnType<typeof getA2GrammarTopic>>>;
export type GetA2GrammarTopicQueryError = ErrorType<unknown>;
/**
 * @summary Get an A2 grammar topic
 */
export declare function useGetA2GrammarTopic<TData = Awaited<ReturnType<typeof getA2GrammarTopic>>, TError = ErrorType<unknown>>(id: number, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getA2GrammarTopic>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getUpdateA2GrammarTopicUrl: (id: number) => string;
/**
 * @summary Update an A2 grammar topic
 */
export declare const updateA2GrammarTopic: (id: number, grammarTopicUpdate: GrammarTopicUpdate, options?: RequestInit) => Promise<GrammarTopic>;
export declare const getUpdateA2GrammarTopicMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof updateA2GrammarTopic>>, TError, {
        id: number;
        data: BodyType<GrammarTopicUpdate>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof updateA2GrammarTopic>>, TError, {
    id: number;
    data: BodyType<GrammarTopicUpdate>;
}, TContext>;
export type UpdateA2GrammarTopicMutationResult = NonNullable<Awaited<ReturnType<typeof updateA2GrammarTopic>>>;
export type UpdateA2GrammarTopicMutationBody = BodyType<GrammarTopicUpdate>;
export type UpdateA2GrammarTopicMutationError = ErrorType<unknown>;
/**
* @summary Update an A2 grammar topic
*/
export declare const useUpdateA2GrammarTopic: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof updateA2GrammarTopic>>, TError, {
        id: number;
        data: BodyType<GrammarTopicUpdate>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof updateA2GrammarTopic>>, TError, {
    id: number;
    data: BodyType<GrammarTopicUpdate>;
}, TContext>;
export declare const getDeleteA2GrammarTopicUrl: (id: number) => string;
/**
 * @summary Delete an A2 grammar topic
 */
export declare const deleteA2GrammarTopic: (id: number, options?: RequestInit) => Promise<void>;
export declare const getDeleteA2GrammarTopicMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof deleteA2GrammarTopic>>, TError, {
        id: number;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof deleteA2GrammarTopic>>, TError, {
    id: number;
}, TContext>;
export type DeleteA2GrammarTopicMutationResult = NonNullable<Awaited<ReturnType<typeof deleteA2GrammarTopic>>>;
export type DeleteA2GrammarTopicMutationError = ErrorType<unknown>;
/**
* @summary Delete an A2 grammar topic
*/
export declare const useDeleteA2GrammarTopic: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof deleteA2GrammarTopic>>, TError, {
        id: number;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof deleteA2GrammarTopic>>, TError, {
    id: number;
}, TContext>;
export declare const getGetA2WordGroupProgressUrl: (params: GetA2WordGroupProgressParams) => string;
/**
 * @summary Get A2 word group progress for a student
 */
export declare const getA2WordGroupProgress: (params: GetA2WordGroupProgressParams, options?: RequestInit) => Promise<A2WordGroupProgress>;
export declare const getGetA2WordGroupProgressQueryKey: (params?: GetA2WordGroupProgressParams) => readonly ["/api/a2/word-test/group-progress", ...GetA2WordGroupProgressParams[]];
export declare const getGetA2WordGroupProgressQueryOptions: <TData = Awaited<ReturnType<typeof getA2WordGroupProgress>>, TError = ErrorType<unknown>>(params: GetA2WordGroupProgressParams, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getA2WordGroupProgress>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof getA2WordGroupProgress>>, TError, TData> & {
    queryKey: QueryKey;
};
export type GetA2WordGroupProgressQueryResult = NonNullable<Awaited<ReturnType<typeof getA2WordGroupProgress>>>;
export type GetA2WordGroupProgressQueryError = ErrorType<unknown>;
/**
 * @summary Get A2 word group progress for a student
 */
export declare function useGetA2WordGroupProgress<TData = Awaited<ReturnType<typeof getA2WordGroupProgress>>, TError = ErrorType<unknown>>(params: GetA2WordGroupProgressParams, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getA2WordGroupProgress>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getSubmitA2WordGroupUrl: () => string;
/**
 * @summary Submit a completed word group
 */
export declare const submitA2WordGroup: (a2WordGroupSubmitInput: A2WordGroupSubmitInput, options?: RequestInit) => Promise<A2WordGroupSubmission>;
export declare const getSubmitA2WordGroupMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof submitA2WordGroup>>, TError, {
        data: BodyType<A2WordGroupSubmitInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof submitA2WordGroup>>, TError, {
    data: BodyType<A2WordGroupSubmitInput>;
}, TContext>;
export type SubmitA2WordGroupMutationResult = NonNullable<Awaited<ReturnType<typeof submitA2WordGroup>>>;
export type SubmitA2WordGroupMutationBody = BodyType<A2WordGroupSubmitInput>;
export type SubmitA2WordGroupMutationError = ErrorType<unknown>;
/**
* @summary Submit a completed word group
*/
export declare const useSubmitA2WordGroup: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof submitA2WordGroup>>, TError, {
        data: BodyType<A2WordGroupSubmitInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof submitA2WordGroup>>, TError, {
    data: BodyType<A2WordGroupSubmitInput>;
}, TContext>;
export declare const getListA2WordsUrl: (params?: ListA2WordsParams) => string;
/**
 * @summary List A2 vocabulary words
 */
export declare const listA2Words: (params?: ListA2WordsParams, options?: RequestInit) => Promise<Word[]>;
export declare const getListA2WordsQueryKey: (params?: ListA2WordsParams) => readonly ["/api/a2/words", ...ListA2WordsParams[]];
export declare const getListA2WordsQueryOptions: <TData = Awaited<ReturnType<typeof listA2Words>>, TError = ErrorType<unknown>>(params?: ListA2WordsParams, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listA2Words>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof listA2Words>>, TError, TData> & {
    queryKey: QueryKey;
};
export type ListA2WordsQueryResult = NonNullable<Awaited<ReturnType<typeof listA2Words>>>;
export type ListA2WordsQueryError = ErrorType<unknown>;
/**
 * @summary List A2 vocabulary words
 */
export declare function useListA2Words<TData = Awaited<ReturnType<typeof listA2Words>>, TError = ErrorType<unknown>>(params?: ListA2WordsParams, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listA2Words>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getCreateA2WordUrl: () => string;
/**
 * @summary Create an A2 vocabulary word
 */
export declare const createA2Word: (wordInput: WordInput, options?: RequestInit) => Promise<Word>;
export declare const getCreateA2WordMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof createA2Word>>, TError, {
        data: BodyType<WordInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof createA2Word>>, TError, {
    data: BodyType<WordInput>;
}, TContext>;
export type CreateA2WordMutationResult = NonNullable<Awaited<ReturnType<typeof createA2Word>>>;
export type CreateA2WordMutationBody = BodyType<WordInput>;
export type CreateA2WordMutationError = ErrorType<unknown>;
/**
* @summary Create an A2 vocabulary word
*/
export declare const useCreateA2Word: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof createA2Word>>, TError, {
        data: BodyType<WordInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof createA2Word>>, TError, {
    data: BodyType<WordInput>;
}, TContext>;
export declare const getUpdateA2WordUrl: (id: number) => string;
/**
 * @summary Update an A2 vocabulary word
 */
export declare const updateA2Word: (id: number, wordUpdate: WordUpdate, options?: RequestInit) => Promise<Word>;
export declare const getUpdateA2WordMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof updateA2Word>>, TError, {
        id: number;
        data: BodyType<WordUpdate>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof updateA2Word>>, TError, {
    id: number;
    data: BodyType<WordUpdate>;
}, TContext>;
export type UpdateA2WordMutationResult = NonNullable<Awaited<ReturnType<typeof updateA2Word>>>;
export type UpdateA2WordMutationBody = BodyType<WordUpdate>;
export type UpdateA2WordMutationError = ErrorType<unknown>;
/**
* @summary Update an A2 vocabulary word
*/
export declare const useUpdateA2Word: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof updateA2Word>>, TError, {
        id: number;
        data: BodyType<WordUpdate>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof updateA2Word>>, TError, {
    id: number;
    data: BodyType<WordUpdate>;
}, TContext>;
export declare const getDeleteA2WordUrl: (id: number) => string;
/**
 * @summary Delete an A2 vocabulary word
 */
export declare const deleteA2Word: (id: number, options?: RequestInit) => Promise<void>;
export declare const getDeleteA2WordMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof deleteA2Word>>, TError, {
        id: number;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof deleteA2Word>>, TError, {
    id: number;
}, TContext>;
export type DeleteA2WordMutationResult = NonNullable<Awaited<ReturnType<typeof deleteA2Word>>>;
export type DeleteA2WordMutationError = ErrorType<unknown>;
/**
* @summary Delete an A2 vocabulary word
*/
export declare const useDeleteA2Word: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof deleteA2Word>>, TError, {
        id: number;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof deleteA2Word>>, TError, {
    id: number;
}, TContext>;
export declare const getListA2ExercisesUrl: (params?: ListA2ExercisesParams) => string;
/**
 * @summary List exercises for A2 grammar topics
 */
export declare const listA2Exercises: (params?: ListA2ExercisesParams, options?: RequestInit) => Promise<Exercise[]>;
export declare const getListA2ExercisesQueryKey: (params?: ListA2ExercisesParams) => readonly ["/api/a2/exercises", ...ListA2ExercisesParams[]];
export declare const getListA2ExercisesQueryOptions: <TData = Awaited<ReturnType<typeof listA2Exercises>>, TError = ErrorType<unknown>>(params?: ListA2ExercisesParams, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listA2Exercises>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof listA2Exercises>>, TError, TData> & {
    queryKey: QueryKey;
};
export type ListA2ExercisesQueryResult = NonNullable<Awaited<ReturnType<typeof listA2Exercises>>>;
export type ListA2ExercisesQueryError = ErrorType<unknown>;
/**
 * @summary List exercises for A2 grammar topics
 */
export declare function useListA2Exercises<TData = Awaited<ReturnType<typeof listA2Exercises>>, TError = ErrorType<unknown>>(params?: ListA2ExercisesParams, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listA2Exercises>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getCreateA2ExerciseUrl: () => string;
/**
 * @summary Create an exercise for an A2 grammar topic
 */
export declare const createA2Exercise: (exerciseInput: ExerciseInput, options?: RequestInit) => Promise<Exercise>;
export declare const getCreateA2ExerciseMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof createA2Exercise>>, TError, {
        data: BodyType<ExerciseInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof createA2Exercise>>, TError, {
    data: BodyType<ExerciseInput>;
}, TContext>;
export type CreateA2ExerciseMutationResult = NonNullable<Awaited<ReturnType<typeof createA2Exercise>>>;
export type CreateA2ExerciseMutationBody = BodyType<ExerciseInput>;
export type CreateA2ExerciseMutationError = ErrorType<unknown>;
/**
* @summary Create an exercise for an A2 grammar topic
*/
export declare const useCreateA2Exercise: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof createA2Exercise>>, TError, {
        data: BodyType<ExerciseInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof createA2Exercise>>, TError, {
    data: BodyType<ExerciseInput>;
}, TContext>;
export declare const getUpdateA2ExerciseUrl: (id: number) => string;
/**
 * @summary Update an A2 exercise
 */
export declare const updateA2Exercise: (id: number, exerciseUpdate: ExerciseUpdate, options?: RequestInit) => Promise<Exercise>;
export declare const getUpdateA2ExerciseMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof updateA2Exercise>>, TError, {
        id: number;
        data: BodyType<ExerciseUpdate>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof updateA2Exercise>>, TError, {
    id: number;
    data: BodyType<ExerciseUpdate>;
}, TContext>;
export type UpdateA2ExerciseMutationResult = NonNullable<Awaited<ReturnType<typeof updateA2Exercise>>>;
export type UpdateA2ExerciseMutationBody = BodyType<ExerciseUpdate>;
export type UpdateA2ExerciseMutationError = ErrorType<unknown>;
/**
* @summary Update an A2 exercise
*/
export declare const useUpdateA2Exercise: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof updateA2Exercise>>, TError, {
        id: number;
        data: BodyType<ExerciseUpdate>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof updateA2Exercise>>, TError, {
    id: number;
    data: BodyType<ExerciseUpdate>;
}, TContext>;
export declare const getDeleteA2ExerciseUrl: (id: number) => string;
/**
 * @summary Delete an A2 exercise
 */
export declare const deleteA2Exercise: (id: number, options?: RequestInit) => Promise<void>;
export declare const getDeleteA2ExerciseMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof deleteA2Exercise>>, TError, {
        id: number;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof deleteA2Exercise>>, TError, {
    id: number;
}, TContext>;
export type DeleteA2ExerciseMutationResult = NonNullable<Awaited<ReturnType<typeof deleteA2Exercise>>>;
export type DeleteA2ExerciseMutationError = ErrorType<unknown>;
/**
* @summary Delete an A2 exercise
*/
export declare const useDeleteA2Exercise: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof deleteA2Exercise>>, TError, {
        id: number;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof deleteA2Exercise>>, TError, {
    id: number;
}, TContext>;
export declare const getListA2StudentsUrl: () => string;
/**
 * @summary List A2 students
 */
export declare const listA2Students: (options?: RequestInit) => Promise<Student[]>;
export declare const getListA2StudentsQueryKey: () => readonly ["/api/a2/students"];
export declare const getListA2StudentsQueryOptions: <TData = Awaited<ReturnType<typeof listA2Students>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listA2Students>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof listA2Students>>, TError, TData> & {
    queryKey: QueryKey;
};
export type ListA2StudentsQueryResult = NonNullable<Awaited<ReturnType<typeof listA2Students>>>;
export type ListA2StudentsQueryError = ErrorType<unknown>;
/**
 * @summary List A2 students
 */
export declare function useListA2Students<TData = Awaited<ReturnType<typeof listA2Students>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listA2Students>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getCreateA2StudentUrl: () => string;
/**
 * @summary Register an A2 student
 */
export declare const createA2Student: (studentInput: StudentInput, options?: RequestInit) => Promise<Student>;
export declare const getCreateA2StudentMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof createA2Student>>, TError, {
        data: BodyType<StudentInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof createA2Student>>, TError, {
    data: BodyType<StudentInput>;
}, TContext>;
export type CreateA2StudentMutationResult = NonNullable<Awaited<ReturnType<typeof createA2Student>>>;
export type CreateA2StudentMutationBody = BodyType<StudentInput>;
export type CreateA2StudentMutationError = ErrorType<unknown>;
/**
* @summary Register an A2 student
*/
export declare const useCreateA2Student: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof createA2Student>>, TError, {
        data: BodyType<StudentInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof createA2Student>>, TError, {
    data: BodyType<StudentInput>;
}, TContext>;
export declare const getListA2StudentsSummaryUrl: () => string;
/**
 * @summary List A2 students with aggregated activity stats
 */
export declare const listA2StudentsSummary: (options?: RequestInit) => Promise<StudentSummary[]>;
export declare const getListA2StudentsSummaryQueryKey: () => readonly ["/api/a2/students/summary"];
export declare const getListA2StudentsSummaryQueryOptions: <TData = Awaited<ReturnType<typeof listA2StudentsSummary>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listA2StudentsSummary>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof listA2StudentsSummary>>, TError, TData> & {
    queryKey: QueryKey;
};
export type ListA2StudentsSummaryQueryResult = NonNullable<Awaited<ReturnType<typeof listA2StudentsSummary>>>;
export type ListA2StudentsSummaryQueryError = ErrorType<unknown>;
/**
 * @summary List A2 students with aggregated activity stats
 */
export declare function useListA2StudentsSummary<TData = Awaited<ReturnType<typeof listA2StudentsSummary>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listA2StudentsSummary>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getLookupA2StudentUrl: () => string;
/**
 * @summary Find or create an A2 student by name and student number
 */
export declare const lookupA2Student: (studentLookupInput: StudentLookupInput, options?: RequestInit) => Promise<Student>;
export declare const getLookupA2StudentMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof lookupA2Student>>, TError, {
        data: BodyType<StudentLookupInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof lookupA2Student>>, TError, {
    data: BodyType<StudentLookupInput>;
}, TContext>;
export type LookupA2StudentMutationResult = NonNullable<Awaited<ReturnType<typeof lookupA2Student>>>;
export type LookupA2StudentMutationBody = BodyType<StudentLookupInput>;
export type LookupA2StudentMutationError = ErrorType<unknown>;
/**
* @summary Find or create an A2 student by name and student number
*/
export declare const useLookupA2Student: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof lookupA2Student>>, TError, {
        data: BodyType<StudentLookupInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof lookupA2Student>>, TError, {
    data: BodyType<StudentLookupInput>;
}, TContext>;
export declare const getGetA2StudentUrl: (id: number) => string;
/**
 * @summary Get an A2 student
 */
export declare const getA2Student: (id: number, options?: RequestInit) => Promise<Student>;
export declare const getGetA2StudentQueryKey: (id: number) => readonly [`/api/a2/students/${number}`];
export declare const getGetA2StudentQueryOptions: <TData = Awaited<ReturnType<typeof getA2Student>>, TError = ErrorType<unknown>>(id: number, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getA2Student>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof getA2Student>>, TError, TData> & {
    queryKey: QueryKey;
};
export type GetA2StudentQueryResult = NonNullable<Awaited<ReturnType<typeof getA2Student>>>;
export type GetA2StudentQueryError = ErrorType<unknown>;
/**
 * @summary Get an A2 student
 */
export declare function useGetA2Student<TData = Awaited<ReturnType<typeof getA2Student>>, TError = ErrorType<unknown>>(id: number, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getA2Student>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getUpdateA2StudentUrl: (id: number) => string;
/**
 * @summary Update an A2 student
 */
export declare const updateA2Student: (id: number, studentUpdate: StudentUpdate, options?: RequestInit) => Promise<Student>;
export declare const getUpdateA2StudentMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof updateA2Student>>, TError, {
        id: number;
        data: BodyType<StudentUpdate>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof updateA2Student>>, TError, {
    id: number;
    data: BodyType<StudentUpdate>;
}, TContext>;
export type UpdateA2StudentMutationResult = NonNullable<Awaited<ReturnType<typeof updateA2Student>>>;
export type UpdateA2StudentMutationBody = BodyType<StudentUpdate>;
export type UpdateA2StudentMutationError = ErrorType<unknown>;
/**
* @summary Update an A2 student
*/
export declare const useUpdateA2Student: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof updateA2Student>>, TError, {
        id: number;
        data: BodyType<StudentUpdate>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof updateA2Student>>, TError, {
    id: number;
    data: BodyType<StudentUpdate>;
}, TContext>;
export declare const getListA2AssignmentsUrl: (params?: ListA2AssignmentsParams) => string;
/**
 * @summary List A2 assignments
 */
export declare const listA2Assignments: (params?: ListA2AssignmentsParams, options?: RequestInit) => Promise<Assignment[]>;
export declare const getListA2AssignmentsQueryKey: (params?: ListA2AssignmentsParams) => readonly ["/api/a2/assignments", ...ListA2AssignmentsParams[]];
export declare const getListA2AssignmentsQueryOptions: <TData = Awaited<ReturnType<typeof listA2Assignments>>, TError = ErrorType<unknown>>(params?: ListA2AssignmentsParams, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listA2Assignments>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof listA2Assignments>>, TError, TData> & {
    queryKey: QueryKey;
};
export type ListA2AssignmentsQueryResult = NonNullable<Awaited<ReturnType<typeof listA2Assignments>>>;
export type ListA2AssignmentsQueryError = ErrorType<unknown>;
/**
 * @summary List A2 assignments
 */
export declare function useListA2Assignments<TData = Awaited<ReturnType<typeof listA2Assignments>>, TError = ErrorType<unknown>>(params?: ListA2AssignmentsParams, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listA2Assignments>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getCreateA2AssignmentUrl: () => string;
/**
 * @summary Create an A2 assignment
 */
export declare const createA2Assignment: (assignmentInput: AssignmentInput, options?: RequestInit) => Promise<Assignment>;
export declare const getCreateA2AssignmentMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof createA2Assignment>>, TError, {
        data: BodyType<AssignmentInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof createA2Assignment>>, TError, {
    data: BodyType<AssignmentInput>;
}, TContext>;
export type CreateA2AssignmentMutationResult = NonNullable<Awaited<ReturnType<typeof createA2Assignment>>>;
export type CreateA2AssignmentMutationBody = BodyType<AssignmentInput>;
export type CreateA2AssignmentMutationError = ErrorType<unknown>;
/**
* @summary Create an A2 assignment
*/
export declare const useCreateA2Assignment: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof createA2Assignment>>, TError, {
        data: BodyType<AssignmentInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof createA2Assignment>>, TError, {
    data: BodyType<AssignmentInput>;
}, TContext>;
export declare const getGetA2AssignmentUrl: (id: number) => string;
/**
 * @summary Get an A2 assignment with exercises
 */
export declare const getA2Assignment: (id: number, options?: RequestInit) => Promise<AssignmentDetail>;
export declare const getGetA2AssignmentQueryKey: (id: number) => readonly [`/api/a2/assignments/${number}`];
export declare const getGetA2AssignmentQueryOptions: <TData = Awaited<ReturnType<typeof getA2Assignment>>, TError = ErrorType<unknown>>(id: number, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getA2Assignment>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof getA2Assignment>>, TError, TData> & {
    queryKey: QueryKey;
};
export type GetA2AssignmentQueryResult = NonNullable<Awaited<ReturnType<typeof getA2Assignment>>>;
export type GetA2AssignmentQueryError = ErrorType<unknown>;
/**
 * @summary Get an A2 assignment with exercises
 */
export declare function useGetA2Assignment<TData = Awaited<ReturnType<typeof getA2Assignment>>, TError = ErrorType<unknown>>(id: number, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getA2Assignment>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getUpdateA2AssignmentUrl: (id: number) => string;
/**
 * @summary Update an A2 assignment
 */
export declare const updateA2Assignment: (id: number, assignmentUpdate: AssignmentUpdate, options?: RequestInit) => Promise<Assignment>;
export declare const getUpdateA2AssignmentMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof updateA2Assignment>>, TError, {
        id: number;
        data: BodyType<AssignmentUpdate>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof updateA2Assignment>>, TError, {
    id: number;
    data: BodyType<AssignmentUpdate>;
}, TContext>;
export type UpdateA2AssignmentMutationResult = NonNullable<Awaited<ReturnType<typeof updateA2Assignment>>>;
export type UpdateA2AssignmentMutationBody = BodyType<AssignmentUpdate>;
export type UpdateA2AssignmentMutationError = ErrorType<unknown>;
/**
* @summary Update an A2 assignment
*/
export declare const useUpdateA2Assignment: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof updateA2Assignment>>, TError, {
        id: number;
        data: BodyType<AssignmentUpdate>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof updateA2Assignment>>, TError, {
    id: number;
    data: BodyType<AssignmentUpdate>;
}, TContext>;
export declare const getDeleteA2AssignmentUrl: (id: number) => string;
/**
 * @summary Delete an A2 assignment
 */
export declare const deleteA2Assignment: (id: number, options?: RequestInit) => Promise<void>;
export declare const getDeleteA2AssignmentMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof deleteA2Assignment>>, TError, {
        id: number;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof deleteA2Assignment>>, TError, {
    id: number;
}, TContext>;
export type DeleteA2AssignmentMutationResult = NonNullable<Awaited<ReturnType<typeof deleteA2Assignment>>>;
export type DeleteA2AssignmentMutationError = ErrorType<unknown>;
/**
* @summary Delete an A2 assignment
*/
export declare const useDeleteA2Assignment: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof deleteA2Assignment>>, TError, {
        id: number;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof deleteA2Assignment>>, TError, {
    id: number;
}, TContext>;
export declare const getListA2AssignmentResultsUrl: (params?: ListA2AssignmentResultsParams) => string;
/**
 * @summary List A2 assignment results
 */
export declare const listA2AssignmentResults: (params?: ListA2AssignmentResultsParams, options?: RequestInit) => Promise<AssignmentResult[]>;
export declare const getListA2AssignmentResultsQueryKey: (params?: ListA2AssignmentResultsParams) => readonly ["/api/a2/assignment-results", ...ListA2AssignmentResultsParams[]];
export declare const getListA2AssignmentResultsQueryOptions: <TData = Awaited<ReturnType<typeof listA2AssignmentResults>>, TError = ErrorType<unknown>>(params?: ListA2AssignmentResultsParams, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listA2AssignmentResults>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof listA2AssignmentResults>>, TError, TData> & {
    queryKey: QueryKey;
};
export type ListA2AssignmentResultsQueryResult = NonNullable<Awaited<ReturnType<typeof listA2AssignmentResults>>>;
export type ListA2AssignmentResultsQueryError = ErrorType<unknown>;
/**
 * @summary List A2 assignment results
 */
export declare function useListA2AssignmentResults<TData = Awaited<ReturnType<typeof listA2AssignmentResults>>, TError = ErrorType<unknown>>(params?: ListA2AssignmentResultsParams, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listA2AssignmentResults>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getSubmitA2AssignmentResultUrl: () => string;
/**
 * @summary Submit an A2 assignment result
 */
export declare const submitA2AssignmentResult: (assignmentResultInput: AssignmentResultInput, options?: RequestInit) => Promise<AssignmentResult>;
export declare const getSubmitA2AssignmentResultMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof submitA2AssignmentResult>>, TError, {
        data: BodyType<AssignmentResultInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof submitA2AssignmentResult>>, TError, {
    data: BodyType<AssignmentResultInput>;
}, TContext>;
export type SubmitA2AssignmentResultMutationResult = NonNullable<Awaited<ReturnType<typeof submitA2AssignmentResult>>>;
export type SubmitA2AssignmentResultMutationBody = BodyType<AssignmentResultInput>;
export type SubmitA2AssignmentResultMutationError = ErrorType<unknown>;
/**
* @summary Submit an A2 assignment result
*/
export declare const useSubmitA2AssignmentResult: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof submitA2AssignmentResult>>, TError, {
        data: BodyType<AssignmentResultInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof submitA2AssignmentResult>>, TError, {
    data: BodyType<AssignmentResultInput>;
}, TContext>;
export declare const getListA2QuizResultsUrl: (params?: ListA2QuizResultsParams) => string;
/**
 * @summary List A2 quiz results
 */
export declare const listA2QuizResults: (params?: ListA2QuizResultsParams, options?: RequestInit) => Promise<QuizResult[]>;
export declare const getListA2QuizResultsQueryKey: (params?: ListA2QuizResultsParams) => readonly ["/api/a2/quiz-results", ...ListA2QuizResultsParams[]];
export declare const getListA2QuizResultsQueryOptions: <TData = Awaited<ReturnType<typeof listA2QuizResults>>, TError = ErrorType<unknown>>(params?: ListA2QuizResultsParams, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listA2QuizResults>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof listA2QuizResults>>, TError, TData> & {
    queryKey: QueryKey;
};
export type ListA2QuizResultsQueryResult = NonNullable<Awaited<ReturnType<typeof listA2QuizResults>>>;
export type ListA2QuizResultsQueryError = ErrorType<unknown>;
/**
 * @summary List A2 quiz results
 */
export declare function useListA2QuizResults<TData = Awaited<ReturnType<typeof listA2QuizResults>>, TError = ErrorType<unknown>>(params?: ListA2QuizResultsParams, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listA2QuizResults>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getSubmitA2QuizResultUrl: () => string;
/**
 * @summary Submit an A2 quiz result
 */
export declare const submitA2QuizResult: (quizResultInput: QuizResultInput, options?: RequestInit) => Promise<QuizResult>;
export declare const getSubmitA2QuizResultMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof submitA2QuizResult>>, TError, {
        data: BodyType<QuizResultInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof submitA2QuizResult>>, TError, {
    data: BodyType<QuizResultInput>;
}, TContext>;
export type SubmitA2QuizResultMutationResult = NonNullable<Awaited<ReturnType<typeof submitA2QuizResult>>>;
export type SubmitA2QuizResultMutationBody = BodyType<QuizResultInput>;
export type SubmitA2QuizResultMutationError = ErrorType<unknown>;
/**
* @summary Submit an A2 quiz result
*/
export declare const useSubmitA2QuizResult: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof submitA2QuizResult>>, TError, {
        data: BodyType<QuizResultInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof submitA2QuizResult>>, TError, {
    data: BodyType<QuizResultInput>;
}, TContext>;
export declare const getListA2WritingPromptsUrl: (params?: ListA2WritingPromptsParams) => string;
/**
 * @summary List A2 writing prompts
 */
export declare const listA2WritingPrompts: (params?: ListA2WritingPromptsParams, options?: RequestInit) => Promise<WritingPrompt[]>;
export declare const getListA2WritingPromptsQueryKey: (params?: ListA2WritingPromptsParams) => readonly ["/api/a2/writing/prompts", ...ListA2WritingPromptsParams[]];
export declare const getListA2WritingPromptsQueryOptions: <TData = Awaited<ReturnType<typeof listA2WritingPrompts>>, TError = ErrorType<unknown>>(params?: ListA2WritingPromptsParams, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listA2WritingPrompts>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof listA2WritingPrompts>>, TError, TData> & {
    queryKey: QueryKey;
};
export type ListA2WritingPromptsQueryResult = NonNullable<Awaited<ReturnType<typeof listA2WritingPrompts>>>;
export type ListA2WritingPromptsQueryError = ErrorType<unknown>;
/**
 * @summary List A2 writing prompts
 */
export declare function useListA2WritingPrompts<TData = Awaited<ReturnType<typeof listA2WritingPrompts>>, TError = ErrorType<unknown>>(params?: ListA2WritingPromptsParams, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listA2WritingPrompts>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getCreateA2WritingPromptUrl: () => string;
/**
 * @summary Create an A2 writing prompt
 */
export declare const createA2WritingPrompt: (writingPromptInput: WritingPromptInput, options?: RequestInit) => Promise<WritingPrompt>;
export declare const getCreateA2WritingPromptMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof createA2WritingPrompt>>, TError, {
        data: BodyType<WritingPromptInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof createA2WritingPrompt>>, TError, {
    data: BodyType<WritingPromptInput>;
}, TContext>;
export type CreateA2WritingPromptMutationResult = NonNullable<Awaited<ReturnType<typeof createA2WritingPrompt>>>;
export type CreateA2WritingPromptMutationBody = BodyType<WritingPromptInput>;
export type CreateA2WritingPromptMutationError = ErrorType<unknown>;
/**
* @summary Create an A2 writing prompt
*/
export declare const useCreateA2WritingPrompt: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof createA2WritingPrompt>>, TError, {
        data: BodyType<WritingPromptInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof createA2WritingPrompt>>, TError, {
    data: BodyType<WritingPromptInput>;
}, TContext>;
export declare const getGetA2WritingPromptUrl: (id: number) => string;
/**
 * @summary Get an A2 writing prompt
 */
export declare const getA2WritingPrompt: (id: number, options?: RequestInit) => Promise<WritingPrompt>;
export declare const getGetA2WritingPromptQueryKey: (id: number) => readonly [`/api/a2/writing/prompts/${number}`];
export declare const getGetA2WritingPromptQueryOptions: <TData = Awaited<ReturnType<typeof getA2WritingPrompt>>, TError = ErrorType<unknown>>(id: number, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getA2WritingPrompt>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof getA2WritingPrompt>>, TError, TData> & {
    queryKey: QueryKey;
};
export type GetA2WritingPromptQueryResult = NonNullable<Awaited<ReturnType<typeof getA2WritingPrompt>>>;
export type GetA2WritingPromptQueryError = ErrorType<unknown>;
/**
 * @summary Get an A2 writing prompt
 */
export declare function useGetA2WritingPrompt<TData = Awaited<ReturnType<typeof getA2WritingPrompt>>, TError = ErrorType<unknown>>(id: number, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getA2WritingPrompt>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getUpdateA2WritingPromptUrl: (id: number) => string;
/**
 * @summary Update an A2 writing prompt
 */
export declare const updateA2WritingPrompt: (id: number, writingPromptUpdate: WritingPromptUpdate, options?: RequestInit) => Promise<WritingPrompt>;
export declare const getUpdateA2WritingPromptMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof updateA2WritingPrompt>>, TError, {
        id: number;
        data: BodyType<WritingPromptUpdate>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof updateA2WritingPrompt>>, TError, {
    id: number;
    data: BodyType<WritingPromptUpdate>;
}, TContext>;
export type UpdateA2WritingPromptMutationResult = NonNullable<Awaited<ReturnType<typeof updateA2WritingPrompt>>>;
export type UpdateA2WritingPromptMutationBody = BodyType<WritingPromptUpdate>;
export type UpdateA2WritingPromptMutationError = ErrorType<unknown>;
/**
* @summary Update an A2 writing prompt
*/
export declare const useUpdateA2WritingPrompt: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof updateA2WritingPrompt>>, TError, {
        id: number;
        data: BodyType<WritingPromptUpdate>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof updateA2WritingPrompt>>, TError, {
    id: number;
    data: BodyType<WritingPromptUpdate>;
}, TContext>;
export declare const getDeleteA2WritingPromptUrl: (id: number) => string;
/**
 * @summary Delete an A2 writing prompt
 */
export declare const deleteA2WritingPrompt: (id: number, options?: RequestInit) => Promise<void>;
export declare const getDeleteA2WritingPromptMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof deleteA2WritingPrompt>>, TError, {
        id: number;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof deleteA2WritingPrompt>>, TError, {
    id: number;
}, TContext>;
export type DeleteA2WritingPromptMutationResult = NonNullable<Awaited<ReturnType<typeof deleteA2WritingPrompt>>>;
export type DeleteA2WritingPromptMutationError = ErrorType<unknown>;
/**
* @summary Delete an A2 writing prompt
*/
export declare const useDeleteA2WritingPrompt: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof deleteA2WritingPrompt>>, TError, {
        id: number;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof deleteA2WritingPrompt>>, TError, {
    id: number;
}, TContext>;
export declare const getListA2WritingSubmissionsUrl: (params?: ListA2WritingSubmissionsParams) => string;
/**
 * @summary List A2 writing submissions
 */
export declare const listA2WritingSubmissions: (params?: ListA2WritingSubmissionsParams, options?: RequestInit) => Promise<WritingSubmission[]>;
export declare const getListA2WritingSubmissionsQueryKey: (params?: ListA2WritingSubmissionsParams) => readonly ["/api/a2/writing/submissions", ...ListA2WritingSubmissionsParams[]];
export declare const getListA2WritingSubmissionsQueryOptions: <TData = Awaited<ReturnType<typeof listA2WritingSubmissions>>, TError = ErrorType<unknown>>(params?: ListA2WritingSubmissionsParams, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listA2WritingSubmissions>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof listA2WritingSubmissions>>, TError, TData> & {
    queryKey: QueryKey;
};
export type ListA2WritingSubmissionsQueryResult = NonNullable<Awaited<ReturnType<typeof listA2WritingSubmissions>>>;
export type ListA2WritingSubmissionsQueryError = ErrorType<unknown>;
/**
 * @summary List A2 writing submissions
 */
export declare function useListA2WritingSubmissions<TData = Awaited<ReturnType<typeof listA2WritingSubmissions>>, TError = ErrorType<unknown>>(params?: ListA2WritingSubmissionsParams, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listA2WritingSubmissions>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getSubmitA2WritingUrl: () => string;
/**
 * @summary Submit an A2 writing response
 */
export declare const submitA2Writing: (writingSubmissionInput: WritingSubmissionInput, options?: RequestInit) => Promise<WritingSubmission>;
export declare const getSubmitA2WritingMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof submitA2Writing>>, TError, {
        data: BodyType<WritingSubmissionInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof submitA2Writing>>, TError, {
    data: BodyType<WritingSubmissionInput>;
}, TContext>;
export type SubmitA2WritingMutationResult = NonNullable<Awaited<ReturnType<typeof submitA2Writing>>>;
export type SubmitA2WritingMutationBody = BodyType<WritingSubmissionInput>;
export type SubmitA2WritingMutationError = ErrorType<unknown>;
/**
* @summary Submit an A2 writing response
*/
export declare const useSubmitA2Writing: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof submitA2Writing>>, TError, {
        data: BodyType<WritingSubmissionInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof submitA2Writing>>, TError, {
    data: BodyType<WritingSubmissionInput>;
}, TContext>;
export declare const getGradeA2WritingSubmissionUrl: (id: number) => string;
/**
 * @summary Grade an A2 writing submission
 */
export declare const gradeA2WritingSubmission: (id: number, writingSubmissionGrade: WritingSubmissionGrade, options?: RequestInit) => Promise<WritingSubmission>;
export declare const getGradeA2WritingSubmissionMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof gradeA2WritingSubmission>>, TError, {
        id: number;
        data: BodyType<WritingSubmissionGrade>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof gradeA2WritingSubmission>>, TError, {
    id: number;
    data: BodyType<WritingSubmissionGrade>;
}, TContext>;
export type GradeA2WritingSubmissionMutationResult = NonNullable<Awaited<ReturnType<typeof gradeA2WritingSubmission>>>;
export type GradeA2WritingSubmissionMutationBody = BodyType<WritingSubmissionGrade>;
export type GradeA2WritingSubmissionMutationError = ErrorType<unknown>;
/**
* @summary Grade an A2 writing submission
*/
export declare const useGradeA2WritingSubmission: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof gradeA2WritingSubmission>>, TError, {
        id: number;
        data: BodyType<WritingSubmissionGrade>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof gradeA2WritingSubmission>>, TError, {
    id: number;
    data: BodyType<WritingSubmissionGrade>;
}, TContext>;
export declare const getAiGradeA2WritingSubmissionUrl: (id: number) => string;
/**
 * @summary Auto-grade an A2 writing submission using AI
 */
export declare const aiGradeA2WritingSubmission: (id: number, options?: RequestInit) => Promise<WritingSubmission>;
export declare const getAiGradeA2WritingSubmissionMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof aiGradeA2WritingSubmission>>, TError, {
        id: number;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof aiGradeA2WritingSubmission>>, TError, {
    id: number;
}, TContext>;
export type AiGradeA2WritingSubmissionMutationResult = NonNullable<Awaited<ReturnType<typeof aiGradeA2WritingSubmission>>>;
export type AiGradeA2WritingSubmissionMutationError = ErrorType<unknown>;
/**
* @summary Auto-grade an A2 writing submission using AI
*/
export declare const useAiGradeA2WritingSubmission: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof aiGradeA2WritingSubmission>>, TError, {
        id: number;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof aiGradeA2WritingSubmission>>, TError, {
    id: number;
}, TContext>;
export declare const getListReadingPassagesUrl: () => string;
/**
 * @summary List A1 reading passages
 */
export declare const listReadingPassages: (options?: RequestInit) => Promise<ReadingPassage[]>;
export declare const getListReadingPassagesQueryKey: () => readonly ["/api/reading/passages"];
export declare const getListReadingPassagesQueryOptions: <TData = Awaited<ReturnType<typeof listReadingPassages>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listReadingPassages>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof listReadingPassages>>, TError, TData> & {
    queryKey: QueryKey;
};
export type ListReadingPassagesQueryResult = NonNullable<Awaited<ReturnType<typeof listReadingPassages>>>;
export type ListReadingPassagesQueryError = ErrorType<unknown>;
/**
 * @summary List A1 reading passages
 */
export declare function useListReadingPassages<TData = Awaited<ReturnType<typeof listReadingPassages>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listReadingPassages>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getCreateReadingPassageUrl: () => string;
/**
 * @summary Create a reading passage
 */
export declare const createReadingPassage: (readingPassageInput: ReadingPassageInput, options?: RequestInit) => Promise<ReadingPassage>;
export declare const getCreateReadingPassageMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof createReadingPassage>>, TError, {
        data: BodyType<ReadingPassageInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof createReadingPassage>>, TError, {
    data: BodyType<ReadingPassageInput>;
}, TContext>;
export type CreateReadingPassageMutationResult = NonNullable<Awaited<ReturnType<typeof createReadingPassage>>>;
export type CreateReadingPassageMutationBody = BodyType<ReadingPassageInput>;
export type CreateReadingPassageMutationError = ErrorType<unknown>;
/**
* @summary Create a reading passage
*/
export declare const useCreateReadingPassage: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof createReadingPassage>>, TError, {
        data: BodyType<ReadingPassageInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof createReadingPassage>>, TError, {
    data: BodyType<ReadingPassageInput>;
}, TContext>;
export declare const getUpdateReadingPassageUrl: (id: number) => string;
/**
 * @summary Update a reading passage
 */
export declare const updateReadingPassage: (id: number, readingPassageUpdate: ReadingPassageUpdate, options?: RequestInit) => Promise<ReadingPassage>;
export declare const getUpdateReadingPassageMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof updateReadingPassage>>, TError, {
        id: number;
        data: BodyType<ReadingPassageUpdate>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof updateReadingPassage>>, TError, {
    id: number;
    data: BodyType<ReadingPassageUpdate>;
}, TContext>;
export type UpdateReadingPassageMutationResult = NonNullable<Awaited<ReturnType<typeof updateReadingPassage>>>;
export type UpdateReadingPassageMutationBody = BodyType<ReadingPassageUpdate>;
export type UpdateReadingPassageMutationError = ErrorType<unknown>;
/**
* @summary Update a reading passage
*/
export declare const useUpdateReadingPassage: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof updateReadingPassage>>, TError, {
        id: number;
        data: BodyType<ReadingPassageUpdate>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof updateReadingPassage>>, TError, {
    id: number;
    data: BodyType<ReadingPassageUpdate>;
}, TContext>;
export declare const getDeleteReadingPassageUrl: (id: number) => string;
/**
 * @summary Delete a reading passage
 */
export declare const deleteReadingPassage: (id: number, options?: RequestInit) => Promise<void>;
export declare const getDeleteReadingPassageMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof deleteReadingPassage>>, TError, {
        id: number;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof deleteReadingPassage>>, TError, {
    id: number;
}, TContext>;
export type DeleteReadingPassageMutationResult = NonNullable<Awaited<ReturnType<typeof deleteReadingPassage>>>;
export type DeleteReadingPassageMutationError = ErrorType<unknown>;
/**
* @summary Delete a reading passage
*/
export declare const useDeleteReadingPassage: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof deleteReadingPassage>>, TError, {
        id: number;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof deleteReadingPassage>>, TError, {
    id: number;
}, TContext>;
export declare const getListReadingQuestionsUrl: (passageId: number) => string;
/**
 * @summary List questions for a reading passage
 */
export declare const listReadingQuestions: (passageId: number, options?: RequestInit) => Promise<ReadingQuestion[]>;
export declare const getListReadingQuestionsQueryKey: (passageId: number) => readonly [`/api/reading/passages/${number}/questions`];
export declare const getListReadingQuestionsQueryOptions: <TData = Awaited<ReturnType<typeof listReadingQuestions>>, TError = ErrorType<unknown>>(passageId: number, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listReadingQuestions>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof listReadingQuestions>>, TError, TData> & {
    queryKey: QueryKey;
};
export type ListReadingQuestionsQueryResult = NonNullable<Awaited<ReturnType<typeof listReadingQuestions>>>;
export type ListReadingQuestionsQueryError = ErrorType<unknown>;
/**
 * @summary List questions for a reading passage
 */
export declare function useListReadingQuestions<TData = Awaited<ReturnType<typeof listReadingQuestions>>, TError = ErrorType<unknown>>(passageId: number, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listReadingQuestions>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getCreateReadingQuestionUrl: (passageId: number) => string;
/**
 * @summary Create a question for a reading passage
 */
export declare const createReadingQuestion: (passageId: number, readingQuestionInput: ReadingQuestionInput, options?: RequestInit) => Promise<ReadingQuestion>;
export declare const getCreateReadingQuestionMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof createReadingQuestion>>, TError, {
        passageId: number;
        data: BodyType<ReadingQuestionInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof createReadingQuestion>>, TError, {
    passageId: number;
    data: BodyType<ReadingQuestionInput>;
}, TContext>;
export type CreateReadingQuestionMutationResult = NonNullable<Awaited<ReturnType<typeof createReadingQuestion>>>;
export type CreateReadingQuestionMutationBody = BodyType<ReadingQuestionInput>;
export type CreateReadingQuestionMutationError = ErrorType<unknown>;
/**
* @summary Create a question for a reading passage
*/
export declare const useCreateReadingQuestion: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof createReadingQuestion>>, TError, {
        passageId: number;
        data: BodyType<ReadingQuestionInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof createReadingQuestion>>, TError, {
    passageId: number;
    data: BodyType<ReadingQuestionInput>;
}, TContext>;
export declare const getDeleteReadingQuestionUrl: (id: number) => string;
/**
 * @summary Delete a reading question
 */
export declare const deleteReadingQuestion: (id: number, options?: RequestInit) => Promise<void>;
export declare const getDeleteReadingQuestionMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof deleteReadingQuestion>>, TError, {
        id: number;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof deleteReadingQuestion>>, TError, {
    id: number;
}, TContext>;
export type DeleteReadingQuestionMutationResult = NonNullable<Awaited<ReturnType<typeof deleteReadingQuestion>>>;
export type DeleteReadingQuestionMutationError = ErrorType<unknown>;
/**
* @summary Delete a reading question
*/
export declare const useDeleteReadingQuestion: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof deleteReadingQuestion>>, TError, {
        id: number;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof deleteReadingQuestion>>, TError, {
    id: number;
}, TContext>;
export declare const getListListeningExercisesUrl: () => string;
/**
 * @summary List A1 listening exercises
 */
export declare const listListeningExercises: (options?: RequestInit) => Promise<ListeningExercise[]>;
export declare const getListListeningExercisesQueryKey: () => readonly ["/api/listening/exercises"];
export declare const getListListeningExercisesQueryOptions: <TData = Awaited<ReturnType<typeof listListeningExercises>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listListeningExercises>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof listListeningExercises>>, TError, TData> & {
    queryKey: QueryKey;
};
export type ListListeningExercisesQueryResult = NonNullable<Awaited<ReturnType<typeof listListeningExercises>>>;
export type ListListeningExercisesQueryError = ErrorType<unknown>;
/**
 * @summary List A1 listening exercises
 */
export declare function useListListeningExercises<TData = Awaited<ReturnType<typeof listListeningExercises>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listListeningExercises>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getCreateListeningExerciseUrl: () => string;
/**
 * @summary Create a listening exercise
 */
export declare const createListeningExercise: (listeningExerciseInput: ListeningExerciseInput, options?: RequestInit) => Promise<ListeningExercise>;
export declare const getCreateListeningExerciseMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof createListeningExercise>>, TError, {
        data: BodyType<ListeningExerciseInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof createListeningExercise>>, TError, {
    data: BodyType<ListeningExerciseInput>;
}, TContext>;
export type CreateListeningExerciseMutationResult = NonNullable<Awaited<ReturnType<typeof createListeningExercise>>>;
export type CreateListeningExerciseMutationBody = BodyType<ListeningExerciseInput>;
export type CreateListeningExerciseMutationError = ErrorType<unknown>;
/**
* @summary Create a listening exercise
*/
export declare const useCreateListeningExercise: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof createListeningExercise>>, TError, {
        data: BodyType<ListeningExerciseInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof createListeningExercise>>, TError, {
    data: BodyType<ListeningExerciseInput>;
}, TContext>;
export declare const getUpdateListeningExerciseUrl: (id: number) => string;
/**
 * @summary Update a listening exercise
 */
export declare const updateListeningExercise: (id: number, listeningExerciseUpdate: ListeningExerciseUpdate, options?: RequestInit) => Promise<ListeningExercise>;
export declare const getUpdateListeningExerciseMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof updateListeningExercise>>, TError, {
        id: number;
        data: BodyType<ListeningExerciseUpdate>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof updateListeningExercise>>, TError, {
    id: number;
    data: BodyType<ListeningExerciseUpdate>;
}, TContext>;
export type UpdateListeningExerciseMutationResult = NonNullable<Awaited<ReturnType<typeof updateListeningExercise>>>;
export type UpdateListeningExerciseMutationBody = BodyType<ListeningExerciseUpdate>;
export type UpdateListeningExerciseMutationError = ErrorType<unknown>;
/**
* @summary Update a listening exercise
*/
export declare const useUpdateListeningExercise: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof updateListeningExercise>>, TError, {
        id: number;
        data: BodyType<ListeningExerciseUpdate>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof updateListeningExercise>>, TError, {
    id: number;
    data: BodyType<ListeningExerciseUpdate>;
}, TContext>;
export declare const getDeleteListeningExerciseUrl: (id: number) => string;
/**
 * @summary Delete a listening exercise
 */
export declare const deleteListeningExercise: (id: number, options?: RequestInit) => Promise<void>;
export declare const getDeleteListeningExerciseMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof deleteListeningExercise>>, TError, {
        id: number;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof deleteListeningExercise>>, TError, {
    id: number;
}, TContext>;
export type DeleteListeningExerciseMutationResult = NonNullable<Awaited<ReturnType<typeof deleteListeningExercise>>>;
export type DeleteListeningExerciseMutationError = ErrorType<unknown>;
/**
* @summary Delete a listening exercise
*/
export declare const useDeleteListeningExercise: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof deleteListeningExercise>>, TError, {
        id: number;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof deleteListeningExercise>>, TError, {
    id: number;
}, TContext>;
export declare const getListA2ReadingPassagesUrl: () => string;
/**
 * @summary List A2 reading passages
 */
export declare const listA2ReadingPassages: (options?: RequestInit) => Promise<ReadingPassage[]>;
export declare const getListA2ReadingPassagesQueryKey: () => readonly ["/api/a2/reading/passages"];
export declare const getListA2ReadingPassagesQueryOptions: <TData = Awaited<ReturnType<typeof listA2ReadingPassages>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listA2ReadingPassages>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof listA2ReadingPassages>>, TError, TData> & {
    queryKey: QueryKey;
};
export type ListA2ReadingPassagesQueryResult = NonNullable<Awaited<ReturnType<typeof listA2ReadingPassages>>>;
export type ListA2ReadingPassagesQueryError = ErrorType<unknown>;
/**
 * @summary List A2 reading passages
 */
export declare function useListA2ReadingPassages<TData = Awaited<ReturnType<typeof listA2ReadingPassages>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listA2ReadingPassages>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getCreateA2ReadingPassageUrl: () => string;
/**
 * @summary Create a reading passage
 */
export declare const createA2ReadingPassage: (readingPassageInput: ReadingPassageInput, options?: RequestInit) => Promise<ReadingPassage>;
export declare const getCreateA2ReadingPassageMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof createA2ReadingPassage>>, TError, {
        data: BodyType<ReadingPassageInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof createA2ReadingPassage>>, TError, {
    data: BodyType<ReadingPassageInput>;
}, TContext>;
export type CreateA2ReadingPassageMutationResult = NonNullable<Awaited<ReturnType<typeof createA2ReadingPassage>>>;
export type CreateA2ReadingPassageMutationBody = BodyType<ReadingPassageInput>;
export type CreateA2ReadingPassageMutationError = ErrorType<unknown>;
/**
* @summary Create a reading passage
*/
export declare const useCreateA2ReadingPassage: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof createA2ReadingPassage>>, TError, {
        data: BodyType<ReadingPassageInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof createA2ReadingPassage>>, TError, {
    data: BodyType<ReadingPassageInput>;
}, TContext>;
export declare const getUpdateA2ReadingPassageUrl: (id: number) => string;
/**
 * @summary Update a reading passage (e.g. publish)
 */
export declare const updateA2ReadingPassage: (id: number, readingPassageUpdate: ReadingPassageUpdate, options?: RequestInit) => Promise<ReadingPassage>;
export declare const getUpdateA2ReadingPassageMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof updateA2ReadingPassage>>, TError, {
        id: number;
        data: BodyType<ReadingPassageUpdate>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof updateA2ReadingPassage>>, TError, {
    id: number;
    data: BodyType<ReadingPassageUpdate>;
}, TContext>;
export type UpdateA2ReadingPassageMutationResult = NonNullable<Awaited<ReturnType<typeof updateA2ReadingPassage>>>;
export type UpdateA2ReadingPassageMutationBody = BodyType<ReadingPassageUpdate>;
export type UpdateA2ReadingPassageMutationError = ErrorType<unknown>;
/**
* @summary Update a reading passage (e.g. publish)
*/
export declare const useUpdateA2ReadingPassage: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof updateA2ReadingPassage>>, TError, {
        id: number;
        data: BodyType<ReadingPassageUpdate>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof updateA2ReadingPassage>>, TError, {
    id: number;
    data: BodyType<ReadingPassageUpdate>;
}, TContext>;
export declare const getDeleteA2ReadingPassageUrl: (id: number) => string;
/**
 * @summary Delete a reading passage
 */
export declare const deleteA2ReadingPassage: (id: number, options?: RequestInit) => Promise<void>;
export declare const getDeleteA2ReadingPassageMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof deleteA2ReadingPassage>>, TError, {
        id: number;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof deleteA2ReadingPassage>>, TError, {
    id: number;
}, TContext>;
export type DeleteA2ReadingPassageMutationResult = NonNullable<Awaited<ReturnType<typeof deleteA2ReadingPassage>>>;
export type DeleteA2ReadingPassageMutationError = ErrorType<unknown>;
/**
* @summary Delete a reading passage
*/
export declare const useDeleteA2ReadingPassage: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof deleteA2ReadingPassage>>, TError, {
        id: number;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof deleteA2ReadingPassage>>, TError, {
    id: number;
}, TContext>;
export declare const getListA2ReadingQuestionsUrl: (passageId: number) => string;
/**
 * @summary List questions for a reading passage
 */
export declare const listA2ReadingQuestions: (passageId: number, options?: RequestInit) => Promise<ReadingQuestion[]>;
export declare const getListA2ReadingQuestionsQueryKey: (passageId: number) => readonly [`/api/a2/reading/passages/${number}/questions`];
export declare const getListA2ReadingQuestionsQueryOptions: <TData = Awaited<ReturnType<typeof listA2ReadingQuestions>>, TError = ErrorType<unknown>>(passageId: number, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listA2ReadingQuestions>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof listA2ReadingQuestions>>, TError, TData> & {
    queryKey: QueryKey;
};
export type ListA2ReadingQuestionsQueryResult = NonNullable<Awaited<ReturnType<typeof listA2ReadingQuestions>>>;
export type ListA2ReadingQuestionsQueryError = ErrorType<unknown>;
/**
 * @summary List questions for a reading passage
 */
export declare function useListA2ReadingQuestions<TData = Awaited<ReturnType<typeof listA2ReadingQuestions>>, TError = ErrorType<unknown>>(passageId: number, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listA2ReadingQuestions>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getCreateA2ReadingQuestionUrl: (passageId: number) => string;
/**
 * @summary Create a question for a reading passage
 */
export declare const createA2ReadingQuestion: (passageId: number, readingQuestionInput: ReadingQuestionInput, options?: RequestInit) => Promise<ReadingQuestion>;
export declare const getCreateA2ReadingQuestionMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof createA2ReadingQuestion>>, TError, {
        passageId: number;
        data: BodyType<ReadingQuestionInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof createA2ReadingQuestion>>, TError, {
    passageId: number;
    data: BodyType<ReadingQuestionInput>;
}, TContext>;
export type CreateA2ReadingQuestionMutationResult = NonNullable<Awaited<ReturnType<typeof createA2ReadingQuestion>>>;
export type CreateA2ReadingQuestionMutationBody = BodyType<ReadingQuestionInput>;
export type CreateA2ReadingQuestionMutationError = ErrorType<unknown>;
/**
* @summary Create a question for a reading passage
*/
export declare const useCreateA2ReadingQuestion: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof createA2ReadingQuestion>>, TError, {
        passageId: number;
        data: BodyType<ReadingQuestionInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof createA2ReadingQuestion>>, TError, {
    passageId: number;
    data: BodyType<ReadingQuestionInput>;
}, TContext>;
export declare const getDeleteA2ReadingQuestionUrl: (id: number) => string;
/**
 * @summary Delete a reading question
 */
export declare const deleteA2ReadingQuestion: (id: number, options?: RequestInit) => Promise<void>;
export declare const getDeleteA2ReadingQuestionMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof deleteA2ReadingQuestion>>, TError, {
        id: number;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof deleteA2ReadingQuestion>>, TError, {
    id: number;
}, TContext>;
export type DeleteA2ReadingQuestionMutationResult = NonNullable<Awaited<ReturnType<typeof deleteA2ReadingQuestion>>>;
export type DeleteA2ReadingQuestionMutationError = ErrorType<unknown>;
/**
* @summary Delete a reading question
*/
export declare const useDeleteA2ReadingQuestion: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof deleteA2ReadingQuestion>>, TError, {
        id: number;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof deleteA2ReadingQuestion>>, TError, {
    id: number;
}, TContext>;
export declare const getGetA2VocabStageProgressUrl: (params: GetA2VocabStageProgressParams) => string;
/**
 * @summary Get vocabulary stage progress for a student
 */
export declare const getA2VocabStageProgress: (params: GetA2VocabStageProgressParams, options?: RequestInit) => Promise<VocabStageProgress[]>;
export declare const getGetA2VocabStageProgressQueryKey: (params?: GetA2VocabStageProgressParams) => readonly ["/api/a2/vocabulary/stages/progress", ...GetA2VocabStageProgressParams[]];
export declare const getGetA2VocabStageProgressQueryOptions: <TData = Awaited<ReturnType<typeof getA2VocabStageProgress>>, TError = ErrorType<unknown>>(params: GetA2VocabStageProgressParams, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getA2VocabStageProgress>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof getA2VocabStageProgress>>, TError, TData> & {
    queryKey: QueryKey;
};
export type GetA2VocabStageProgressQueryResult = NonNullable<Awaited<ReturnType<typeof getA2VocabStageProgress>>>;
export type GetA2VocabStageProgressQueryError = ErrorType<unknown>;
/**
 * @summary Get vocabulary stage progress for a student
 */
export declare function useGetA2VocabStageProgress<TData = Awaited<ReturnType<typeof getA2VocabStageProgress>>, TError = ErrorType<unknown>>(params: GetA2VocabStageProgressParams, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getA2VocabStageProgress>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getCompleteA2VocabStageUrl: (stageNumber: number) => string;
/**
 * @summary Record vocabulary stage test result
 */
export declare const completeA2VocabStage: (stageNumber: number, vocabStageCompleteInput: VocabStageCompleteInput, options?: RequestInit) => Promise<VocabStageProgress>;
export declare const getCompleteA2VocabStageMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof completeA2VocabStage>>, TError, {
        stageNumber: number;
        data: BodyType<VocabStageCompleteInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof completeA2VocabStage>>, TError, {
    stageNumber: number;
    data: BodyType<VocabStageCompleteInput>;
}, TContext>;
export type CompleteA2VocabStageMutationResult = NonNullable<Awaited<ReturnType<typeof completeA2VocabStage>>>;
export type CompleteA2VocabStageMutationBody = BodyType<VocabStageCompleteInput>;
export type CompleteA2VocabStageMutationError = ErrorType<unknown>;
/**
* @summary Record vocabulary stage test result
*/
export declare const useCompleteA2VocabStage: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof completeA2VocabStage>>, TError, {
        stageNumber: number;
        data: BodyType<VocabStageCompleteInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof completeA2VocabStage>>, TError, {
    stageNumber: number;
    data: BodyType<VocabStageCompleteInput>;
}, TContext>;
export declare const getListSpeakingTasksUrl: (params?: ListSpeakingTasksParams) => string;
/**
 * @summary List speaking tasks
 */
export declare const listSpeakingTasks: (params?: ListSpeakingTasksParams, options?: RequestInit) => Promise<SpeakingTask[]>;
export declare const getListSpeakingTasksQueryKey: (params?: ListSpeakingTasksParams) => readonly ["/api/a2/speaking/tasks", ...ListSpeakingTasksParams[]];
export declare const getListSpeakingTasksQueryOptions: <TData = Awaited<ReturnType<typeof listSpeakingTasks>>, TError = ErrorType<unknown>>(params?: ListSpeakingTasksParams, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listSpeakingTasks>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof listSpeakingTasks>>, TError, TData> & {
    queryKey: QueryKey;
};
export type ListSpeakingTasksQueryResult = NonNullable<Awaited<ReturnType<typeof listSpeakingTasks>>>;
export type ListSpeakingTasksQueryError = ErrorType<unknown>;
/**
 * @summary List speaking tasks
 */
export declare function useListSpeakingTasks<TData = Awaited<ReturnType<typeof listSpeakingTasks>>, TError = ErrorType<unknown>>(params?: ListSpeakingTasksParams, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listSpeakingTasks>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getCreateSpeakingTaskUrl: () => string;
/**
 * @summary Create a speaking task
 */
export declare const createSpeakingTask: (speakingTaskInput: SpeakingTaskInput, options?: RequestInit) => Promise<SpeakingTask>;
export declare const getCreateSpeakingTaskMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof createSpeakingTask>>, TError, {
        data: BodyType<SpeakingTaskInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof createSpeakingTask>>, TError, {
    data: BodyType<SpeakingTaskInput>;
}, TContext>;
export type CreateSpeakingTaskMutationResult = NonNullable<Awaited<ReturnType<typeof createSpeakingTask>>>;
export type CreateSpeakingTaskMutationBody = BodyType<SpeakingTaskInput>;
export type CreateSpeakingTaskMutationError = ErrorType<unknown>;
/**
* @summary Create a speaking task
*/
export declare const useCreateSpeakingTask: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof createSpeakingTask>>, TError, {
        data: BodyType<SpeakingTaskInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof createSpeakingTask>>, TError, {
    data: BodyType<SpeakingTaskInput>;
}, TContext>;
export declare const getGetSpeakingTaskUrl: (id: number) => string;
/**
 * @summary Get a speaking task
 */
export declare const getSpeakingTask: (id: number, options?: RequestInit) => Promise<SpeakingTask>;
export declare const getGetSpeakingTaskQueryKey: (id: number) => readonly [`/api/a2/speaking/tasks/${number}`];
export declare const getGetSpeakingTaskQueryOptions: <TData = Awaited<ReturnType<typeof getSpeakingTask>>, TError = ErrorType<unknown>>(id: number, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getSpeakingTask>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof getSpeakingTask>>, TError, TData> & {
    queryKey: QueryKey;
};
export type GetSpeakingTaskQueryResult = NonNullable<Awaited<ReturnType<typeof getSpeakingTask>>>;
export type GetSpeakingTaskQueryError = ErrorType<unknown>;
/**
 * @summary Get a speaking task
 */
export declare function useGetSpeakingTask<TData = Awaited<ReturnType<typeof getSpeakingTask>>, TError = ErrorType<unknown>>(id: number, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getSpeakingTask>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getUpdateSpeakingTaskUrl: (id: number) => string;
/**
 * @summary Update a speaking task
 */
export declare const updateSpeakingTask: (id: number, speakingTaskUpdate: SpeakingTaskUpdate, options?: RequestInit) => Promise<SpeakingTask>;
export declare const getUpdateSpeakingTaskMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof updateSpeakingTask>>, TError, {
        id: number;
        data: BodyType<SpeakingTaskUpdate>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof updateSpeakingTask>>, TError, {
    id: number;
    data: BodyType<SpeakingTaskUpdate>;
}, TContext>;
export type UpdateSpeakingTaskMutationResult = NonNullable<Awaited<ReturnType<typeof updateSpeakingTask>>>;
export type UpdateSpeakingTaskMutationBody = BodyType<SpeakingTaskUpdate>;
export type UpdateSpeakingTaskMutationError = ErrorType<unknown>;
/**
* @summary Update a speaking task
*/
export declare const useUpdateSpeakingTask: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof updateSpeakingTask>>, TError, {
        id: number;
        data: BodyType<SpeakingTaskUpdate>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof updateSpeakingTask>>, TError, {
    id: number;
    data: BodyType<SpeakingTaskUpdate>;
}, TContext>;
export declare const getDeleteSpeakingTaskUrl: (id: number) => string;
/**
 * @summary Delete a speaking task
 */
export declare const deleteSpeakingTask: (id: number, options?: RequestInit) => Promise<void>;
export declare const getDeleteSpeakingTaskMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof deleteSpeakingTask>>, TError, {
        id: number;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof deleteSpeakingTask>>, TError, {
    id: number;
}, TContext>;
export type DeleteSpeakingTaskMutationResult = NonNullable<Awaited<ReturnType<typeof deleteSpeakingTask>>>;
export type DeleteSpeakingTaskMutationError = ErrorType<unknown>;
/**
* @summary Delete a speaking task
*/
export declare const useDeleteSpeakingTask: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof deleteSpeakingTask>>, TError, {
        id: number;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof deleteSpeakingTask>>, TError, {
    id: number;
}, TContext>;
export declare const getListSpeakingSubmissionsUrl: (params?: ListSpeakingSubmissionsParams) => string;
/**
 * @summary List speaking submissions
 */
export declare const listSpeakingSubmissions: (params?: ListSpeakingSubmissionsParams, options?: RequestInit) => Promise<SpeakingSubmission[]>;
export declare const getListSpeakingSubmissionsQueryKey: (params?: ListSpeakingSubmissionsParams) => readonly ["/api/a2/speaking/submissions", ...ListSpeakingSubmissionsParams[]];
export declare const getListSpeakingSubmissionsQueryOptions: <TData = Awaited<ReturnType<typeof listSpeakingSubmissions>>, TError = ErrorType<unknown>>(params?: ListSpeakingSubmissionsParams, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listSpeakingSubmissions>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof listSpeakingSubmissions>>, TError, TData> & {
    queryKey: QueryKey;
};
export type ListSpeakingSubmissionsQueryResult = NonNullable<Awaited<ReturnType<typeof listSpeakingSubmissions>>>;
export type ListSpeakingSubmissionsQueryError = ErrorType<unknown>;
/**
 * @summary List speaking submissions
 */
export declare function useListSpeakingSubmissions<TData = Awaited<ReturnType<typeof listSpeakingSubmissions>>, TError = ErrorType<unknown>>(params?: ListSpeakingSubmissionsParams, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listSpeakingSubmissions>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getSubmitSpeakingResponseUrl: () => string;
/**
 * @summary Submit a speaking response
 */
export declare const submitSpeakingResponse: (speakingSubmissionInput: SpeakingSubmissionInput, options?: RequestInit) => Promise<SpeakingSubmission>;
export declare const getSubmitSpeakingResponseMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof submitSpeakingResponse>>, TError, {
        data: BodyType<SpeakingSubmissionInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof submitSpeakingResponse>>, TError, {
    data: BodyType<SpeakingSubmissionInput>;
}, TContext>;
export type SubmitSpeakingResponseMutationResult = NonNullable<Awaited<ReturnType<typeof submitSpeakingResponse>>>;
export type SubmitSpeakingResponseMutationBody = BodyType<SpeakingSubmissionInput>;
export type SubmitSpeakingResponseMutationError = ErrorType<unknown>;
/**
* @summary Submit a speaking response
*/
export declare const useSubmitSpeakingResponse: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof submitSpeakingResponse>>, TError, {
        data: BodyType<SpeakingSubmissionInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof submitSpeakingResponse>>, TError, {
    data: BodyType<SpeakingSubmissionInput>;
}, TContext>;
export declare const getGradeSpeakingSubmissionUrl: (id: number) => string;
/**
 * @summary Grade a speaking submission
 */
export declare const gradeSpeakingSubmission: (id: number, speakingSubmissionGrade: SpeakingSubmissionGrade, options?: RequestInit) => Promise<SpeakingSubmission>;
export declare const getGradeSpeakingSubmissionMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof gradeSpeakingSubmission>>, TError, {
        id: number;
        data: BodyType<SpeakingSubmissionGrade>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof gradeSpeakingSubmission>>, TError, {
    id: number;
    data: BodyType<SpeakingSubmissionGrade>;
}, TContext>;
export type GradeSpeakingSubmissionMutationResult = NonNullable<Awaited<ReturnType<typeof gradeSpeakingSubmission>>>;
export type GradeSpeakingSubmissionMutationBody = BodyType<SpeakingSubmissionGrade>;
export type GradeSpeakingSubmissionMutationError = ErrorType<unknown>;
/**
* @summary Grade a speaking submission
*/
export declare const useGradeSpeakingSubmission: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof gradeSpeakingSubmission>>, TError, {
        id: number;
        data: BodyType<SpeakingSubmissionGrade>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof gradeSpeakingSubmission>>, TError, {
    id: number;
    data: BodyType<SpeakingSubmissionGrade>;
}, TContext>;
export declare const getGetA2ClassStatsUrl: () => string;
/**
 * @summary Get A2 class-wide statistics
 */
export declare const getA2ClassStats: (options?: RequestInit) => Promise<A2ClassStats>;
export declare const getGetA2ClassStatsQueryKey: () => readonly ["/api/a2/stats/class"];
export declare const getGetA2ClassStatsQueryOptions: <TData = Awaited<ReturnType<typeof getA2ClassStats>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getA2ClassStats>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof getA2ClassStats>>, TError, TData> & {
    queryKey: QueryKey;
};
export type GetA2ClassStatsQueryResult = NonNullable<Awaited<ReturnType<typeof getA2ClassStats>>>;
export type GetA2ClassStatsQueryError = ErrorType<unknown>;
/**
 * @summary Get A2 class-wide statistics
 */
export declare function useGetA2ClassStats<TData = Awaited<ReturnType<typeof getA2ClassStats>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getA2ClassStats>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getGetA2StudentStatsUrl: (id: number) => string;
/**
 * @summary Get individual A2 student statistics
 */
export declare const getA2StudentStats: (id: number, options?: RequestInit) => Promise<A2StudentStats>;
export declare const getGetA2StudentStatsQueryKey: (id: number) => readonly [`/api/a2/stats/students/${number}`];
export declare const getGetA2StudentStatsQueryOptions: <TData = Awaited<ReturnType<typeof getA2StudentStats>>, TError = ErrorType<unknown>>(id: number, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getA2StudentStats>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof getA2StudentStats>>, TError, TData> & {
    queryKey: QueryKey;
};
export type GetA2StudentStatsQueryResult = NonNullable<Awaited<ReturnType<typeof getA2StudentStats>>>;
export type GetA2StudentStatsQueryError = ErrorType<unknown>;
/**
 * @summary Get individual A2 student statistics
 */
export declare function useGetA2StudentStats<TData = Awaited<ReturnType<typeof getA2StudentStats>>, TError = ErrorType<unknown>>(id: number, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getA2StudentStats>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getGetA2GradeBookUrl: () => string;
/**
 * @summary Get the A2 gradebook
 */
export declare const getA2GradeBook: (options?: RequestInit) => Promise<A2GradeBook>;
export declare const getGetA2GradeBookQueryKey: () => readonly ["/api/a2/grade-book"];
export declare const getGetA2GradeBookQueryOptions: <TData = Awaited<ReturnType<typeof getA2GradeBook>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getA2GradeBook>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof getA2GradeBook>>, TError, TData> & {
    queryKey: QueryKey;
};
export type GetA2GradeBookQueryResult = NonNullable<Awaited<ReturnType<typeof getA2GradeBook>>>;
export type GetA2GradeBookQueryError = ErrorType<unknown>;
/**
 * @summary Get the A2 gradebook
 */
export declare function useGetA2GradeBook<TData = Awaited<ReturnType<typeof getA2GradeBook>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getA2GradeBook>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export {};
//# sourceMappingURL=api.d.ts.map