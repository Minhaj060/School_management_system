-- Merge legacy duplicate exam rows that represent the same logical exam.
-- Run only after a fresh backup and after 20261209_exam_multiclass_support.sql.
-- Groups are matched by normalized name, academic year and exact date range.
-- A group with duplicate student+subject results is skipped to avoid overwriting marks.

DROP TEMPORARY TABLE IF EXISTS tmp_exam_merge_map;
DROP TEMPORARY TABLE IF EXISTS tmp_exam_merge_conflicts;
DROP TEMPORARY TABLE IF EXISTS tmp_exam_merge_safe;

CREATE TEMPORARY TABLE tmp_exam_merge_map (
    duplicate_id INT PRIMARY KEY,
    keeper_id INT NOT NULL
);

INSERT INTO tmp_exam_merge_map (duplicate_id, keeper_id)
SELECT source.exam_id, MIN(target.exam_id)
FROM exams source
JOIN exams target
  ON LOWER(TRIM(target.exam_name)) = LOWER(TRIM(source.exam_name))
 AND target.academic_year <=> source.academic_year
 AND target.start_date <=> source.start_date
 AND target.end_date <=> source.end_date
GROUP BY source.exam_id
HAVING MIN(target.exam_id) < source.exam_id;

-- If moving results would violate UNIQUE(exam_id, student_id, subject_id),
-- skip the entire logical exam group rather than discard or overwrite a result.
CREATE TEMPORARY TABLE tmp_exam_merge_conflicts (
    keeper_id INT PRIMARY KEY
);

INSERT INTO tmp_exam_merge_conflicts (keeper_id)
SELECT conflict_rows.keeper_id
FROM (
    SELECT COALESCE(m.keeper_id, r.exam_id) AS keeper_id,
           r.student_id,
           r.subject_id,
           COUNT(*) AS result_count
    FROM results r
    LEFT JOIN tmp_exam_merge_map m ON m.duplicate_id = r.exam_id
    GROUP BY COALESCE(m.keeper_id, r.exam_id), r.student_id, r.subject_id
    HAVING COUNT(*) > 1
) conflict_rows
JOIN tmp_exam_merge_map mapped ON mapped.keeper_id = conflict_rows.keeper_id
GROUP BY conflict_rows.keeper_id;

CREATE TEMPORARY TABLE tmp_exam_merge_safe AS
SELECT m.duplicate_id, m.keeper_id
FROM tmp_exam_merge_map m
LEFT JOIN tmp_exam_merge_conflicts c ON c.keeper_id = m.keeper_id
WHERE c.keeper_id IS NULL;

START TRANSACTION;

-- Preserve every class assignment from the duplicate exam records.
INSERT IGNORE INTO exam_classes (exam_id, class_id)
SELECT safe.keeper_id, ec.class_id
FROM tmp_exam_merge_safe safe
JOIN exam_classes ec ON ec.exam_id = safe.duplicate_id;

-- Backfill legacy class_id values into the keeper mapping.
INSERT IGNORE INTO exam_classes (exam_id, class_id)
SELECT safe.keeper_id, duplicate_exam.class_id
FROM tmp_exam_merge_safe safe
JOIN exams duplicate_exam ON duplicate_exam.exam_id = safe.duplicate_id
WHERE duplicate_exam.class_id IS NOT NULL;

-- Keep a published state if any duplicate mapping was already published.
UPDATE exam_classes keeper_class
JOIN tmp_exam_merge_safe safe ON safe.keeper_id = keeper_class.exam_id
JOIN exam_classes duplicate_class
  ON duplicate_class.exam_id = safe.duplicate_id
 AND duplicate_class.class_id = keeper_class.class_id
SET keeper_class.result_status =
        CASE WHEN duplicate_class.result_status = 'published'
             THEN 'published' ELSE keeper_class.result_status END,
    keeper_class.published_at =
        CASE WHEN duplicate_class.result_status = 'published'
             THEN COALESCE(keeper_class.published_at, duplicate_class.published_at)
             ELSE keeper_class.published_at END;

-- Repoint dependent records before deleting duplicate exam rows.
UPDATE exam_schedule schedule_row
JOIN tmp_exam_merge_safe safe ON safe.duplicate_id = schedule_row.exam_id
SET schedule_row.exam_id = safe.keeper_id;

UPDATE results result_row
JOIN tmp_exam_merge_safe safe ON safe.duplicate_id = result_row.exam_id
SET result_row.exam_id = safe.keeper_id;

DELETE duplicate_exam
FROM exams duplicate_exam
JOIN tmp_exam_merge_safe safe ON safe.duplicate_id = duplicate_exam.exam_id;

COMMIT;

-- Report groups that were safely merged and groups intentionally left untouched.
SELECT COUNT(*) AS merged_exam_rows
FROM tmp_exam_merge_safe;

SELECT conflict.keeper_id,
       GROUP_CONCAT(mapped.duplicate_id ORDER BY mapped.duplicate_id) AS duplicate_exam_ids_not_merged,
       'Skipped because moving results would create duplicate student/subject results' AS reason
FROM tmp_exam_merge_conflicts conflict
JOIN tmp_exam_merge_map mapped ON mapped.keeper_id = conflict.keeper_id
GROUP BY conflict.keeper_id;

DROP TEMPORARY TABLE IF EXISTS tmp_exam_merge_safe;
DROP TEMPORARY TABLE IF EXISTS tmp_exam_merge_conflicts;
DROP TEMPORARY TABLE IF EXISTS tmp_exam_merge_map;
