export function formatDate(date){
    const dateParts = date.split("-"); // Divide el string en año, mes y día
    const correctDate = new Date(dateParts[0], dateParts[1] - 1, dateParts[2]); // Meses en JavaScript son base 0
    return correctDate.toLocaleDateString("es-ES");
  }