SELECT
    p.id AS professor_id,
    d.name AS department,
    t.name AS title,
    COUNT(cs.id) AS total_classes,
    SUM(
        EXTRACT(HOUR FROM (cs.end_time - cs.start_time)) +
        EXTRACT(MINUTE FROM (cs.end_time - cs.start_time)) / 60.0
    ) AS hours_committed
FROM PROFESSOR p
LEFT JOIN DEPARTMENT d ON p.department_id = d.id
LEFT JOIN TITLE t ON p.title_id = t.id
LEFT JOIN PROFESSOR_CLASS pc ON p.id = pc.professor_id
LEFT JOIN CLASS c ON pc.class_id = c.id
LEFT JOIN CLASS_SCHEDULE cs ON c.id = cs.class_id
GROUP BY p.id, d.name, t.name
ORDER BY hours_committed DESC;