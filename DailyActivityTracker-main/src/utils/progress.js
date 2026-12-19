
// Get today's date in YYYY-MM-DD format
export const getTodayDate = () => {
  const today = new Date();

  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, '0');
  const day = String(today.getDate()).padStart(2, '0');

  return `${year}-${month}-${day}`;
};


// Convert stored date into local YYYY-MM-DD format
const formatStoredDate = (value) => {
  if (!value) return '';

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return '';

  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');

  return `${year}-${month}-${day}`;
};


// Check whether a Daily activity is active on a date
export const isActivityActive = (activity, date) => {
  if (activity.frequency !== 'Daily') {
    return false;
  }

  const startDate = formatStoredDate(activity.startDate);
  const endDate = formatStoredDate(activity.endDate);

  if (!startDate || !endDate) return false;

  return date >= startDate && date <= endDate;
};


// Create unique activity + date key
export const getCompletionKey = (activityId, date) => {
  return `${activityId}_${date}`;
};


// Calculate today's progress
export const calculateDailyProgress = (
  activities,
  completedActivities,
  date
) => {

  const todayActivities = activities.filter(activity =>
    isActivityActive(activity, date)
  );

  const completedCount = todayActivities.filter(activity =>
    completedActivities.includes(
      getCompletionKey(activity.id, date)
    )
  ).length;

  const totalCount = todayActivities.length;
  const pendingCount = totalCount - completedCount;

  const percentage = totalCount === 0
    ? 0
    : Math.round((completedCount / totalCount) * 100);

  return {
    todayActivities,
    completedCount,
    pendingCount,
    totalCount,
    percentage,
  };
};


// Calculate monthly progress
// month should be between 1 and 12
export const calculateMonthlyProgress = (
  activities,
  completedActivities,
  year,
  month
) => {

  // Get current date
  const today = new Date();

  const currentYear = today.getFullYear();
  const currentMonth = today.getMonth() + 1;
  const currentDay = today.getDate();

  // Total calendar days in selected month
  const calendarDays = new Date(year, month, 0).getDate();

  // Check if selected month is in future
  const isFutureMonth =
    year > currentYear ||
    (year === currentYear && month > currentMonth);

  // Count only elapsed days in current month
  const daysInMonth = isFutureMonth
    ? 0
    : year === currentYear && month === currentMonth
      ? currentDay
      : calendarDays;

  let completedCount = 0;
  let plannedCount = 0;

  const dailyData = [];

  // Calculate progress day by day
  for (let day = 1; day <= daysInMonth; day++) {

    const date =
      `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;

    // Get active activities for this date
    const activeActivities = activities.filter(activity =>
      isActivityActive(activity, date)
    );

    // Get completed activities for this date
    const completedToday = activeActivities.filter(activity =>
      completedActivities.includes(
        getCompletionKey(activity.id, date)
      )
    ).length;

    const pendingToday = activeActivities.length - completedToday;

    // Update monthly totals
    plannedCount += activeActivities.length;
    completedCount += completedToday;

    dailyData.push({
      day,
      completed: completedToday,
      pending: pendingToday,
      planned: activeActivities.length,
    });

  }

  const pendingCount = plannedCount - completedCount;

  const percentage = plannedCount === 0
    ? 0
    : Math.round((completedCount / plannedCount) * 100);

  return {
    completedCount,
    pendingCount,
    plannedCount,
    percentage,
    dailyData,
  };

};
