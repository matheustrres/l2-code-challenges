SELECT
    r.id AS room_id,
    b.name AS building,
    CASE cs.day_of_week
        WHEN 1 THEN 'Monday'
        WHEN 2 THEN 'Tuesday'
        WHEN 3 THEN 'Wednesday'
        WHEN 4 THEN 'Thursday'
        WHEN 5 THEN 'Friday'
        WHEN 6 THEN 'Saturday'
        WHEN 7 THEN 'Sunday'
    END AS day_of_week,
    cs.start_time,
    cs.end_time,
    s.name AS subject,
    c.code AS class_code,
    d.name AS department
FROM ROOM r
LEFT JOIN BUILDING b ON r.building_id = b.id
LEFT JOIN CLASS_SCHEDULE cs ON r.id = cs.room_id
LEFT JOIN CLASS c ON cs.class_id = c.id
LEFT JOIN SUBJECT s ON c.subject_id = s.id
LEFT JOIN PROFESSOR_CLASS pc ON c.id = pc.class_id
LEFT JOIN PROFESSOR p ON pc.professor_id = p.id
LEFT JOIN DEPARTMENT d ON p.department_id = d.id
ORDER BY r.id, cs.day_of_week, cs.start_time;
