export function getGreetingMessage(timestamp) {
    const date = new Date(timestamp);
  
    const hours = date.getHours();
    const minutes = date.getMinutes().toString().padStart(2, '0');
    const day = date.getDate().toString().padStart(2, '0');
    const month = (date.getMonth() + 1).toString().padStart(2, '0');
    const year = date.getFullYear();
  
    let greeting;
  
    if (hours < 12) {
      greeting = "Good morning";
    } else if (hours < 18) {
      greeting = "Good afternoon";
    } else {
      greeting = "Good evening";
    }
  
    const timeString = `${hours}:${minutes}`;
    const dateString = `${day}/${month}/${year}`;
  
    return `${greeting}. It's ${timeString} on ${dateString}.`;
  }
  

  