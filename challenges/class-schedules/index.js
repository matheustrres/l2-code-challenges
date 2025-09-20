const mysql = require('mysql2/promise');

class RoomScheduleManager {
  constructor(dbConfig) {
    this.dbConfig = dbConfig;
  }

  async connectDB() {
    return await mysql.createConnection(this.dbConfig);
  }

  async listRoomsWithSchedules() {
    const connection = await this.connectDB();

    try {
      const [rooms] = await connection.execute(`
                SELECT r.id, r.building_id, b.name as building_name
                FROM ROOM r
                JOIN BUILDING b ON r.building_id = b.id
                ORDER BY r.id
            `);
      const results = [];

      for (const room of rooms) {
        const schedules = await this.getRoomSchedules(connection, room.id);
        const freeSlots = this.calculateFreeSlots(schedules);

        results.push({
          roomId: room.id,
          building: room.building_name,
          occupiedSchedules: schedules,
          freeSlots: freeSlots
        });
      }

      return results;
    } finally {
      await connection.end();
    }
  }

  async getRoomSchedules(connection, roomId) {
    const [schedules] = await connection.execute(`
            SELECT
                cs.day_of_week,
                cs.start_time,
                cs.end_time,
                s.name as subject,
                c.code as class_code,
                d.name as department
            FROM CLASS_SCHEDULE cs
            LEFT JOIN CLASS c ON cs.class_id = c.id
            LEFT JOIN SUBJECT s ON c.subject_id = s.id
            LEFT JOIN PROFESSOR_CLASS pc ON c.id = pc.class_id
            LEFT JOIN PROFESSOR p ON pc.professor_id = p.id
            LEFT JOIN DEPARTMENT d ON p.department_id = d.id
            WHERE cs.room_id = ?
            ORDER BY cs.day_of_week, cs.start_time
        `, [roomId]);

    return schedules.map(s => ({
      dayOfWeek: this.getDayName(s.day_of_week),
      startTime: s.start_time,
      endTime: s.end_time,
      subject: s.subject,
      classCode: s.class_code,
      department: s.department
    }));
  }

  calculateFreeSlots(occupiedSchedules) {
    const workingHours = {
      start: '08:00:00',
      end: '17:00:00'
    };

    const freeSlots = [];

    for (let day = 1; day <= 5; day++) {
      const dayName = this.getDayName(day);
      const occupiedOnDay = occupiedSchedules.filter(s =>
        this.getDayNumber(s.dayOfWeek) === day
      ).sort((a, b) => a.startTime.localeCompare(b.startTime));

      const freeSlotsOnDay = this.findFreeSlotsOnDay(
        occupiedOnDay,
        workingHours.start,
        workingHours.end
      );

      freeSlots.push({
        day: dayName,
        freeSlots: freeSlotsOnDay
      });
    }

    return freeSlots;
  }

  findFreeSlotsOnDay(occupied, workStart, workEnd) {
    const free = [];
    let currentTime = workStart;

    for (const occupiedSlot of occupied) {
      const slotStart = occupiedSlot.startTime.toString();
      const slotEnd = occupiedSlot.endTime.toString();

      // Only add free slot if there's actually time between current and start
      if (currentTime < slotStart) {
        free.push({
          start: currentTime,
          end: slotStart
        });
      }
      // Update current time to the end of this occupied slot
      currentTime = slotEnd > currentTime ? slotEnd : currentTime;
    }

    // Add remaining time if current time is before work end
    if (currentTime < workEnd) {
      free.push({
        start: currentTime,
        end: workEnd
      });
    }

    // Filter out invalid slots where start equals end
    return free.filter(slot => slot.start !== slot.end);
  }

  getDayName(dayNumber) {
    const days = {
      1: 'Monday',
      2: 'Tuesday',
      3: 'Wednesday',
      4: 'Thursday',
      5: 'Friday',
      6: 'Saturday',
      7: 'Sunday'
    };
    return days[dayNumber] || 'Unknown';
  }

  getDayNumber(dayName) {
    const days = {
      'Monday': 1,
      'Tuesday': 2,
      'Wednesday': 3,
      'Thursday': 4,
      'Friday': 5,
      'Saturday': 6,
      'Sunday': 7
    };
    return days[dayName] || 0;
  }

  async getProfessorHours() {
    const connection = await this.connectDB();

    try {
      const [professors] = await connection.execute(`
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
        ORDER BY hours_committed DESC
      `);

      return professors;
    } finally {
      await connection.end();
    }
  }

  async generateReport() {
    console.log('=== PROFESSOR HOURS REPORT ===\n');

    const professorHours = await this.getProfessorHours();
    professorHours.forEach(prof => {
      console.log(`Professor ID: ${prof.professor_id} (${prof.department} - ${prof.title})`);
      console.log(`Total Classes: ${prof.total_classes}`);
      console.log(`Hours Committed: ${prof.hours_committed || 0} hours\n`);
    });

    console.log('='.repeat(60) + '\n');

    const roomSchedules = await this.listRoomsWithSchedules();

    console.log('=== ROOM SCHEDULES REPORT ===\n');

    for (const room of roomSchedules) {
      console.log(`Room: ${room.roomId} (${room.building})`);
      console.log('Occupied Schedules:');

      if (room.occupiedSchedules.length === 0) {
        console.log('  - No occupied schedules');
      } else {
        room.occupiedSchedules.forEach(s => {
          console.log(`  - ${s.dayOfWeek} ${s.startTime}-${s.endTime}: ${s.subject} (${s.classCode}) - ${s.department}`);
        });
      }

      console.log('\nFree Slots:');
      room.freeSlots.forEach(day => {
        if (day.freeSlots.length > 0) {
          console.log(`  ${day.day}:`);
          day.freeSlots.forEach(slot => {
            console.log(`    - ${slot.start} to ${slot.end}`);
          });
        } else {
          console.log(`  ${day.day}: No free slots`);
        }
      });

      console.log('\n' + '='.repeat(50) + '\n');
    }
  }
}

async function main() {
  const dbConfig = {
    host: 'localhost',
    user: 'school_user',
    password: 'school_pass',
    database: 'school'
  };

  const manager = new RoomScheduleManager(dbConfig);

  try {
    await manager.generateReport();
  } catch (error) {
    console.error('Error:', error.message);
  }
}

if (require.main === module) {
  main();
}

module.exports = RoomScheduleManager;