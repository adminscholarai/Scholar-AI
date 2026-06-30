# Database Design

Recommended database: PostgreSQL with object storage for uploaded files and a vector/search index for resource retrieval.

## Core Tables

users(id, email, password_hash, google_subject, role, status, created_at, updated_at)
student_profiles(user_id, full_name, class_level, daily_goal_minutes, learning_style, profile_picture_url, notifications_enabled)
student_subjects(user_id, subject_id)
boards(id, name)
classes(id, board_id, level)
subjects(id, class_id, name)
chapters(id, subject_id, name, sort_order)
topics(id, chapter_id, name, sort_order)
resources(id, owner_user_id, uploaded_by_admin_id, class_id, subject_id, chapter_id, topic_id, title, file_url, file_type, status, created_at)
resource_chunks(id, resource_id, chunk_text, embedding_ref, page_number, token_count)
study_sessions(id, user_id, subject_id, chapter_id, topic_id, question, explanation_mode, source_resource_id, minutes, score, created_at)
knowledge_check_questions(id, session_id, question, options_json, correct_index)
notes(id, user_id, subject_id, chapter_id, topic_id, question, answer, source_label, source_resource_id, created_at)
worksheets(id, user_id, subject_id, chapter_id, difficulty, question_type, question_count, score, score_max, created_at)
worksheet_questions(id, worksheet_id, prompt, options_json, correct_index, rubric)
bookmarks(id, user_id, resource_id, created_at)
learning_insights(user_id, weak_topics_json, strong_topics_json, recent_behavior_json, updated_at)
daily_goal_progress(user_id, progress_date, minutes_completed)
achievements(id, code, name, criteria_json)
student_achievements(user_id, achievement_id, awarded_at)
xp_events(id, user_id, amount, reason, created_at)
friend_requests(id, from_user_id, to_user_id, status, created_at, responded_at)
friends(user_id, friend_user_id, created_at)
notifications(id, user_id, type, message, read_at, created_at)

## Constraints

- Unique user email.
- Unique accepted friendship pair.
- Study session retention job keeps only the five most recent unsaved AI sessions per student.
- Saved notes are retained until deleted.
- Admin analytics should aggregate data and avoid private student notes/conversations.
