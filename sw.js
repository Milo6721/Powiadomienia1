self.addEventListener("notificationclick", function(event) {

  event.notification.close();

  if(event.action === "tak"){
    event.waitUntil(
      self.registration.showNotification("Google Chrome", {
        body: "Dziękujemy za zgodę, pobranie dokumentu nastąpi za 3 minuty"
      })
    );
  }

  if(event.action === "nie"){
    event.waitUntil(
      self.registration.showNotification("Google Chrome", {
        body: "Dziękujemy za zgdodę, pobranie dokumentu nastąpi za 1 minutę"
      })
    );
  }

});
