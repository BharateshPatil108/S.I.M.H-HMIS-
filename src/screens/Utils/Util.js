class Util {
    // Generate a captcha code
    static generateCaptcha() {
      const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
      let result = '';
      for (let i = 0; i < 4; i++) {
        result += characters.charAt(Math.floor(Math.random() * characters?.length));
      }
      return result;
    }
  
    // Refresh captcha
    static refreshCaptcha(setCaptcha, setCaptchaInput) {
      const newCaptcha = Util.generateCaptcha();
      setCaptcha(newCaptcha);
      setCaptchaInput('');
    }

    // Function to format date to DD/MM/YYYY, HH:MM AM/PM
    static formatDate = (date) => {
      const day = String(date.getDate()).padStart(2, '0'); // Ensure 2 digits for day
      const month = String(date.getMonth() + 1).padStart(2, '0'); // Ensure 2 digits for month
      const year = date.getFullYear();
      const hours = date.getHours() % 12 || 12; // Convert to 12-hour format
      const minutes = String(date.getMinutes()).padStart(2, '0');
      const ampm = date.getHours() >= 12 ? 'PM' : 'AM';

      return `${day}/${month}/${year}, ${hours}:${minutes} ${ampm}`;
    };


    // 2024-12-09T10:00:36  ==> 09-12-2024, 10:00:36 AM
  //   static formatDateTime(dateTimeStr) {
  //     const date = new Date(dateTimeStr);
      
  //     const day = String(date.getDate()).padStart(2, '0'); // Get day and pad with zero
  //     const month = String(date.getMonth() + 1).padStart(2, '0'); // Get month (0-indexed) and pad
  //     const year = date.getFullYear(); // Get full year
      
  //     // Get hours and convert to 12-hour format
  //     const hours24 = date.getHours();
  //     const hours = hours24 % 12 || 12; // Convert to 12-hour format
  //     const minutes = String(date.getMinutes()).padStart(2, '0'); // Get minutes and pad with zero
  //     const seconds = String(date.getSeconds()).padStart(2, '0'); // Get seconds and pad with zero
  //     const ampm = hours24 < 12 ? 'AM' : 'PM'; // Determine AM or PM
  
  //     return `${day}-${month}-${year}, ${hours}:${minutes}:${seconds} ${ampm}`;
  // }

  static formatDateTime(dateTimeStr) {
  const date = new Date(dateTimeStr);

  const day = String(date.getUTCDate()).padStart(2, '0');
  const month = String(date.getUTCMonth() + 1).padStart(2, '0');
  const year = date.getUTCFullYear();

  const hours24 = date.getUTCHours();
  const hours = hours24 % 12 || 12;
  const minutes = String(date.getUTCMinutes()).padStart(2, '0');
  const seconds = String(date.getUTCSeconds()).padStart(2, '0');
  const ampm = hours24 < 12 ? 'AM' : 'PM';

  return `${day}-${month}-${year}, ${hours}:${minutes}:${seconds} ${ampm}`;
};

  static formatDateOnly(dateTimeStr) {
    const date = new Date(dateTimeStr);
    
    const day = String(date.getDate()).padStart(2, '0'); // Get day and pad with zero
    const month = String(date.getMonth() + 1).padStart(2, '0'); // Get month (0-indexed) and pad
    const year = date.getFullYear(); // Get full year

    return `${day}-${month}-${year}`
  }

  // Format date DD/MM/YYYY or YYYY/MM/DD
  static formatDateForApi = (date, format = 'dd-mm-yyyy') => {
    if (!date) return '';
    
    const day = String(date.getDate()).padStart(2, '0'); // Get day and pad with zero
    const month = String(date.getMonth() + 1).padStart(2, '0'); // Get month (0-indexed) and pad
    const year = date.getFullYear(); // Get full year

    switch (format) {
      case 'yyyy-mm-dd':
          return `${year}-${month}-${day}`;
      case 'dd-mm-yyyy':
      default:
          return `${day}-${month}-${year}`;
  }
};

static formatDateForApiListHI = (dateString, format = 'dd-mm-yyyy') => {
  if (!dateString) return '';

  // Take only the date portion before 'T'
  const [datePart] = dateString.split('T');
  const [year, month, day] = datePart.split('-');

  switch (format) {
      case 'yyyy-mm-dd':
          return `${year}-${month}-${day}`;
      case 'dd-mm-yyyy':
      default:
          return `${day}-${month}-${year}`;
  }
};
  
  }
  
  export default Util;
  