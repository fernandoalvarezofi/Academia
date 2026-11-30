export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "17.1"
  }
  public: {
    Tables: {
      affiliations: {
        Row: {
          created_at: string
          description: string | null
          id: string
          is_public: boolean
          kind: Database["public"]["Enums"]["affiliation_kind"]
          logo_alt: string | null
          logo_path: string | null
          organization_name: string
          position_order: number
          title: string
          updated_at: string
          url: string | null
          valid_from: string | null
          valid_until: string | null
        }
        Insert: {
          created_at?: string
          description?: string | null
          id?: string
          is_public?: boolean
          kind: Database["public"]["Enums"]["affiliation_kind"]
          logo_alt?: string | null
          logo_path?: string | null
          organization_name: string
          position_order?: number
          title: string
          updated_at?: string
          url?: string | null
          valid_from?: string | null
          valid_until?: string | null
        }
        Update: {
          created_at?: string
          description?: string | null
          id?: string
          is_public?: boolean
          kind?: Database["public"]["Enums"]["affiliation_kind"]
          logo_alt?: string | null
          logo_path?: string | null
          organization_name?: string
          position_order?: number
          title?: string
          updated_at?: string
          url?: string | null
          valid_from?: string | null
          valid_until?: string | null
        }
        Relationships: []
      }
      attempt_answers: {
        Row: {
          answered_at: string
          attempt_id: string
          is_correct: boolean | null
          question_id: string
          selected_option_id: string
        }
        Insert: {
          answered_at?: string
          attempt_id: string
          is_correct?: boolean | null
          question_id: string
          selected_option_id: string
        }
        Update: {
          answered_at?: string
          attempt_id?: string
          is_correct?: boolean | null
          question_id?: string
          selected_option_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "attempt_answers_attempt_id_fkey"
            columns: ["attempt_id"]
            isOneToOne: false
            referencedRelation: "quiz_attempts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "attempt_answers_question_id_fkey"
            columns: ["question_id"]
            isOneToOne: false
            referencedRelation: "quiz_questions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "attempt_answers_selected_option_id_fkey"
            columns: ["selected_option_id"]
            isOneToOne: false
            referencedRelation: "quiz_options"
            referencedColumns: ["id"]
          },
        ]
      }
      audit_log: {
        Row: {
          action: string
          actor_id: string | null
          created_at: string
          entity_id: string | null
          entity_type: string
          id: number
          metadata: Json
        }
        Insert: {
          action: string
          actor_id?: string | null
          created_at?: string
          entity_id?: string | null
          entity_type: string
          id?: never
          metadata?: Json
        }
        Update: {
          action?: string
          actor_id?: string | null
          created_at?: string
          entity_id?: string | null
          entity_type?: string
          id?: never
          metadata?: Json
        }
        Relationships: [
          {
            foreignKeyName: "audit_log_actor_id_fkey"
            columns: ["actor_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      authorities: {
        Row: {
          bio: string | null
          created_at: string
          full_name: string
          id: string
          is_public: boolean
          photo_alt: string | null
          photo_path: string | null
          position: string
          position_order: number
          updated_at: string
        }
        Insert: {
          bio?: string | null
          created_at?: string
          full_name: string
          id?: string
          is_public?: boolean
          photo_alt?: string | null
          photo_path?: string | null
          position: string
          position_order?: number
          updated_at?: string
        }
        Update: {
          bio?: string | null
          created_at?: string
          full_name?: string
          id?: string
          is_public?: boolean
          photo_alt?: string | null
          photo_path?: string | null
          position?: string
          position_order?: number
          updated_at?: string
        }
        Relationships: []
      }
      certificates: {
        Row: {
          code: string
          course_hours: number | null
          course_id: string
          course_title: string
          id: string
          issued_at: string
          student_id: string
          student_name: string
        }
        Insert: {
          code: string
          course_hours?: number | null
          course_id: string
          course_title: string
          id?: string
          issued_at?: string
          student_id: string
          student_name: string
        }
        Update: {
          code?: string
          course_hours?: number | null
          course_id?: string
          course_title?: string
          id?: string
          issued_at?: string
          student_id?: string
          student_name?: string
        }
        Relationships: [
          {
            foreignKeyName: "certificates_course_id_fkey"
            columns: ["course_id"]
            isOneToOne: false
            referencedRelation: "courses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "certificates_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      component_grades: {
        Row: {
          component_id: string
          course_id: string
          feedback: string | null
          graded_at: string
          graded_by: string | null
          percent: number
          student_id: string
        }
        Insert: {
          component_id: string
          course_id: string
          feedback?: string | null
          graded_at?: string
          graded_by?: string | null
          percent: number
          student_id: string
        }
        Update: {
          component_id?: string
          course_id?: string
          feedback?: string | null
          graded_at?: string
          graded_by?: string | null
          percent?: number
          student_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "component_grades_component_id_course_id_fkey"
            columns: ["component_id", "course_id"]
            isOneToOne: false
            referencedRelation: "grade_components"
            referencedColumns: ["id", "course_id"]
          },
          {
            foreignKeyName: "component_grades_graded_by_fkey"
            columns: ["graded_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "component_grades_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      course_grading: {
        Row: {
          course_id: string
          decimals: number
          min_attendance_percent: number | null
          passing_grade: number
          scale_max: number
          scale_min: number
          updated_at: string
          updated_by: string | null
        }
        Insert: {
          course_id: string
          decimals?: number
          min_attendance_percent?: number | null
          passing_grade?: number
          scale_max?: number
          scale_min?: number
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          course_id?: string
          decimals?: number
          min_attendance_percent?: number | null
          passing_grade?: number
          scale_max?: number
          scale_min?: number
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "course_grading_course_id_fkey"
            columns: ["course_id"]
            isOneToOne: true
            referencedRelation: "courses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "course_grading_updated_by_fkey"
            columns: ["updated_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      course_modules: {
        Row: {
          course_id: string
          created_at: string
          id: string
          position: number
          title: string
          updated_at: string
        }
        Insert: {
          course_id: string
          created_at?: string
          id?: string
          position: number
          title: string
          updated_at?: string
        }
        Update: {
          course_id?: string
          created_at?: string
          id?: string
          position?: number
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "course_modules_course_id_fkey"
            columns: ["course_id"]
            isOneToOne: false
            referencedRelation: "courses"
            referencedColumns: ["id"]
          },
        ]
      }
      course_prerequisites: {
        Row: {
          course_id: string
          created_at: string
          required_course_id: string
        }
        Insert: {
          course_id: string
          created_at?: string
          required_course_id: string
        }
        Update: {
          course_id?: string
          created_at?: string
          required_course_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "course_prerequisites_course_id_fkey"
            columns: ["course_id"]
            isOneToOne: false
            referencedRelation: "courses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "course_prerequisites_required_course_id_fkey"
            columns: ["required_course_id"]
            isOneToOne: false
            referencedRelation: "courses"
            referencedColumns: ["id"]
          },
        ]
      }
      course_subject_areas: {
        Row: {
          course_id: string
          subject_area_id: string
        }
        Insert: {
          course_id: string
          subject_area_id: string
        }
        Update: {
          course_id?: string
          subject_area_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "course_subject_areas_course_id_fkey"
            columns: ["course_id"]
            isOneToOne: false
            referencedRelation: "courses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "course_subject_areas_subject_area_id_fkey"
            columns: ["subject_area_id"]
            isOneToOne: false
            referencedRelation: "subject_areas"
            referencedColumns: ["id"]
          },
        ]
      }
      course_teachers: {
        Row: {
          course_id: string
          created_at: string
          teacher_id: string
        }
        Insert: {
          course_id: string
          created_at?: string
          teacher_id: string
        }
        Update: {
          course_id?: string
          created_at?: string
          teacher_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "course_teachers_course_id_fkey"
            columns: ["course_id"]
            isOneToOne: false
            referencedRelation: "courses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "course_teachers_teacher_id_fkey"
            columns: ["teacher_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      courses: {
        Row: {
          cover_path: string | null
          created_at: string
          created_by: string | null
          description: string | null
          hours: number | null
          id: string
          level: string | null
          published_at: string | null
          search_vector: unknown
          slug: string
          status: Database["public"]["Enums"]["publication_status"]
          summary: string | null
          title: string
          updated_at: string
        }
        Insert: {
          cover_path?: string | null
          created_at?: string
          created_by?: string | null
          description?: string | null
          hours?: number | null
          id?: string
          level?: string | null
          published_at?: string | null
          search_vector?: unknown
          slug: string
          status?: Database["public"]["Enums"]["publication_status"]
          summary?: string | null
          title: string
          updated_at?: string
        }
        Update: {
          cover_path?: string | null
          created_at?: string
          created_by?: string | null
          description?: string | null
          hours?: number | null
          id?: string
          level?: string | null
          published_at?: string | null
          search_vector?: unknown
          slug?: string
          status?: Database["public"]["Enums"]["publication_status"]
          summary?: string | null
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "courses_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      enrollment_requests: {
        Row: {
          cancelled_at: string | null
          course_id: string | null
          id: string
          program_id: string | null
          requested_at: string
          review_note: string | null
          reviewed_at: string | null
          reviewed_by: string | null
          status: Database["public"]["Enums"]["request_status"]
          student_id: string
        }
        Insert: {
          cancelled_at?: string | null
          course_id?: string | null
          id?: string
          program_id?: string | null
          requested_at?: string
          review_note?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: Database["public"]["Enums"]["request_status"]
          student_id: string
        }
        Update: {
          cancelled_at?: string | null
          course_id?: string | null
          id?: string
          program_id?: string | null
          requested_at?: string
          review_note?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: Database["public"]["Enums"]["request_status"]
          student_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "enrollment_requests_course_id_fkey"
            columns: ["course_id"]
            isOneToOne: false
            referencedRelation: "courses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "enrollment_requests_program_id_fkey"
            columns: ["program_id"]
            isOneToOne: false
            referencedRelation: "programs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "enrollment_requests_reviewed_by_fkey"
            columns: ["reviewed_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "enrollment_requests_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      enrollments: {
        Row: {
          cancelled_at: string | null
          cancelled_by: string | null
          completed_at: string | null
          course_id: string
          enrolled_at: string
          enrolled_by: string | null
          id: string
          status: Database["public"]["Enums"]["enrollment_status"]
          student_id: string
        }
        Insert: {
          cancelled_at?: string | null
          cancelled_by?: string | null
          completed_at?: string | null
          course_id: string
          enrolled_at?: string
          enrolled_by?: string | null
          id?: string
          status?: Database["public"]["Enums"]["enrollment_status"]
          student_id: string
        }
        Update: {
          cancelled_at?: string | null
          cancelled_by?: string | null
          completed_at?: string | null
          course_id?: string
          enrolled_at?: string
          enrolled_by?: string | null
          id?: string
          status?: Database["public"]["Enums"]["enrollment_status"]
          student_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "enrollments_cancelled_by_fkey"
            columns: ["cancelled_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "enrollments_course_id_fkey"
            columns: ["course_id"]
            isOneToOne: false
            referencedRelation: "courses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "enrollments_enrolled_by_fkey"
            columns: ["enrolled_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "enrollments_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      grade_components: {
        Row: {
          course_id: string
          created_at: string
          id: string
          kind: Database["public"]["Enums"]["grade_component_kind"]
          position: number
          published_at: string | null
          quiz_id: string | null
          required: boolean
          title: string
          updated_at: string
          weight: number
        }
        Insert: {
          course_id: string
          created_at?: string
          id?: string
          kind: Database["public"]["Enums"]["grade_component_kind"]
          position?: number
          published_at?: string | null
          quiz_id?: string | null
          required?: boolean
          title: string
          updated_at?: string
          weight: number
        }
        Update: {
          course_id?: string
          created_at?: string
          id?: string
          kind?: Database["public"]["Enums"]["grade_component_kind"]
          position?: number
          published_at?: string | null
          quiz_id?: string | null
          required?: boolean
          title?: string
          updated_at?: string
          weight?: number
        }
        Relationships: [
          {
            foreignKeyName: "grade_components_course_id_fkey"
            columns: ["course_id"]
            isOneToOne: false
            referencedRelation: "course_grading"
            referencedColumns: ["course_id"]
          },
          {
            foreignKeyName: "grade_components_quiz_id_course_id_fkey"
            columns: ["quiz_id", "course_id"]
            isOneToOne: false
            referencedRelation: "quizzes"
            referencedColumns: ["id", "course_id"]
          },
        ]
      }
      grade_corrections: {
        Row: {
          course_id: string
          id: string
          new_condition: Database["public"]["Enums"]["grade_condition"]
          new_grade: number | null
          previous_condition: Database["public"]["Enums"]["grade_condition"]
          previous_grade: number | null
          reason: string
          record_id: string
          requested_at: string
          requested_by: string
          review_note: string | null
          reviewed_at: string | null
          reviewed_by: string | null
          status: Database["public"]["Enums"]["request_status"]
          student_id: string
        }
        Insert: {
          course_id: string
          id?: string
          new_condition: Database["public"]["Enums"]["grade_condition"]
          new_grade?: number | null
          previous_condition: Database["public"]["Enums"]["grade_condition"]
          previous_grade?: number | null
          reason: string
          record_id: string
          requested_at?: string
          requested_by: string
          review_note?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: Database["public"]["Enums"]["request_status"]
          student_id: string
        }
        Update: {
          course_id?: string
          id?: string
          new_condition?: Database["public"]["Enums"]["grade_condition"]
          new_grade?: number | null
          previous_condition?: Database["public"]["Enums"]["grade_condition"]
          previous_grade?: number | null
          reason?: string
          record_id?: string
          requested_at?: string
          requested_by?: string
          review_note?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: Database["public"]["Enums"]["request_status"]
          student_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "grade_corrections_record_id_student_id_fkey"
            columns: ["record_id", "student_id"]
            isOneToOne: false
            referencedRelation: "grade_record_lines"
            referencedColumns: ["record_id", "student_id"]
          },
          {
            foreignKeyName: "grade_corrections_requested_by_fkey"
            columns: ["requested_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "grade_corrections_reviewed_by_fkey"
            columns: ["reviewed_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      grade_record_lines: {
        Row: {
          attendance_percent: number | null
          condition: Database["public"]["Enums"]["grade_condition"]
          corrected_at: string | null
          course_id: string
          detail: Json
          final_grade: number | null
          record_id: string
          student_id: string
        }
        Insert: {
          attendance_percent?: number | null
          condition: Database["public"]["Enums"]["grade_condition"]
          corrected_at?: string | null
          course_id: string
          detail?: Json
          final_grade?: number | null
          record_id: string
          student_id: string
        }
        Update: {
          attendance_percent?: number | null
          condition?: Database["public"]["Enums"]["grade_condition"]
          corrected_at?: string | null
          course_id?: string
          detail?: Json
          final_grade?: number | null
          record_id?: string
          student_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "grade_record_lines_record_id_course_id_fkey"
            columns: ["record_id", "course_id"]
            isOneToOne: false
            referencedRelation: "grade_records"
            referencedColumns: ["id", "course_id"]
          },
          {
            foreignKeyName: "grade_record_lines_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      grade_records: {
        Row: {
          closed_at: string
          closed_by: string | null
          course_id: string
          decimals: number
          id: string
          number: number
          passing_grade: number
          scale_max: number
          scale_min: number
        }
        Insert: {
          closed_at?: string
          closed_by?: string | null
          course_id: string
          decimals: number
          id?: string
          number: number
          passing_grade: number
          scale_max: number
          scale_min: number
        }
        Update: {
          closed_at?: string
          closed_by?: string | null
          course_id?: string
          decimals?: number
          id?: string
          number?: number
          passing_grade?: number
          scale_max?: number
          scale_min?: number
        }
        Relationships: [
          {
            foreignKeyName: "grade_records_closed_by_fkey"
            columns: ["closed_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "grade_records_course_id_fkey"
            columns: ["course_id"]
            isOneToOne: false
            referencedRelation: "courses"
            referencedColumns: ["id"]
          },
        ]
      }
      lesson_attendance: {
        Row: {
          course_id: string
          joined_at: string | null
          lesson_id: string
          recorded_by: string | null
          status: Database["public"]["Enums"]["attendance_status"]
          student_id: string
          updated_at: string
        }
        Insert: {
          course_id: string
          joined_at?: string | null
          lesson_id: string
          recorded_by?: string | null
          status: Database["public"]["Enums"]["attendance_status"]
          student_id: string
          updated_at?: string
        }
        Update: {
          course_id?: string
          joined_at?: string | null
          lesson_id?: string
          recorded_by?: string | null
          status?: Database["public"]["Enums"]["attendance_status"]
          student_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "lesson_attendance_lesson_id_course_id_fkey"
            columns: ["lesson_id", "course_id"]
            isOneToOne: false
            referencedRelation: "lessons"
            referencedColumns: ["id", "course_id"]
          },
          {
            foreignKeyName: "lesson_attendance_recorded_by_fkey"
            columns: ["recorded_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "lesson_attendance_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      lesson_materials: {
        Row: {
          course_id: string
          created_at: string
          created_by: string | null
          id: string
          kind: Database["public"]["Enums"]["material_kind"]
          lesson_id: string
          mime_type: string | null
          position: number
          size_bytes: number | null
          storage_path: string | null
          title: string
          updated_at: string
          url: string | null
        }
        Insert: {
          course_id: string
          created_at?: string
          created_by?: string | null
          id?: string
          kind: Database["public"]["Enums"]["material_kind"]
          lesson_id: string
          mime_type?: string | null
          position?: number
          size_bytes?: number | null
          storage_path?: string | null
          title: string
          updated_at?: string
          url?: string | null
        }
        Update: {
          course_id?: string
          created_at?: string
          created_by?: string | null
          id?: string
          kind?: Database["public"]["Enums"]["material_kind"]
          lesson_id?: string
          mime_type?: string | null
          position?: number
          size_bytes?: number | null
          storage_path?: string | null
          title?: string
          updated_at?: string
          url?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "lesson_materials_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "lesson_materials_lesson_id_course_id_fkey"
            columns: ["lesson_id", "course_id"]
            isOneToOne: false
            referencedRelation: "lessons"
            referencedColumns: ["id", "course_id"]
          },
        ]
      }
      lesson_progress: {
        Row: {
          completed_at: string | null
          course_id: string
          last_viewed_at: string
          lesson_id: string
          student_id: string
        }
        Insert: {
          completed_at?: string | null
          course_id: string
          last_viewed_at?: string
          lesson_id: string
          student_id: string
        }
        Update: {
          completed_at?: string | null
          course_id?: string
          last_viewed_at?: string
          lesson_id?: string
          student_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "lesson_progress_lesson_id_course_id_fkey"
            columns: ["lesson_id", "course_id"]
            isOneToOne: false
            referencedRelation: "lessons"
            referencedColumns: ["id", "course_id"]
          },
          {
            foreignKeyName: "lesson_progress_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      lessons: {
        Row: {
          bunny_video_id: string | null
          course_id: string
          created_at: string
          description: string | null
          external_url: string | null
          id: string
          module_id: string
          position: number
          scheduled_at: string | null
          status: Database["public"]["Enums"]["publication_status"]
          title: string
          type: Database["public"]["Enums"]["lesson_type"]
          updated_at: string
          video_duration_seconds: number | null
        }
        Insert: {
          bunny_video_id?: string | null
          course_id: string
          created_at?: string
          description?: string | null
          external_url?: string | null
          id?: string
          module_id: string
          position: number
          scheduled_at?: string | null
          status?: Database["public"]["Enums"]["publication_status"]
          title: string
          type: Database["public"]["Enums"]["lesson_type"]
          updated_at?: string
          video_duration_seconds?: number | null
        }
        Update: {
          bunny_video_id?: string | null
          course_id?: string
          created_at?: string
          description?: string | null
          external_url?: string | null
          id?: string
          module_id?: string
          position?: number
          scheduled_at?: string | null
          status?: Database["public"]["Enums"]["publication_status"]
          title?: string
          type?: Database["public"]["Enums"]["lesson_type"]
          updated_at?: string
          video_duration_seconds?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "lessons_module_id_course_id_fkey"
            columns: ["module_id", "course_id"]
            isOneToOne: false
            referencedRelation: "course_modules"
            referencedColumns: ["id", "course_id"]
          },
        ]
      }
      message_threads: {
        Row: {
          course_id: string
          created_at: string
          id: string
          last_message_at: string
          student_id: string
        }
        Insert: {
          course_id: string
          created_at?: string
          id?: string
          last_message_at?: string
          student_id: string
        }
        Update: {
          course_id?: string
          created_at?: string
          id?: string
          last_message_at?: string
          student_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "message_threads_course_id_fkey"
            columns: ["course_id"]
            isOneToOne: false
            referencedRelation: "courses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "message_threads_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      messages: {
        Row: {
          author_id: string
          body: string
          created_at: string
          id: string
          thread_id: string
        }
        Insert: {
          author_id: string
          body: string
          created_at?: string
          id?: string
          thread_id: string
        }
        Update: {
          author_id?: string
          body?: string
          created_at?: string
          id?: string
          thread_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "messages_author_id_fkey"
            columns: ["author_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "messages_thread_id_fkey"
            columns: ["thread_id"]
            isOneToOne: false
            referencedRelation: "message_threads"
            referencedColumns: ["id"]
          },
        ]
      }
      newsletter_subscriptions: {
        Row: {
          created_at: string
          email: string
          id: string
          privacy_version: string
        }
        Insert: {
          created_at?: string
          email: string
          id?: string
          privacy_version: string
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          privacy_version?: string
        }
        Relationships: []
      }
      posts: {
        Row: {
          author_name: string
          body: string
          cover_alt: string | null
          cover_path: string | null
          created_at: string
          created_by: string | null
          id: string
          kind: Database["public"]["Enums"]["post_kind"]
          published_at: string | null
          slug: string
          status: Database["public"]["Enums"]["publication_status"]
          summary: string
          title: string
          updated_at: string
        }
        Insert: {
          author_name: string
          body?: string
          cover_alt?: string | null
          cover_path?: string | null
          created_at?: string
          created_by?: string | null
          id?: string
          kind: Database["public"]["Enums"]["post_kind"]
          published_at?: string | null
          slug: string
          status?: Database["public"]["Enums"]["publication_status"]
          summary: string
          title: string
          updated_at?: string
        }
        Update: {
          author_name?: string
          body?: string
          cover_alt?: string | null
          cover_path?: string | null
          created_at?: string
          created_by?: string | null
          id?: string
          kind?: Database["public"]["Enums"]["post_kind"]
          published_at?: string | null
          slug?: string
          status?: Database["public"]["Enums"]["publication_status"]
          summary?: string
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "posts_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          created_at: string
          email: string
          full_name: string
          id: string
          is_active: boolean
          privacy_accepted_at: string | null
          role: Database["public"]["Enums"]["user_role"]
          signup_source: Database["public"]["Enums"]["signup_source"]
          updated_at: string
        }
        Insert: {
          created_at?: string
          email: string
          full_name: string
          id: string
          is_active?: boolean
          privacy_accepted_at?: string | null
          role?: Database["public"]["Enums"]["user_role"]
          signup_source: Database["public"]["Enums"]["signup_source"]
          updated_at?: string
        }
        Update: {
          created_at?: string
          email?: string
          full_name?: string
          id?: string
          is_active?: boolean
          privacy_accepted_at?: string | null
          role?: Database["public"]["Enums"]["user_role"]
          signup_source?: Database["public"]["Enums"]["signup_source"]
          updated_at?: string
        }
        Relationships: []
      }
      program_courses: {
        Row: {
          course_id: string
          position: number
          program_id: string
        }
        Insert: {
          course_id: string
          position?: number
          program_id: string
        }
        Update: {
          course_id?: string
          position?: number
          program_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "program_courses_course_id_fkey"
            columns: ["course_id"]
            isOneToOne: false
            referencedRelation: "courses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "program_courses_program_id_fkey"
            columns: ["program_id"]
            isOneToOne: false
            referencedRelation: "programs"
            referencedColumns: ["id"]
          },
        ]
      }
      program_enrollments: {
        Row: {
          cancelled_at: string | null
          cancelled_by: string | null
          completed_at: string | null
          enrolled_at: string
          enrolled_by: string | null
          id: string
          program_id: string
          status: Database["public"]["Enums"]["enrollment_status"]
          student_id: string
        }
        Insert: {
          cancelled_at?: string | null
          cancelled_by?: string | null
          completed_at?: string | null
          enrolled_at?: string
          enrolled_by?: string | null
          id?: string
          program_id: string
          status?: Database["public"]["Enums"]["enrollment_status"]
          student_id: string
        }
        Update: {
          cancelled_at?: string | null
          cancelled_by?: string | null
          completed_at?: string | null
          enrolled_at?: string
          enrolled_by?: string | null
          id?: string
          program_id?: string
          status?: Database["public"]["Enums"]["enrollment_status"]
          student_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "program_enrollments_cancelled_by_fkey"
            columns: ["cancelled_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "program_enrollments_enrolled_by_fkey"
            columns: ["enrolled_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "program_enrollments_program_id_fkey"
            columns: ["program_id"]
            isOneToOne: false
            referencedRelation: "programs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "program_enrollments_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      program_subject_areas: {
        Row: {
          program_id: string
          subject_area_id: string
        }
        Insert: {
          program_id: string
          subject_area_id: string
        }
        Update: {
          program_id?: string
          subject_area_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "program_subject_areas_program_id_fkey"
            columns: ["program_id"]
            isOneToOne: false
            referencedRelation: "programs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "program_subject_areas_subject_area_id_fkey"
            columns: ["subject_area_id"]
            isOneToOne: false
            referencedRelation: "subject_areas"
            referencedColumns: ["id"]
          },
        ]
      }
      programs: {
        Row: {
          cover_path: string | null
          created_at: string
          created_by: string | null
          description: string | null
          hours: number | null
          id: string
          published_at: string | null
          slug: string
          status: Database["public"]["Enums"]["publication_status"]
          summary: string | null
          title: string
          type: Database["public"]["Enums"]["program_type"]
          updated_at: string
        }
        Insert: {
          cover_path?: string | null
          created_at?: string
          created_by?: string | null
          description?: string | null
          hours?: number | null
          id?: string
          published_at?: string | null
          slug: string
          status?: Database["public"]["Enums"]["publication_status"]
          summary?: string | null
          title: string
          type: Database["public"]["Enums"]["program_type"]
          updated_at?: string
        }
        Update: {
          cover_path?: string | null
          created_at?: string
          created_by?: string | null
          description?: string | null
          hours?: number | null
          id?: string
          published_at?: string | null
          slug?: string
          status?: Database["public"]["Enums"]["publication_status"]
          summary?: string | null
          title?: string
          type?: Database["public"]["Enums"]["program_type"]
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "programs_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      quiz_attempts: {
        Row: {
          attempt_number: number
          deadline_at: string | null
          id: string
          passed: boolean | null
          quiz_id: string
          score: number | null
          started_at: string
          status: Database["public"]["Enums"]["attempt_status"]
          student_id: string
          submitted_at: string | null
        }
        Insert: {
          attempt_number: number
          deadline_at?: string | null
          id?: string
          passed?: boolean | null
          quiz_id: string
          score?: number | null
          started_at?: string
          status?: Database["public"]["Enums"]["attempt_status"]
          student_id: string
          submitted_at?: string | null
        }
        Update: {
          attempt_number?: number
          deadline_at?: string | null
          id?: string
          passed?: boolean | null
          quiz_id?: string
          score?: number | null
          started_at?: string
          status?: Database["public"]["Enums"]["attempt_status"]
          student_id?: string
          submitted_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "quiz_attempts_quiz_id_fkey"
            columns: ["quiz_id"]
            isOneToOne: false
            referencedRelation: "quizzes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "quiz_attempts_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      quiz_options: {
        Row: {
          course_id: string
          id: string
          is_correct: boolean
          position: number
          question_id: string
          text: string
        }
        Insert: {
          course_id: string
          id?: string
          is_correct?: boolean
          position?: number
          question_id: string
          text: string
        }
        Update: {
          course_id?: string
          id?: string
          is_correct?: boolean
          position?: number
          question_id?: string
          text?: string
        }
        Relationships: [
          {
            foreignKeyName: "quiz_options_question_id_course_id_fkey"
            columns: ["question_id", "course_id"]
            isOneToOne: false
            referencedRelation: "quiz_questions"
            referencedColumns: ["id", "course_id"]
          },
        ]
      }
      quiz_questions: {
        Row: {
          course_id: string
          id: string
          points: number
          position: number
          prompt: string
          quiz_id: string
          type: Database["public"]["Enums"]["question_type"]
        }
        Insert: {
          course_id: string
          id?: string
          points?: number
          position?: number
          prompt: string
          quiz_id: string
          type: Database["public"]["Enums"]["question_type"]
        }
        Update: {
          course_id?: string
          id?: string
          points?: number
          position?: number
          prompt?: string
          quiz_id?: string
          type?: Database["public"]["Enums"]["question_type"]
        }
        Relationships: [
          {
            foreignKeyName: "quiz_questions_quiz_id_course_id_fkey"
            columns: ["quiz_id", "course_id"]
            isOneToOne: false
            referencedRelation: "quizzes"
            referencedColumns: ["id", "course_id"]
          },
        ]
      }
      quizzes: {
        Row: {
          course_id: string
          created_at: string
          description: string | null
          id: string
          max_attempts: number | null
          module_id: string | null
          passing_score: number
          status: Database["public"]["Enums"]["publication_status"]
          time_limit_minutes: number | null
          title: string
          updated_at: string
        }
        Insert: {
          course_id: string
          created_at?: string
          description?: string | null
          id?: string
          max_attempts?: number | null
          module_id?: string | null
          passing_score?: number
          status?: Database["public"]["Enums"]["publication_status"]
          time_limit_minutes?: number | null
          title: string
          updated_at?: string
        }
        Update: {
          course_id?: string
          created_at?: string
          description?: string | null
          id?: string
          max_attempts?: number | null
          module_id?: string | null
          passing_score?: number
          status?: Database["public"]["Enums"]["publication_status"]
          time_limit_minutes?: number | null
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "quizzes_course_id_fkey"
            columns: ["course_id"]
            isOneToOne: false
            referencedRelation: "courses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "quizzes_module_id_fkey"
            columns: ["module_id"]
            isOneToOne: false
            referencedRelation: "course_modules"
            referencedColumns: ["id"]
          },
        ]
      }
      subject_areas: {
        Row: {
          cover_alt: string | null
          cover_path: string | null
          created_at: string
          description: string | null
          id: string
          is_public: boolean
          name: string
          position_order: number
          slug: string
          updated_at: string
        }
        Insert: {
          cover_alt?: string | null
          cover_path?: string | null
          created_at?: string
          description?: string | null
          id?: string
          is_public?: boolean
          name: string
          position_order?: number
          slug: string
          updated_at?: string
        }
        Update: {
          cover_alt?: string | null
          cover_path?: string | null
          created_at?: string
          description?: string | null
          id?: string
          is_public?: boolean
          name?: string
          position_order?: number
          slug?: string
          updated_at?: string
        }
        Relationships: []
      }
      teacher_profiles: {
        Row: {
          bio: string | null
          created_at: string
          display_name: string
          headline: string | null
          is_public: boolean
          photo_path: string | null
          profile_id: string
          slug: string
          updated_at: string
        }
        Insert: {
          bio?: string | null
          created_at?: string
          display_name: string
          headline?: string | null
          is_public?: boolean
          photo_path?: string | null
          profile_id: string
          slug: string
          updated_at?: string
        }
        Update: {
          bio?: string | null
          created_at?: string
          display_name?: string
          headline?: string | null
          is_public?: boolean
          photo_path?: string | null
          profile_id?: string
          slug?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "teacher_profiles_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: true
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      thread_reads: {
        Row: {
          last_read_at: string
          thread_id: string
          user_id: string
        }
        Insert: {
          last_read_at?: string
          thread_id: string
          user_id: string
        }
        Update: {
          last_read_at?: string
          thread_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "thread_reads_thread_id_fkey"
            columns: ["thread_id"]
            isOneToOne: false
            referencedRelation: "message_threads"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "thread_reads_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      transcripts: {
        Row: {
          code: string
          content: Json
          id: string
          issued_at: string
          student_id: string
          student_name: string
        }
        Insert: {
          code: string
          content: Json
          id?: string
          issued_at?: string
          student_id: string
          student_name: string
        }
        Update: {
          code?: string
          content?: Json
          id?: string
          issued_at?: string
          student_id?: string
          student_name?: string
        }
        Relationships: [
          {
            foreignKeyName: "transcripts_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      accept_privacy_policy: { Args: never; Returns: undefined }
      admin_approve_enrollment_request: {
        Args: { p_request_id: string }
        Returns: undefined
      }
      admin_cancel_enrollment: {
        Args: { p_enrollment_id: string }
        Returns: undefined
      }
      admin_cancel_program_enrollment: {
        Args: { p_program_enrollment_id: string }
        Returns: undefined
      }
      admin_delete_newsletter_subscription: {
        Args: { p_subscription_id: string }
        Returns: undefined
      }
      admin_enroll_student: {
        Args: { p_course_id: string; p_student_id: string }
        Returns: string
      }
      admin_enroll_student_in_program: {
        Args: { p_program_id: string; p_student_id: string }
        Returns: string
      }
      admin_reject_enrollment_request: {
        Args: { p_note?: string; p_request_id: string }
        Returns: undefined
      }
      admin_review_grade_correction: {
        Args: { p_approve: boolean; p_correction_id: string; p_note?: string }
        Returns: undefined
      }
      admin_set_user_active: {
        Args: { p_active: boolean; p_user_id: string }
        Returns: undefined
      }
      admin_set_user_role: {
        Args: {
          p_role: Database["public"]["Enums"]["user_role"]
          p_user_id: string
        }
        Returns: undefined
      }
      can_post_in_thread: { Args: { p_thread_id: string }; Returns: boolean }
      cancel_enrollment_request: {
        Args: { p_request_id: string }
        Returns: undefined
      }
      cancel_grade_correction: {
        Args: { p_correction_id: string }
        Returns: undefined
      }
      close_grade_record: { Args: { p_course_id: string }; Returns: number }
      enroll_program_internal: {
        Args: { p_program_id: string; p_student_id: string }
        Returns: string
      }
      enroll_student_internal: {
        Args: { p_course_id: string; p_student_id: string }
        Returns: string
      }
      get_attempt_questions: { Args: { p_attempt_id: string }; Returns: Json }
      get_gradebook: {
        Args: { p_course_id: string }
        Returns: {
          attendance_percent: number
          closed_condition: Database["public"]["Enums"]["grade_condition"]
          closed_grade: number
          components: Json
          condition: Database["public"]["Enums"]["grade_condition"]
          email: string
          final_grade: number
          full_name: string
          record_number: number
          student_id: string
        }[]
      }
      get_my_course_grades: {
        Args: never
        Returns: {
          attendance_percent: number
          closed_at: string
          components: Json
          course_id: string
          course_title: string
          final_condition: Database["public"]["Enums"]["grade_condition"]
          final_grade: number
          min_attendance_percent: number
          passing_grade: number
          provisional_condition: Database["public"]["Enums"]["grade_condition"]
          provisional_grade: number
          record_number: number
          scale_max: number
          scale_min: number
        }[]
      }
      issue_certificate_if_eligible: {
        Args: { p_course_id: string; p_student_id: string }
        Returns: undefined
      }
      issue_transcript: { Args: never; Returns: string }
      mark_thread_read: { Args: { p_thread_id: string }; Returns: undefined }
      post_message: {
        Args: { p_body: string; p_thread_id: string }
        Returns: string
      }
      public_program_outline: {
        Args: { p_program_id: string }
        Returns: {
          course_id: string
          duration_seconds: number
          lesson_position: number
          lesson_title: string
          lesson_type: Database["public"]["Enums"]["lesson_type"]
          module_id: string
          module_position: number
          module_title: string
        }[]
      }
      public_program_teachers: {
        Args: { p_program_id: string }
        Returns: {
          display_name: string
          headline: string
          photo_path: string
          slug: string
        }[]
      }
      record_lesson_progress: {
        Args: { p_completed?: boolean; p_lesson_id: string }
        Returns: undefined
      }
      record_live_attendance: {
        Args: { p_lesson_id: string }
        Returns: undefined
      }
      request_enrollment: {
        Args: { p_course_id?: string; p_program_id?: string }
        Returns: string
      }
      request_grade_correction: {
        Args: {
          p_new_condition: Database["public"]["Enums"]["grade_condition"]
          p_new_grade: number
          p_reason: string
          p_record_id: string
          p_student_id: string
        }
        Returns: string
      }
      save_attempt_answer: {
        Args: {
          p_attempt_id: string
          p_option_id: string
          p_question_id: string
        }
        Returns: undefined
      }
      set_attendance: {
        Args: {
          p_lesson_id: string
          p_status: Database["public"]["Enums"]["attendance_status"]
          p_student_id: string
        }
        Returns: undefined
      }
      set_manual_grade: {
        Args: {
          p_component_id: string
          p_feedback?: string
          p_grade: number
          p_student_id: string
        }
        Returns: undefined
      }
      start_course_thread: { Args: { p_course_id: string }; Returns: string }
      start_quiz_attempt: { Args: { p_quiz_id: string }; Returns: string }
      submit_quiz_attempt: { Args: { p_attempt_id: string }; Returns: Json }
      subscribe_newsletter: {
        Args: { p_email: string; p_privacy_version: string }
        Returns: undefined
      }
      unread_thread_ids: { Args: never; Returns: string[] }
      validate_certificate: { Args: { p_code: string }; Returns: Json }
      validate_transcript: { Args: { p_code: string }; Returns: Json }
      write_audit: {
        Args: {
          p_action: string
          p_entity_id: string
          p_entity_type: string
          p_metadata?: Json
        }
        Returns: undefined
      }
    }
    Enums: {
      affiliation_kind: "agreement" | "certification"
      attempt_status: "in_progress" | "submitted" | "expired"
      attendance_status: "present" | "absent" | "excused"
      enrollment_status: "active" | "cancelled"
      grade_component_kind: "quiz" | "manual" | "attendance"
      grade_condition: "approved" | "failed" | "absent"
      lesson_type: "video" | "resource" | "live_session"
      material_kind: "file" | "link"
      post_kind: "news" | "research"
      program_type: "diploma" | "specialization" | "course" | "seminar"
      publication_status: "draft" | "published"
      question_type: "multiple_choice" | "true_false"
      request_status: "pending" | "approved" | "rejected" | "cancelled"
      signup_source: "self_registration" | "admin_invite" | "oauth_registration"
      user_role: "admin" | "teacher" | "student"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      affiliation_kind: ["agreement", "certification"],
      attempt_status: ["in_progress", "submitted", "expired"],
      attendance_status: ["present", "absent", "excused"],
      enrollment_status: ["active", "cancelled"],
      grade_component_kind: ["quiz", "manual", "attendance"],
      grade_condition: ["approved", "failed", "absent"],
      lesson_type: ["video", "resource", "live_session"],
      material_kind: ["file", "link"],
      post_kind: ["news", "research"],
      program_type: ["diploma", "specialization", "course", "seminar"],
      publication_status: ["draft", "published"],
      question_type: ["multiple_choice", "true_false"],
      request_status: ["pending", "approved", "rejected", "cancelled"],
      signup_source: [
        "self_registration",
        "admin_invite",
        "oauth_registration",
      ],
      user_role: ["admin", "teacher", "student"],
    },
  },
} as const
