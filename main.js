
function fakeApiServer(message) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      
      if (message.length > 20) {
        reject(new Error("Сообщение слишком длинное"));
      } else {
        resolve({
          status: "ok",
          message,
        });
      }
    }, 1000);
  });
}


function sendNotification(message) {
  
  if (message === "") {
    throw new Error("Текст уведомления не может быть пустым");
  }

  
  return fakeApiServer(message);
}


function test(message) {
  Promise.resolve()
    .then(() => sendNotification(message))
    .then((response) => {
      console.log("Успешно отправлено!");
      console.log(response);
    })
    .catch((error) => {
      console.log(`Ошибка отправки: ${error.message}`);
    })
    .finally(() => {
      console.log("Очистка буфера отправки.");
    });
}


test("Привет!");
test("");
test("Приветик! Как твои дела? Что делаешь?");