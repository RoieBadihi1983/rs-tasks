// הגדרות האפליקציה – משימות ר.ש מהנדסים
// אחרי רישום האפליקציה ב-Azure (ראו "מדריך התקנה.md") מדביקים כאן את מזהה האפליקציה (clientId).
// כל עוד clientId ריק, האפליקציה רצה במצב הדגמה ושומרת נתונים רק בדפדפן.
window.APP_CONFIG = {
  // Application (client) ID מתוך Azure / Entra ID
  clientId: "",

  // הדומיין של החברה (Directory) – אפשר גם Tenant ID
  tenant: "rbsb.co.il",

  // מיקום קובץ הנתונים ב-OneDrive של רועי: פרויקטים / ניהול משימות / tasks.json
  driveId: "b!Jh7xXN0oG0asF7g7Fc9u_P9N_CvDgY1PgqzZAFowwvxDfR6taKAAQJaH0Zufn71z",
  fileId: "01GSBTH2RR7BVRW2BFXVHYWXNJI2PYMHHK",

  // כל כמה שניות לבדוק אם מישהו אחר עדכן משימות
  refreshSeconds: 30
};
