(() => {
  "use strict";

  const LANGS = ["ru", "uz"];
  const TEXT = {
    ru: {
      home:"Главная", services:"Услуги", doctors:"Врачи", about:"О клинике", contacts:"Контакты",
      book:"Записаться", account:"Личный кабинет", admin:"Для сотрудников", clinic:"Стоматологическая клиника",
      email:"Электронная почта", addDoctor:"Добавить врача", addService:"Добавить услугу",
      addEmployee:"Добавить сотрудника", editDoctor:"Редактировать врача", editPatient:"Редактировать пациента",
      heroImage:"Изображение главного баннера",
      favorite:"Добавить в избранное", favorited:"В избранном", unfavorite:"Убрать из избранного",
      register:"Зарегистрироваться", patientRegister:"Регистрация пациента", registrationSuccess:"Аккаунт создан.",
      phoneUsed:"Этот номер телефона уже привязан к другой записи.",
      editService:"Редактировать услугу", editEmployee:"Редактировать сотрудника",
      heroTag:"Здоровье начинается с улыбки", heroTitle:"Улыбка, которой вы гордитесь", heroText:"Современная стоматология с внимательными врачами, точной диагностикой и комфортом на каждом этапе лечения.",
      more:"Подробнее", popular:"Популярные услуги", allServices:"Все услуги", team:"Наши специалисты", allDoctors:"Все врачи",
      benefits:"Стоматология с заботой о вас", reviews:"Отзывы пациентов", gallery:"Наша клиника", visit:"Будем рады вас видеть",
      years:"лет опыта", patients:"довольных пациентов", address:"Адрес", hours:"Часы работы", weekdays:"Пн–Сб: 09:00–20:00",
      sunday:"Вс: выходной", call:"Телефон", request:"Записаться на приём", intro:"Выберите услугу, врача и удобное время.",
      service:"Услуга", doctor:"Врач", date:"Дата", time:"Время", name:"Имя", phone:"Телефон", email:"Электронная почта",
      comment:"Комментарий", send:"Подтвердить запись", close:"Закрыть", select:"Выберите", noSlots:"Свободного времени на эту дату нет.",
      duration:"Длительность", price:"Стоимость", experience:"Стаж", schedule:"График", search:"Поиск", filter:"Фильтр",
      adminTitle:"Вход для сотрудников", login:"Войти", password:"Пароль", showPassword:"Показать пароль",
      remember:"Запомнить меня", demoAccess:"Демо-доступ", backSite:"Вернуться на сайт", demoMode:"Демонстрационный режим",
      demoWarning:"Это демонстрационная система. Не вводите реальные персональные данные. Для рабочей версии нужна серверная авторизация и проверка прав.",
      invalidLogin:"Неверный логин или пароль.", dashboard:"Обзор", appointments:"Записи", patients:"Пациенты",
      scheduleNav:"Расписание", finance:"Финансы", reviewsNav:"Отзывы", website:"Контент сайта", employees:"Сотрудники",
      settings:"Настройки", logout:"Выйти", today:"Сегодня", confirmed:"Подтверждена", cancelled:"Отменена",
      completed:"Приём завершён", arrived:"Пациент пришёл", new:"Новая", totalPatients:"Пациенты",
      totalAppointments:"Всего записей", todayAppointments:"Записи сегодня", revenue:"Выручка",
      latest:"Последние записи", monthly:"Записи по месяцам", all:"Все", add:"Добавить", edit:"Изменить",
      delete:"Удалить", save:"Сохранить", cancel:"Отмена", confirm:"Подтвердить", reschedule:"Перенести",
      finish:"Завершить", markArrived:"Пациент пришёл", adminNote:"Комментарий администратора",
      specialty:"Специализация", bio:"Описание", available:"Доступен для записи", published:"Опубликована",
      hidden:"Скрыта", rating:"Оценка", dateOfBirth:"Дата рождения", history:"История записей", notes:"Заметки",
      nameColumn:"Имя", status:"Статус", actions:"Действия", appointmentDate:"Дата и время", patient:"Пациент",
      payment:"Оплата", paid:"Оплачено", unpaid:"Не оплачено", paymentMethod:"Способ оплаты",
      siteName:"Название клиники", heroTextLabel:"Текст главной страницы", logo:"URL логотипа",
      social:"Социальные сети", addressLabel:"Адрес клиники", workHours:"График работы",
      language:"Язык", theme:"Тема", light:"Светлая", dark:"Тёмная", export:"Экспорт данных",
      import:"Импорт данных", chooseFile:"Выберите файл", uploadImage:"Фотография (загрузить или URL)",
      employeesTitle:"Управление сотрудниками", role:"Роль", active:"Активен", inactive:"Неактивен",
      created:"Создан", username:"Логин или email", addPatient:"Добавить пациента",
      patientAppointments:"Мои записи", visitHistory:"История посещений", profile:"Профиль",
      favorites:"Избранные врачи", updateProfile:"Сохранить профиль", noAppointments:"Записей пока нет.",
      cancelAppointment:"Отменить запись", bookingSuccess:"Запись создана.", saved:"Изменения сохранены.",
      deleted:"Удалено.", confirmDelete:"Удалить эту запись?", invalidForm:"Проверьте заполнение обязательных полей.",
      noData:"Данных пока нет.", open:"Открыть", reports:"Отчёты", todayRevenue:"Доход за день",
      monthlyRevenue:"Доход за месяц", allRevenue:"Общая выручка", paymentHistory:"История платежей",
      mySchedule:"Моё расписание", myPatients:"Мои пациенты", upcoming:"Предстоящие приёмы",
      roleSuper:"Главный администратор", roleAdmin:"Администратор", roleRegistrar:"Регистратор",
      roleDoctor:"Врач", roleAccountant:"Бухгалтер", rolePatient:"Пациент",
      demoNotice:"Нажмите на роль, чтобы заполнить данные для входа.", reviewsPublished:"Опубликовано",
      publish:"Опубликовать", hide:"Скрыть", addReview:"Добавить отзыв", galleryLabel:"Фотографии галереи (URL через запятую)",
      siteSaved:"Настройки сайта сохранены.", themeSaved:"Тема сохранена.", noAccess:"У этой роли нет доступа к разделу.",
      appointmentCreated:"Запись успешно добавлена.", patientAdded:"Пациент сохранён.", update:"Обновить",
      free:"Свободно", busy:"Занято", workdays:"Рабочие дни", system:"Система", demoAccount:"Демо-аккаунт",
      doctorNote:"Заметка о приёме", addNote:"Добавить заметку", noReviews:"Опубликованных отзывов пока нет.",
      experienceYears:"лет", category:"Категория", durationMin:"мин.", clinicDescription:"Ваша улыбка в надёжных руках",
      trusted:"Доверие и точность", comfort:"Комфортное лечение", equipment:"Современное оборудование", care:"Забота о каждом",
      quality:"План лечения понятен на каждом этапе.", family:"Принимаем взрослых и детей.",
      searchPatients:"Поиск по имени, телефону или email", searchRecords:"Поиск по пациенту, врачу или услуге",
      filterDate:"Дата", allDoctorsFilter:"Все врачи", allServicesFilter:"Все услуги", allStatuses:"Все статусы",
      allRoles:"Все роли", noReviewsYet:"Пока нет отзывов.", accessDenied:"Доступ запрещён.",
      appointmentStatus:"Статус записи", chartHint:"Демонстрационная статистика по месяцам", exportCsv:"Экспорт CSV",
      sendReview:"Отправить отзыв", writeReview:"Поделитесь впечатлением", ratingSelect:"Ваша оценка",
      thanksReview:"Спасибо за отзыв!", allRights:"Все права защищены.", loading:"Загрузка…",
      administrator:"Администратор", registrar:"Регистратор", doctorRole:"Врач", accountant:"Бухгалтер",
      superadmin:"Super Admin", patientRole:"Пациент", adminNotes:"Администраторские заметки",
      paidLabel:"Оплачен", unpaidLabel:"Не оплачен", noPhoto:"Фото не задано", removePhoto:"Очистить фотографию",
      canBook:"Приём открыт", cannotBook:"Приём закрыт", employeeAccount:"Учётная запись",
      selectedDoctor:"Выбранный врач", registerPatient:"Добавить пациента", dataSaved:"Данные сохранены",
      publicReviews:"Отзывы на сайте", serviceCatalog:"Каталог услуг", noResults:"Ничего не найдено.",
      startTime:"Начало", endTime:"Окончание", closedDates:"Выходные даты", dateFormat:"Формат даты: ГГГГ-ММ-ДД",
      imageUploadHint:"Загрузите фотографию или укажите ссылку на изображение.", cash:"Наличные", card:"Карта",
      expense:"Расходы", addExpense:"Добавить расход", expenseCategory:"Категория расхода",
      expenseHistory:"История расходов", description:"Описание", netRevenue:"Чистый доход",
      supplies:"Материалы", rent:"Аренда", maintenance:"Обслуживание", utilities:"Коммунальные услуги",
      storageFull:"Хранилище браузера заполнено. Экспортируйте данные или удалите крупные фотографии.",
      invalidImage:"Выберите файл изображения.", imageProcessError:"Не удалось обработать фотографию.",
      imageSaveError:"Не удалось сохранить фотографию.", imageReadError:"Не удалось прочитать выбранное изображение.",
      importError:"Не удалось импортировать файл: неверный формат.", fileReadError:"Не удалось прочитать выбранный файл."
    },
    en: {
      home:"Home", services:"Services", doctors:"Doctors", about:"About", contacts:"Contacts", book:"Book an appointment",
      account:"Patient portal", admin:"Staff login", clinic:"Dental Clinic", heroTag:"Healthy smiles start here",
      heroTitle:"A smile you can feel proud of", heroText:"Modern dentistry with attentive doctors, precise diagnostics and comfort at every step.",
      more:"Learn more", popular:"Popular services", allServices:"All services", team:"Meet our specialists",
      allDoctors:"All doctors", benefits:"Dentistry that cares", reviews:"Patient reviews", gallery:"Our clinic",
      visit:"We would love to see you", years:"years of experience", patients:"happy patients", address:"Address",
      hours:"Opening hours", weekdays:"Mon–Sat: 09:00–20:00", sunday:"Sun: closed", call:"Phone",
      request:"Book an appointment", intro:"Choose a service, doctor and convenient time.", service:"Service",
      doctor:"Doctor", date:"Date", time:"Time", name:"Name", phone:"Phone", email:"Email", comment:"Comment",
      send:"Confirm booking", close:"Close", select:"Select", noSlots:"No available times for this date.",
      duration:"Duration", price:"Price", experience:"Experience", schedule:"Schedule", search:"Search", filter:"Filter",
      adminTitle:"Staff sign in", login:"Sign in", password:"Password", showPassword:"Show password",
      remember:"Remember me", demoAccess:"Demo access", backSite:"Back to website", demoMode:"Demo mode",
      demoWarning:"This is a frontend demo. Do not enter real personal data. Production requires server-side authentication and access checks.",
      invalidLogin:"Incorrect username or password.", dashboard:"Dashboard", appointments:"Appointments", patients:"Patients",
      scheduleNav:"Schedule", finance:"Finance", reviewsNav:"Reviews", website:"Website content", employees:"Employees",
      settings:"Settings", logout:"Sign out", today:"Today", confirmed:"Confirmed", cancelled:"Cancelled",
      completed:"Completed", arrived:"Patient arrived", new:"New", totalPatients:"Patients",
      totalAppointments:"Appointments", todayAppointments:"Today's appointments", revenue:"Revenue",
      latest:"Recent appointments", monthly:"Monthly appointments", all:"All", add:"Add", edit:"Edit",
      delete:"Delete", save:"Save", cancel:"Cancel", confirm:"Confirm", reschedule:"Reschedule",
      finish:"Complete visit", markArrived:"Mark arrived", adminNote:"Admin comment", specialty:"Specialty",
      bio:"Description", available:"Available for booking", published:"Published", hidden:"Hidden", rating:"Rating",
      dateOfBirth:"Date of birth", history:"Appointment history", notes:"Notes", nameColumn:"Name", status:"Status",
      actions:"Actions", appointmentDate:"Date & time", patient:"Patient", payment:"Payment", paid:"Paid",
      unpaid:"Unpaid", paymentMethod:"Payment method", siteName:"Clinic name", heroTextLabel:"Homepage text",
      logo:"Logo URL", social:"Social links", addressLabel:"Clinic address", workHours:"Opening hours",
      language:"Language", theme:"Theme", light:"Light", dark:"Dark", export:"Export data", import:"Import data",
      chooseFile:"Choose file", uploadImage:"Photo (upload or URL)", employeesTitle:"Employee management",
      role:"Role", active:"Active", inactive:"Inactive", created:"Created", username:"Email or username",
      addPatient:"Add patient", patientAppointments:"My appointments", visitHistory:"Visit history", profile:"Profile",
      favorites:"Favorite doctors", updateProfile:"Save profile", noAppointments:"No appointments yet.",
      cancelAppointment:"Cancel appointment", bookingSuccess:"Appointment created.", saved:"Changes saved.",
      deleted:"Deleted.", confirmDelete:"Delete this record?", invalidForm:"Please complete all required fields.",
      noData:"No data yet.", open:"Open", reports:"Reports", todayRevenue:"Today's revenue",
      monthlyRevenue:"Monthly revenue", allRevenue:"Total revenue", paymentHistory:"Payment history",
      mySchedule:"My schedule", myPatients:"My patients", upcoming:"Upcoming visits", roleSuper:"Super Admin",
      roleAdmin:"Administrator", roleRegistrar:"Registrar", roleDoctor:"Doctor", roleAccountant:"Accountant",
      rolePatient:"Patient", demoNotice:"Select a role to fill in demo credentials.", reviewsPublished:"Published",
      publish:"Publish", hide:"Hide", addReview:"Add review", galleryLabel:"Gallery image URLs (comma separated)",
      siteSaved:"Website settings saved.", themeSaved:"Theme saved.", noAccess:"This role cannot access this section.",
      appointmentCreated:"Appointment added.", patientAdded:"Patient saved.", update:"Update", free:"Available",
      busy:"Busy", workdays:"Working days", system:"System", demoAccount:"Demo account", doctorNote:"Visit note",
      addNote:"Add note", noReviews:"There are no published reviews yet.", experienceYears:"years",
      category:"Category", durationMin:"min.", clinicDescription:"Your smile is in good hands", trusted:"Trust and precision",
      comfort:"Comfortable care", equipment:"Modern equipment", care:"Care for everyone",
      quality:"A clear treatment plan at every step.", family:"Care for adults and children.",
      searchPatients:"Search name, phone or email", searchRecords:"Search patient, doctor or service",
      filterDate:"Date", allDoctorsFilter:"All doctors", allServicesFilter:"All services", allStatuses:"All statuses",
      allRoles:"All roles", noReviewsYet:"No reviews yet.", accessDenied:"Access denied.",
      appointmentStatus:"Appointment status", chartHint:"Demo monthly statistics", exportCsv:"Export CSV",
      sendReview:"Submit review", writeReview:"Share your experience", ratingSelect:"Your rating", thanksReview:"Thanks for your review!",
      allRights:"All rights reserved.", administrator:"Administrator", registrar:"Registrar", doctorRole:"Doctor",
      accountant:"Accountant", superadmin:"Super Admin", patientRole:"Patient", adminNotes:"Admin notes",
      paidLabel:"Paid", unpaidLabel:"Unpaid", noPhoto:"No photo set", removePhoto:"Clear photo",
      canBook:"Booking open", cannotBook:"Booking closed", employeeAccount:"Account", selectedDoctor:"Selected doctor",
      registerPatient:"Add patient", dataSaved:"Data saved", publicReviews:"Website reviews", serviceCatalog:"Service catalog",
      noResults:"Nothing found."
    },
    uz: {
      home:"Bosh sahifa", services:"Xizmatlar", doctors:"Shifokorlar", about:"Klinika haqida", contacts:"Aloqa",
      book:"Qabulga yozilish", account:"Bemor kabineti", admin:"Xodimlar uchun", clinic:"Stomatologiya klinikasi",
      email:"Elektron pochta", addDoctor:"Shifokor qo‘shish", addService:"Xizmat qo‘shish",
      addEmployee:"Xodim qo‘shish", editDoctor:"Shifokorni tahrirlash", editPatient:"Bemorni tahrirlash",
      heroImage:"Asosiy banner rasmi",
      favorite:"Sevimlilarga qo‘shish", favorited:"Sevimlilarda", unfavorite:"Sevimlilardan olib tashlash",
      register:"Ro‘yxatdan o‘tish", patientRegister:"Bemor sifatida ro‘yxatdan o‘tish",
      registrationSuccess:"Hisob yaratildi.", phoneUsed:"Bu telefon raqami boshqa bemorga tegishli.",
      editService:"Xizmatni tahrirlash", editEmployee:"Xodimni tahrirlash",
      heroTag:"Sog'lom tabassum shu yerdan boshlanadi", heroTitle:"Faxrlanadigan tabassumingiz",
      heroText:"E'tiborli shifokorlar, aniq tashxis va qulay davolash bilan zamonaviy stomatologiya.",
      more:"Batafsil", popular:"Ommabop xizmatlar", allServices:"Barcha xizmatlar", team:"Mutaxassislarimiz",
      allDoctors:"Barcha shifokorlar", benefits:"Sizga g'amxo'rlik qiladigan klinika", reviews:"Bemorlar fikri",
      gallery:"Klinikamiz", visit:"Sizni kutamiz", years:"yillik tajriba", patients:"mamnun bemorlar",
      address:"Manzil", hours:"Ish vaqti", weekdays:"Du–Sh: 09:00–20:00", sunday:"Yak: dam olish kuni",
      call:"Telefon", request:"Qabulga yozilish", intro:"Xizmat, shifokor va qulay vaqtni tanlang.",
      service:"Xizmat",       doctor:"Shifokor", date:"Sana", time:"Vaqt", name:"Ism", phone:"Telefon",
      email:"Elektron pochta", comment:"Izoh", send:"Yozilishni tasdiqlash", close:"Yopish", select:"Tanlang",
      noSlots:"Bu sana uchun bo'sh vaqt yo'q.", duration:"Davomiyligi", price:"Narxi", experience:"Tajriba",
      schedule:"Jadval", search:"Qidirish", filter:"Filtr", adminTitle:"Xodimlar tizimga kirishi",
      login:"Kirish", password:"Parol", showPassword:"Parolni ko'rsatish", remember:"Eslab qolish",
      demoAccess:"Demo kirish", backSite:"Saytga qaytish", demoMode:"Demo rejim",
      demoWarning:"Bu frontend demo. Haqiqiy shaxsiy ma'lumotlarni kiritmang. Ishlab chiqarish muhiti server autentifikatsiyasi va ruxsat tekshiruvini talab qiladi.",
      invalidLogin:"Login yoki parol noto'g'ri.", dashboard:"Boshqaruv", appointments:"Qabullar",
      patients:"Bemorlar", scheduleNav:"Jadval", finance:"Moliya", reviewsNav:"Sharhlar",
      website:"Sayt mazmuni", employees:"Xodimlar", settings:"Sozlamalar", logout:"Chiqish",
      today:"Bugun", confirmed:"Tasdiqlangan", cancelled:"Bekor qilingan", completed:"Qabul yakunlandi",
      arrived:"Bemor keldi", new:"Yangi", totalPatients:"Bemorlar", totalAppointments:"Qabullar",
      todayAppointments:"Bugungi qabullar", revenue:"Daromad", latest:"So'nggi qabullar",
      monthly:"Oylar bo'yicha qabullar", all:"Barchasi", add:"Qo'shish", edit:"Tahrirlash",
      delete:"O'chirish", save:"Saqlash", cancel:"Bekor qilish", confirm:"Tasdiqlash", reschedule:"Ko'chirish",
      finish:"Yakunlash", markArrived:"Bemor keldi", adminNote:"Administrator izohi", specialty:"Mutaxassislik",
      bio:"Tavsif", available:"Qabulga ochiq", published:"Chop etilgan", hidden:"Yashirilgan",
      rating:"Baho", dateOfBirth:"Tug'ilgan sana", history:"Qabullar tarixi", notes:"Izohlar",
      nameColumn:"Ism", status:"Holati", actions:"Amallar", appointmentDate:"Sana va vaqt", patient:"Bemor",
      payment:"To'lov", paid:"To'langan", unpaid:"To'lanmagan", paymentMethod:"To'lov usuli",
      siteName:"Klinika nomi", heroTextLabel:"Bosh sahifa matni", logo:"Logo URL", social:"Ijtimoiy tarmoqlar",
      addressLabel:"Klinika manzili", workHours:"Ish vaqti", language:"Til", theme:"Mavzu",
      light:"Yorug'", dark:"Qorong'i", export:"Ma'lumotni eksport qilish", import:"Ma'lumotni import qilish",
      chooseFile:"Fayl tanlang", uploadImage:"Rasm (yuklash yoki URL)", employeesTitle:"Xodimlarni boshqarish",
      role:"Rol", active:"Faol", inactive:"Faol emas", created:"Yaratilgan", username:"Email yoki login",
      addPatient:"Bemor qo'shish", patientAppointments:"Qabullarim", visitHistory:"Tashriflar tarixi",
      profile:"Profil", favorites:"Sevimli shifokorlar", updateProfile:"Profilni saqlash", noAppointments:"Hozircha qabullar yo'q.",
      cancelAppointment:"Qabulni bekor qilish", bookingSuccess:"Qabul yaratildi.", saved:"O'zgarishlar saqlandi.",
      deleted:"O'chirildi.", confirmDelete:"Bu yozuv o'chirilsinmi?", invalidForm:"Majburiy maydonlarni to'ldiring.",
      noData:"Hozircha ma'lumot yo'q.", open:"Ochish", reports:"Hisobotlar", todayRevenue:"Bugungi daromad",
      monthlyRevenue:"Oylik daromad", allRevenue:"Jami daromad", paymentHistory:"To'lovlar tarixi",
      mySchedule:"Jadvalim", myPatients:"Bemorlarim", upcoming:"Kelgusi qabullar", roleSuper:"Bosh administrator",
      roleAdmin:"Administrator", roleRegistrar:"Ro'yxatga oluvchi", roleDoctor:"Shifokor",
      roleAccountant:"Hisobchi", rolePatient:"Bemor", demoNotice:"Demo kirish ma'lumotlarini to'ldirish uchun rolni tanlang.",
      reviewsPublished:"Chop etilgan", publish:"Chop etish", hide:"Yashirish", addReview:"Sharh qo'shish",
      galleryLabel:"Galereya rasmlari URL (vergul bilan)", siteSaved:"Sayt sozlamalari saqlandi.",
      themeSaved:"Mavzu saqlandi.", noAccess:"Bu rol ushbu bo'limga kira olmaydi.",
      appointmentCreated:"Qabul qo'shildi.", patientAdded:"Bemor saqlandi.", update:"Yangilash",
      free:"Bo'sh", busy:"Band", workdays:"Ish kunlari", system:"Tizim", demoAccount:"Demo hisob",
      doctorNote:"Qabul qaydi", addNote:"Qayd qo'shish", noReviews:"Hozircha chop etilgan sharhlar yo'q.",
      experienceYears:"yil", category:"Toifa", durationMin:"daq.", clinicDescription:"Tabassumingiz ishonchli qo'llarda",
      trusted:"Ishonch va aniqlik", comfort:"Qulay davolash", equipment:"Zamonaviy jihozlar",
      care:"Har bir bemorga g'amxo'rlik", quality:"Davolash rejasi har bosqichda tushunarli.",
      family:"Kattalar va bolalarni qabul qilamiz.", searchPatients:"Ism, telefon yoki email bo'yicha qidirish",
      searchRecords:"Bemor, shifokor yoki xizmat bo'yicha qidirish", filterDate:"Sana",
      allDoctorsFilter:"Barcha shifokorlar", allServicesFilter:"Barcha xizmatlar",
      allStatuses:"Barcha holatlar", allRoles:"Barcha rollar", noReviewsYet:"Hozircha sharhlar yo'q.",
      accessDenied:"Kirish taqiqlangan.", appointmentStatus:"Qabul holati",
      chartHint:"Oylik demo statistikasi", exportCsv:"CSV eksport", sendReview:"Sharh yuborish",
      writeReview:"Fikringizni ulashing", ratingSelect:"Bahoingiz", thanksReview:"Sharhingiz uchun rahmat!",
      allRights:"Barcha huquqlar himoyalangan.", administrator:"Administrator", registrar:"Ro'yxatga oluvchi",
      doctorRole:"Shifokor", accountant:"Hisobchi", superadmin:"Bosh administrator", patientRole:"Bemor",
      adminNotes:"Administrator izohlari", paidLabel:"To'langan", unpaidLabel:"To'lanmagan",
      noPhoto:"Rasm yo'q", removePhoto:"Rasmni tozalash", canBook:"Qabul ochiq", cannotBook:"Qabul yopiq",
      employeeAccount:"Hisob", selectedDoctor:"Tanlangan shifokor", registerPatient:"Bemor qo'shish",
      dataSaved:"Ma'lumot saqlandi", publicReviews:"Saytdagi sharhlar", serviceCatalog:"Xizmatlar katalogi",
      noResults:"Hech narsa topilmadi.", noPhoto:"Rasm yuklanmagan", startTime:"Boshlanish vaqti",
      endTime:"Tugash vaqti", closedDates:"Dam olish sanalari", dateFormat:"Sana formati: YYYY-MM-DD",
      imageUploadHint:"Rasm yuklang yoki rasm havolasini kiriting.", cash:"Naqd pul", card:"Karta",
      expense:"Xarajatlar", addExpense:"Xarajat qo‘shish", expenseCategory:"Xarajat turi",
      expenseHistory:"Xarajatlar tarixi", description:"Tavsif", netRevenue:"Sof daromad",
      supplies:"Materiallar", rent:"Ijara", maintenance:"Texnik xizmat", utilities:"Kommunal xizmatlar",
      storageFull:"Brauzer xotirasi to‘ldi. Ma’lumotlarni eksport qiling yoki katta rasmlarni o‘chiring.",
      invalidImage:"Rasm faylini tanlang.", imageProcessError:"Rasmni qayta ishlab bo‘lmadi.",
      imageSaveError:"Rasmni saqlab bo‘lmadi.", imageReadError:"Tanlangan rasmni o‘qib bo‘lmadi.",
      importError:"Faylni import qilib bo‘lmadi: formati noto‘g‘ri.", fileReadError:"Tanlangan faylni o‘qib bo‘lmadi."
    },
    uzc: {}
  };
  const patientFavorites = () => {
    const patientId=state.session?.patientId;
    return patientId ? state.favoritesByPatient?.[patientId] || (patientId==="p1"?state.favorites||[]:[]) : [];
  };
  TEXT.uzc = {
    ...TEXT.uz,
    home:"Бош саҳифа", services:"Хизматлар", doctors:"Шифокорлар", about:"Клиника ҳақида", contacts:"Алоқа",
    book:"Қабулга ёзилиш", account:"Бемор кабинети", admin:"Ходимлар учун", clinic:"Dental Clinic",
    heroTag:"Соғлом табассум шу ердан бошланади", heroTitle:"Фахрланадиган табассумингиз",
    heroText:"Эътиборли шифокорлар, аниқ ташхис ва қулай даволаш билан замонавий стоматология.",
    more:"Батафсил", popular:"Оммабоп хизматлар", allServices:"Барча хизматлар", team:"Мутахассисларимиз",
    allDoctors:"Барча шифокорлар", benefits:"Сизга ғамхўрлик қиладиган клиника", reviews:"Беморлар фикри",
    gallery:"Клиникамиз", visit:"Сизни кутамиз", years:"йиллик тажриба", patients:"мамнун беморлар",
    address:"Манзил", hours:"Иш вақти", weekdays:"Ду–Ш: 09:00–20:00", sunday:"Як: дам олиш куни",
    call:"Телефон", request:"Қабулга ёзилиш", intro:"Хизмат, шифокор ва қулай вақтни танланг.",
    service:"Хизмат", doctor:"Шифокор", date:"Сана", time:"Вақт", name:"Исм", phone:"Телефон",
    comment:"Изоҳ", send:"Ёзилишни тасдиқлаш", close:"Ёпиш", select:"Танланг",
    noSlots:"Бу сана учун бўш вақт йўқ.", duration:"Давомийлиги", price:"Нархи", experience:"Тажриба",
    schedule:"Жадвал", search:"Қидириш", filter:"Филтр", adminTitle:"Ходимлар тизимга кириши",
    login:"Кириш", password:"Парол", showPassword:"Паролни кўрсатиш", remember:"Эслаб қолиш",
    demoAccess:"Демо кириш", backSite:"Сайтга қайтиш", demoMode:"Демо режим",
    invalidLogin:"Логин ёки парол нотўғри.", dashboard:"Бошқарув", appointments:"Қабуллар",
    patients:"Беморлар", scheduleNav:"Жадвал", finance:"Молия", reviewsNav:"Шарҳлар",
    website:"Сайт мазмуни", employees:"Ходимлар", settings:"Созламалар", logout:"Чиқиш",
    today:"Бугун", confirmed:"Тасдиқланган", cancelled:"Бекор қилинган", completed:"Қабул якунланди",
    arrived:"Бемор келди", new:"Янги", totalPatients:"Беморлар", totalAppointments:"Қабуллар",
    todayAppointments:"Бугунги қабуллар", revenue:"Даромад", latest:"Сўнгги қабуллар",
    monthly:"Ойлар бўйича қабуллар", all:"Барчаси", add:"Қўшиш", edit:"Таҳрирлаш",
    delete:"Ўчириш", save:"Сақлаш", cancel:"Бекор қилиш", confirm:"Тасдиқлаш", reschedule:"Кўчириш",
    finish:"Якунлаш", markArrived:"Бемор келди", adminNote:"Администратор изоҳи", specialty:"Мутахассислик",
    bio:"Тавсиф", available:"Қабулга очиқ", published:"Чоп этилган", hidden:"Яширилган",
    rating:"Баҳo", dateOfBirth:"Туғилган сана", history:"Қабуллар тарихи", notes:"Изоҳлар",
    nameColumn:"Исм", status:"Ҳолати", actions:"Амаллар", appointmentDate:"Сана ва вақт", patient:"Бемор",
    payment:"Тўлов", paid:"Тўланган", unpaid:"Тўланмаган", paymentMethod:"Тўлов усули",
    siteName:"Клиника номи", heroTextLabel:"Бош саҳифа матни", logo:"Лого URL", social:"Ижтимоий тармоқлар",
    addressLabel:"Клиника манзили", workHours:"Иш вақти", language:"Тил", theme:"Мавзу",
    light:"Ёруғ", dark:"Қоронғи", export:"Маълумотни экспорт қилиш", import:"Маълумотни импорт қилиш",
    chooseFile:"Файл танланг", uploadImage:"Расм (юклаш ёки URL)", employeesTitle:"Ходимларни бошқариш",
    role:"Рол", active:"Фаол", inactive:"Фаол эмас", created:"Яратилган", username:"Email ёки логин",
    addPatient:"Бемор қўшиш", patientAppointments:"Қабулларим", visitHistory:"Ташрифлар тарихи",
    profile:"Профил", favorites:"Севимли шифокорлар", updateProfile:"Профилни сақлаш",
    noAppointments:"Ҳозирча қабуллар йўқ.", cancelAppointment:"Қабулни бекор қилиш",
    bookingSuccess:"Қабул яратилди.", saved:"Ўзгаришлар сақланди.", deleted:"Ўчирилди.",
    confirmDelete:"Бу ёзув ўчирилсинми?", invalidForm:"Мажбурий майдонларни тўлдиринг.",
    noData:"Ҳозирча маълумот йўқ.", open:"Очиш", reports:"Ҳисоботлар", todayRevenue:"Бугунги даромад",
    monthlyRevenue:"Ойлик даромад", allRevenue:"Жами даромад", paymentHistory:"Тўловлар тарихи",
    mySchedule:"Жадвалим", myPatients:"Беморларим", upcoming:"Келгуси қабуллар",
    roleSuper:"Бош администратор", roleAdmin:"Администратор", roleRegistrar:"Рўйхатга олувчи",
    roleDoctor:"Шифокор", roleAccountant:"Ҳисобчи", rolePatient:"Бемор",
    demoNotice:"Демо кириш маълумотларини тўлдириш учун ролни танланг.",
    reviewsPublished:"Чоп этилган", publish:"Чоп этиш", hide:"Яшириш", addReview:"Шарҳ қўшиш",
    galleryLabel:"Галерея расмлари URL (вергул билан)", siteSaved:"Сайт созламалари сақланди.",
    themeSaved:"Мавзу сақланди.", noAccess:"Бу рол ушбу бўлимга кира олмайди.",
    appointmentCreated:"Қабул қўшилди.", patientAdded:"Бемор сақланди.", update:"Янгилаш",
    free:"Бўш", busy:"Банд", workdays:"Иш кунлари", system:"Тизим", demoAccount:"Демо ҳисоб",
    doctorNote:"Қабул қайди", addNote:"Қайд қўшиш", noReviews:"Ҳозирча чоп этилган шарҳлар йўқ.",
    experienceYears:"йил", category:"Тоифа", durationMin:"дақ.", clinicDescription:"Табассумингиз ишончли қўлларда",
    trusted:"Ишонч ва аниқлик", comfort:"Қулай даволаш", equipment:"Замонавий жиҳозлар",
    care:"Ҳар бир беморга ғамхўрлик", quality:"Даволаш режаси ҳар босқичда тушунарли.",
    family:"Катталар ва болаларни қабул қиламиз.", searchPatients:"Исм, телефон ёки email бўйича қидириш",
    searchRecords:"Бемор, шифокор ёки хизмат бўйича қидириш", filterDate:"Сана",
    allDoctorsFilter:"Барча шифокорлар", allServicesFilter:"Барча хизматлар",
    allStatuses:"Барча ҳолатлар", allRoles:"Барча роллар", noReviewsYet:"Ҳозирча шарҳлар йўқ.",
    accessDenied:"Кириш тақиқланган.", appointmentStatus:"Қабул ҳолати",
    chartHint:"Ойлик демо статистикаси", exportCsv:"CSV экспорт", sendReview:"Шарҳ юбориш",
    writeReview:"Фикрингизни улашинг", ratingSelect:"Баҳонгиз", thanksReview:"Шарҳингиз учун раҳмат!",
    allRights:"Барча ҳуқуқлар ҳимояланган.", administrator:"Администратор",
    registrar:"Рўйхатга олувчи", doctorRole:"Шифокор", accountant:"Ҳисобчи",
    superadmin:"Бош администратор", patientRole:"Бемор", adminNotes:"Администратор изоҳлари",
    paidLabel:"Тўланган", unpaidLabel:"Тўланмаган", noPhoto:"Расм йўқ", removePhoto:"Расмни тозалаш",
    canBook:"Қабул очиқ", cannotBook:"Қабул ёпиқ", employeeAccount:"Ҳисоб",
    selectedDoctor:"Танланган шифокор", registerPatient:"Бемор қўшиш", dataSaved:"Маълумот сақланди",
    publicReviews:"Сайтдаги шарҳлар", serviceCatalog:"Хизматлар каталоги", noResults:"Ҳеч нарса топилмади."
  };

  const DEMO_USERS = [
    { email:"superadmin@dental.uz", password:"Super123", role:"superadmin", name:"Dilshod Karimov" },
    { email:"admin@dental.uz", password:"Admin123", role:"admin", name:"Madina Usmanova" },
    { email:"registrar@dental.uz", password:"Reg123", role:"registrar", name:"Malika Rakhimova" },
    { email:"doctor@dental.uz", password:"Doc123", role:"doctor", name:"Dr. Akmal Saidov", doctorId:"d1" },
    { email:"accountant@dental.uz", password:"Acc123", role:"accountant", name:"Nodira Ismailova" },
    { email:"patient@dental.uz", password:"Pat123", role:"patient", name:"Aziza Rahmonova", patientId:"p1" }
  ];
  const ROLE_KEY = { superadmin:"roleSuper", admin:"roleAdmin", registrar:"roleRegistrar", doctor:"roleDoctor", accountant:"roleAccountant", patient:"rolePatient" };
  const ROLE_NAMES = { superadmin:"Super Admin", admin:"Administrator", registrar:"Registrar", doctor:"Doctor", accountant:"Accountant", patient:"Patient" };
  const ROUTE_ACCESS = {
    dashboard:["superadmin","admin","registrar","doctor","accountant"],
    appointments:["superadmin","admin","registrar","doctor"],
    patients:["superadmin","admin","registrar","doctor"],
    doctors:["superadmin","admin"],
    services:["superadmin","admin"],
    schedule:["superadmin","admin","registrar","doctor"],
    finance:["superadmin","accountant"],
    reviews:["superadmin","admin"],
    website:["superadmin"],
    employees:["superadmin"],
    settings:["superadmin"]
  };
  const STATUS = { new:"new", confirmed:"confirmed", arrived:"arrived", completed:"completed", cancelled:"cancelled" };
  const IMG = {
    hero:"https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&w=1200&q=85",
    service:"https://images.unsplash.com/photo-1609840114035-3c981b782dfe?auto=format&fit=crop&w=700&q=80",
    doctor:"https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=700&q=80",
    office:"https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=700&q=80"
  };
  const serviceLabels = [
    ["Лечение зубов","Dental treatment","Tishlarni davolash","Тишларни даволаш"],
    ["Профессиональная чистка","Professional cleaning","Professional tozalash","Профессионал тозалаш"],
    ["Отбеливание","Teeth whitening","Tishlarni oqartirish","Тишларни оқартириш"],
    ["Имплантация","Dental implants","Implantatsiya","Имплантация"],
    ["Ортодонтия","Orthodontics","Ortodontiya","Ортодонтия"],
    ["Брекеты","Braces","Breketlar","Брекетлар"],
    ["Установка виниров","Veneers","Vinirlar","Винирлар"],
    ["Протезирование","Dental prosthetics","Protezlash","Протезлаш"],
    ["Детская стоматология","Pediatric dentistry","Bolalar stomatologiyasi","Болалар стоматологияси"],
    ["Удаление зубов","Tooth extraction","Tish olish","Тиш олиш"],
    ["Лечение дёсен","Gum treatment","Milklarni davolash","Милкларни даволаш"],
    ["Диагностика","Diagnostics","Diagnostika","Диагностика"],
    ["Лечение каналов","Root canal treatment","Kanal davolash","Канал даволаш"],
    ["Коронки","Dental crowns","Tish qoplamalari","Тиш қопламалари"],
    ["Консультация стоматолога","Dental consultation","Stomatolog maslahati","Стоматолог маслаҳати"]
  ];
  const descriptions = [
    ["Бережное лечение кариеса и восстановление зубов с использованием современных материалов.","Gentle caries treatment and tooth restoration using modern materials.","Zamonaviy materiallardan foydalanib kariyesni davolash va tishlarni tiklash.","Замонавий материаллардан фойдаланиб кариесни даволаш ва тишларни тиклаш."],
    ["Удаление налёта и зубного камня для здоровья дёсен и свежего дыхания.","Plaque and tartar removal for healthy gums and fresh breath.","Milklar salomatligi va toza nafas uchun karash va toshlarni olib tashlash.","Милклар саломатлиги ва тоза нафас учун караш ва тошларни олиб ташлаш."],
    ["Профессиональное осветление эмали под контролем врача.","Professional enamel brightening supervised by a dentist.","Shifokor nazoratida emalni professional oqartirish.","Шифокор назоратида эмални профессионал оқартириш."],
    ["Надёжное восстановление утраченного зуба с индивидуальным планом лечения.","Reliable tooth replacement with an individual treatment plan.","Yo'qotilgan tishni individual reja asosida tiklash.","Йўқотилган тишни индивидуал режа асосида тиклаш."]
  ];
  const doctorNames = ["Akmal Saidov","Madina Usmanova","Dilshod Karimov","Nodira Tursunova","Jasur Rakhimov","Sevara Aliyeva","Bekzod Yuldashev","Malika Ismailova","Sardor Qodirov","Aziza Kamilova"];
  const specialties = [
    ["Терапевт-стоматолог","General dentist","Terapevt-stomatolog","Терапевт-стоматолог"],
    ["Ортодонт","Orthodontist","Ortodont","Ортодонт"],
    ["Хирург-имплантолог","Oral surgeon","Jarroh-implantolog","Жарроҳ-имплантолог"],
    ["Детский стоматолог","Pediatric dentist","Bolalar stomatologi","Болалар стоматологи"],
    ["Ортопед","Prosthodontist","Ortoped","Ортопед"]
  ];
  const patientsSeed = [
    "Aziza Rahmonova","Sardor Akbarov","Laylo Karimova","Rustam Nurmatov","Diyora Tashpulatova",
    "Kamron Ismoilov","Madina Sobirova","Javohir Abdullayev","Nargiza Xasanova","Farrukh Saidov",
    "Malika Yusupova","Temur Aliev","Nilufar Rakhmonova","Bekzod Shukurov","Gulnoza Kamilova",
    "Islom Qodirov","Sevara Mamatova","Akbar Olimov","Zarina Tursunova","Bobur Ergashev"
  ];
  const uid = () => `id-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,8)}`;
  const todayISO = () => new Date().toISOString().slice(0,10);
  const addDays = (date, n) => { const d = new Date(`${date}T12:00:00`); d.setDate(d.getDate()+n); return d.toISOString().slice(0,10); };
  const localeIndex = () => ({ru:0,en:1,uz:2,uzc:3}[state.lang] ?? 0);
  const localize = value => typeof value === "string" ? value : (value?.[state.lang] || value?.ru || "");
  const doctorSchedule = schedule => {
    const text=typeof schedule==="object"?schedule[state.lang]||schedule.ru||"":schedule||"";
    return state.lang==="uz" ? text.replace("Mon–Sat","Du–Sh").replace("Mon-Sat","Du–Sh").replace("Sun","Yak") :
      text.replace("Mon–Sat","Пн–Сб").replace("Mon-Sat","Пн–Сб").replace("Sun","Вс");
  };
  const reviewText = review => state.lang==="uz" ? ({
    "Очень внимательное отношение и комфортное лечение.":"Shifokorlarning e'tibori va qulay davolash juda yoqdi.",
    "Профессиональная команда, всё подробно объяснили.":"Jamoa professional, hammasini batafsil tushuntirishdi.",
    "Чисто, современно и совсем не страшно.":"Toza, zamonaviy va umuman qo'rqinchli emas."
  }[review.text] || review.text) : review.text;

  let state;
  const app = document.querySelector("#app");
  const modal = document.querySelector("#modal");
  let toastTimer;
  const t = key => TEXT[state?.lang || "ru"]?.[key] || TEXT.ru[key] || key;
  const money = n => new Intl.NumberFormat(state.lang === "ru" ? "ru-RU" : state.lang.startsWith("uz") ? "uz-UZ" : "en-US").format(Number(n)||0) + " UZS";
  const dateText = d => {
    if(!d) return "—";
    const date=new Date(`${d}T12:00:00`),day=date.getDate(),year=date.getFullYear(),month=date.getMonth();
    const months=state.lang==="uz"
      ? ["yanvar","fevral","mart","aprel","may","iyun","iyul","avgust","sentabr","oktabr","noyabr","dekabr"]
      : ["января","февраля","марта","апреля","мая","июня","июля","августа","сентября","октября","ноября","декабря"];
    return state.lang==="uz"?`${day}-${months[month]} ${year}-yil`:`${day} ${months[month]} ${year} г.`;
  };
  const monthShort = month => (state.lang==="uz"
    ? ["Yan","Fev","Mar","Apr","May","Iyun","Iyul","Avg","Sen","Okt","Noy","Dek"]
    : ["янв","фев","мар","апр","май","июн","июл","авг","сен","окт","ноя","дек"])[month];
  const calendarDate = value => {
    const date=new Date(`${value}T12:00:00`),weekday=date.getDay();
    const weekdays=state.lang==="uz"?["Yak","Du","Se","Chor","Pay","Ju","Shan"]:["Вс","Пн","Вт","Ср","Чт","Пт","Сб"];
    return `${weekdays[weekday]}, ${date.getDate()} ${monthShort(date.getMonth())}`;
  };
  const pickPhoto = (record, fallback) => record?.imageData || record?.image || fallback;

  function makeSeed() {
    const services = serviceLabels.map((names,i) => ({
      id:`s${i+1}`, name:{ru:names[0],en:names[1],uz:names[2],uzc:names[3]},
      description:i<4 ? {ru:descriptions[i][0],en:descriptions[i][1],uz:descriptions[i][2],uzc:descriptions[i][3]} :
        {ru:`Профессиональная стоматологическая услуга с индивидуальным планом лечения.`,en:"Professional dental care with an individual treatment plan.",uz:"Individual davolash rejasi bilan professional stomatologik xizmat.",uzc:"Индивидуал даволаш режаси билан профессионал стоматологик хизмат."},
      price:[350000,280000,650000,6800000,450000,5200000,4200000,3200000,220000,400000,300000,180000,850000,2100000,150000][i],
      duration:[45,50,60,90,30,30,70,80,30,40,45,25,75,60,25][i],
      image: i%3===0 ? IMG.service : IMG.office, published:true
    }));
    const doctors = doctorNames.map((name,i) => ({
      id:`d${i+1}`, name, specialty:{ru:specialties[i%specialties.length][0],en:specialties[i%specialties.length][1],uz:specialties[i%specialties.length][2],uzc:specialties[i%specialties.length][3]}, experience:5+(i*2)%17,
      bio:{ru:"Внимательный специалист, который подбирает лечение с учётом особенностей каждого пациента.",en:"A caring specialist who tailors treatment to every patient's needs.",uz:"Har bir bemorning ehtiyojiga mos davolashni tanlaydigan e'tiborli mutaxassis.",uzc:"Ҳар бир беморнинг эҳтиёжига мос даволашни танлайдиган эътиборли мутахассис."},
      schedule:{ru:"Пн–Сб, 09:00–18:00",uz:"Du–Sh, 09:00–18:00"}, available:true, image:`https://images.unsplash.com/photo-${["1622253692010-333f2da6031d","1559839734-2b71ea197ec2","1612349317150-e413f6a5b16d","1594824476967-48c8b964273f","1612349317150-e413f6a5b16d"][i%5]}?auto=format&fit=crop&w=650&q=80`
    }));
    const patients = patientsSeed.map((name,i) => ({
      id:`p${i+1}`, name, phone:`+998 90 ${String(120+i*17).padStart(3,"0")} ${String(23+i).padStart(2,"0")} ${String(40+i).padStart(2,"0")}`,
      email:`patient${i+1}@example.uz`, birthDate:`${1978+i%20}-${String(i%12+1).padStart(2,"0")}-${String(i%27+1).padStart(2,"0")}`, notes:""
    }));
    const today = todayISO();
    const appointments = Array.from({length:15},(_,i) => {
      const date = addDays(today, i<5 ? i-3 : i-4);
      const status = ["completed","confirmed","new","arrived","cancelled"][i%5];
      return {
        id:`a${i+1}`, patientId:`p${i+1}`, doctorId:`d${i%10+1}`, serviceId:`s${i%15+1}`,
        date, time:["09:00","10:00","11:30","13:00","14:30","16:00"][i%6],
        status, comment:i%4===0 ? "Первичный осмотр" : "", adminNote:"",
        paid:status==="completed", paymentMethod:i%2 ? "Card" : "Cash", price:services[i%15].price
      };
    });
    const reviews = Array.from({length:10},(_,i)=>({
      id:`r${i+1}`, patientName:patients[i].name, rating:[5,5,4,5,5,4,5,5,4,5][i],
      text:["Очень внимательное отношение и комфортное лечение.","Профессиональная команда, всё подробно объяснили.","Чисто, современно и совсем не страшно."][i%3],
      date:addDays(today,-i*9), published:i<6
    }));
    return {
      lang:"ru", theme:"light", session:null,
      clinic:{name:"Dental Clinic", phone:"+998 71 200 44 00", email:"hello@dental.uz", address:{ru:"Ташкент, проспект Амира Темура, 45",uz:"Toshkent, Amir Temur shoh ko‘chasi, 45"}, hours:{ru:"Пн–Сб: 09:00–20:00",uz:"Du–Sh: 09:00–20:00"}, hero:{ru:"Современная стоматология с внимательными врачами, точной диагностикой и комфортом на каждом этапе лечения.",en:"Modern dentistry with attentive doctors, precise diagnostics and comfort at every step.",uz:"E'tiborli shifokorlar, aniq tashxis va qulay davolash bilan zamonaviy stomatologiya.",uzc:"Эътиборли шифокорлар, аниқ ташхис ва қулай даволаш билан замонавий стоматология."}, heroImage:IMG.hero,gallery:[IMG.office,IMG.hero,IMG.service]},
      services,doctors,patients,appointments,reviews,
      employees:DEMO_USERS.filter(x=>x.role!=="patient").map((x,i)=>({...x,id:`e${i+1}`,active:true,createdAt:addDays(today,-90+i*7)})),
      patientAccounts:[],
      payments:appointments.filter(a=>a.paid).map((a,i)=>({id:`pay${i+1}`,appointmentId:a.id,amount:a.price,date:a.date,method:a.paymentMethod})),
      expenses:[
        {id:"ex1",date:addDays(today,-20),description:{ru:"Медицинские материалы",uz:"Tibbiy materiallar"},category:"supplies",amount:1250000},
        {id:"ex2",date:addDays(today,-16),description:{ru:"Аренда помещения",uz:"Bino ijarasi"},category:"rent",amount:6500000},
        {id:"ex3",date:addDays(today,-10),description:{ru:"Обслуживание оборудования",uz:"Uskunalarga texnik xizmat"},category:"maintenance",amount:980000},
        {id:"ex4",date:addDays(today,-5),description:{ru:"Средства гигиены",uz:"Gigiyena vositalari"},category:"supplies",amount:460000},
        {id:"ex5",date:today,description:{ru:"Коммунальные услуги",uz:"Kommunal xizmatlar"},category:"utilities",amount:730000}
      ],
      schedule:{start:"09:00",end:"18:00",slotMinutes:60,days:[1,2,3,4,5,6],closedDates:[]},
      favorites:[],favoritesByPatient:{},siteContent:{}
    };
  }
  function load() {
    try {
      const saved = localStorage.getItem("dentalClinicDemo");
      if (!saved) return makeSeed();
      const parsed = JSON.parse(saved);
      const base = makeSeed();
      const clinic={...base.clinic,...parsed.clinic};
      for (const key of ["address","hours","hero"]) {
        if (typeof clinic[key] === "string") clinic[key]=key==="hero"?{ru:clinic[key],uz:base.clinic.hero.uz}:{ru:base.clinic[key].ru,uz:base.clinic[key].uz};
      }
      const doctors=(parsed.doctors||base.doctors).map(d=>{
        const specialty=Array.isArray(d.specialty)?{ru:d.specialty[0],en:d.specialty[1],uz:d.specialty[2],uzc:d.specialty[3]}:
          typeof d.specialty==="string"?{ru:d.specialty,en:d.specialty,uz:d.specialty,uzc:d.specialty}:d.specialty;
        const schedule=typeof d.schedule==="string"?{ru:d.schedule.replace("Mon–Sat","Пн–Сб").replace("Mon-Sat","Пн–Сб"),uz:d.schedule.replace("Mon–Sat","Du–Sh").replace("Mon-Sat","Du–Sh")}:d.schedule;
        const bio=typeof d.bio==="string"?{ru:d.bio,en:d.bio,uz:d.bio,uzc:d.bio}:d.bio;
        return {...d,specialty,schedule,bio};
      });
      return {...base,...parsed,doctors,clinic,schedule:{...base.schedule,...parsed.schedule}};
    } catch (error) {
      console.error("Could not load saved demo data:", error);
      return makeSeed();
    }
  }
  state = load();
  function persist() {
    try { localStorage.setItem("dentalClinicDemo",JSON.stringify(state)); }
    catch (error) { console.error("Could not save demo data:",error); notify(t("storageFull")); }
  }
  const dbPromise = new Promise((resolve,reject) => {
    if (!("indexedDB" in window)) { resolve(null); return; }
    const request = indexedDB.open("dentalClinicUploads",1);
    request.onupgradeneeded = () => request.result.createObjectStore("images",{keyPath:"key"});
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
  async function saveImage(data) {
    const key = uid();
    const db = await dbPromise;
    if (db) await new Promise((resolve,reject)=>{
      const tx=db.transaction("images","readwrite"); tx.objectStore("images").put({key,data});
      tx.oncomplete=resolve; tx.onerror=()=>reject(tx.error);
    });
    return {imageData:data,imageKey:key};
  }
  const getById = (list,id) => list.find(item=>item.id===id);
  const doctorName = id => getById(state.doctors,id)?.name || "—";
  const patientName = id => getById(state.patients,id)?.name || "—";
  const serviceName = id => localize(getById(state.services,id)?.name) || "—";
  const paymentMethodName = method => method==="Cash"?t("cash"):method==="Card"?t("card"):method||"—";
  const statusLabel = key => t(key==="new"?"new":key==="confirmed"?"confirmed":key==="arrived"?"arrived":key==="completed"?"completed":"cancelled");
  const badge = key => `<span class="badge badge-${key}">${esc(statusLabel(key))}</span>`;
  const esc = value => String(value ?? "").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const roleLabel = role => t(ROLE_KEY[role]||"rolePatient");
  const navLink = (route,label) => `<a href="#${route}" data-route="${route}">${esc(t(label))}</a>`;
  function notify(message) {
    const el=document.querySelector("#toast"); el.textContent=message; el.id="toast"; el.classList.add("show");
    clearTimeout(toastTimer); toastTimer=setTimeout(()=>el.classList.remove("show"),2600);
  }
  function setLang(lang) { if (!LANGS.includes(lang)) return; state.lang=lang; persist(); render(); }
  function langSelect() {
    return `<select class="lang-select" aria-label="${esc(t("language"))}" data-action="language">${LANGS.map(l=>`<option value="${l}" ${state.lang===l?"selected":""}>${{ru:"Русский",en:"English",uz:"O‘zbekcha",uzc:"Ўзбекча"}[l]}</option>`).join("")}</select>`;
  }
  function logo() {
    const image=state.clinic.logoData||state.clinic.logo;
    return `${image?`<img class="brand-logo" src="${esc(image)}" alt="">`:`<span class="brand-mark">+</span>`}<span class="brand-name">${esc(state.clinic.name)}<small>${esc(t("clinic"))}</small></span>`;
  }
  function header(active="home") {
    return `<header class="topbar"><div class="wrap topbar-inner">
      <a class="brand" href="#home">${logo()}</a><button class="menu-toggle" data-action="menu" aria-label="Menu">☰</button>
      <nav class="nav" id="public-nav">${navLink("home","home")}${navLink("services","services")}${navLink("doctors","doctors")}${navLink("home#about","about")}${navLink("home#contacts","contacts")}${navLink("account","account")}</nav>
      <div class="top-actions">${langSelect()}<a class="btn btn-outline" href="#account">${esc(t("account"))}</a><a class="btn btn-primary" href="#booking">${esc(t("book"))}</a></div>
    </div></header>`;
  }
  function footer() {
    return `<footer class="footer"><div class="wrap footer-inner"><div class="brand">${logo()}</div><div><strong>${esc(state.clinic.phone)}</strong><p>${esc(localize(state.clinic.address))} · ${esc(localize(state.clinic.hours))}</p><a href="#admin">${esc(t("admin"))}</a></div><p>© ${new Date().getFullYear()} ${esc(state.clinic.name)}. ${esc(t("allRights"))}</p></div></footer>`;
  }
  function serviceCard(s) {
    return `<article class="card service-card"><img src="${esc(pickPhoto(s,IMG.service))}" alt="${esc(localize(s.name))}" loading="lazy"><div class="card-body">
      <h3>${esc(localize(s.name))}</h3><p>${esc(localize(s.description))}</p>
      <div class="card-foot"><span>${esc(t("duration"))}: ${s.duration} ${esc(t("durationMin"))}</span><span class="price">${money(s.price)}</span></div>
      <div class="card-foot"><button class="btn btn-light btn-sm" data-action="book-service" data-id="${esc(s.id)}">${esc(t("book"))}</button></div></div></article>`;
  }
  function doctorCard(d) {
    const favorites=patientFavorites(),isPatient=state.session?.role==="patient",saved=favorites.includes(d.id);
    return `<article class="card doctor-card"><img src="${esc(pickPhoto(d,IMG.doctor))}" alt="${esc(d.name)}" loading="lazy"><div class="card-body">
      <div class="doctor-meta">${esc(localize(d.specialty))}</div><h3>${esc(d.name)}</h3>
      <p>${esc(t("experience"))}: ${d.experience} ${esc(t("experienceYears"))} · ${esc(doctorSchedule(d.schedule))}</p>
      <div class="table-actions"><button class="btn btn-light btn-sm" data-action="book-doctor" data-id="${esc(d.id)}">${esc(t("book"))}</button>${isPatient?`<button class="btn btn-outline btn-sm" data-action="toggle-favorite" data-id="${esc(d.id)}">${esc(t(saved?"favorited":"favorite"))}</button>`:""}</div></div></article>`;
  }
  function homePage() {
    const services=state.services.filter(x=>x.published).slice(0,4);
    const doctors=state.doctors.filter(x=>x.available).slice(0,4);
    const reviews=state.reviews.filter(x=>x.published).slice(0,3);
    return `${header("home")}<main><section class="hero"><div class="wrap hero-grid"><div>
      <span class="eyebrow">${esc(t("heroTag"))}</span><h1>${esc(t("heroTitle"))}</h1>
      <p>${esc(localize(state.clinic.hero) || t("heroText"))}</p><div class="hero-actions"><a class="btn btn-primary" href="#booking">${esc(t("request"))}</a><a class="btn btn-outline" href="#services">${esc(t("allServices"))}</a></div>
      <div class="trust-row"><div><strong>12+</strong>${esc(t("years"))}</div><div><strong>8 500+</strong>${esc(t("patients"))}</div><div><strong>4.9/5</strong>${esc(t("rating"))}</div></div>
    </div><div class="hero-image"><img src="${esc(state.clinic.heroImageData||state.clinic.heroImage||IMG.hero)}" alt="${esc(t("clinic"))}"><div class="image-note"><strong>${esc(t("clinicDescription"))}</strong>${esc(t("quality"))}</div></div></div></section>
    <section class="section"><div class="wrap"><div class="section-head"><div><span class="eyebrow">${esc(t("serviceCatalog"))}</span><h2>${esc(t("popular"))}</h2></div><a class="btn btn-outline" href="#services">${esc(t("allServices"))} →</a></div><div class="grid services-grid">${services.map(serviceCard).join("")}</div></div></section>
    <section class="section" style="background:#edf4f8"><div class="wrap"><div class="section-head"><div><span class="eyebrow">${esc(t("team"))}</span><h2>${esc(t("team"))}</h2></div><a class="btn btn-outline" href="#doctors">${esc(t("allDoctors"))} →</a></div><div class="grid doctors-grid">${doctors.map(doctorCard).join("")}</div></div></section>
    <section class="feature-band" id="about"><div class="wrap"><span class="eyebrow" style="color:#76c4ef">${esc(t("clinic"))}</span><h2>${esc(t("benefits"))}</h2><p>${esc(t("clinicDescription"))}</p><div class="features">
      ${[["trusted","quality"],["comfort","family"],["equipment","quality"],["care","family"]].map(([a,b])=>`<div class="feature"><strong>${esc(t(a))}</strong><span>${esc(t(b))}</span></div>`).join("")}</div></div></section>
    <section class="section"><div class="wrap"><div class="section-head"><div><span class="eyebrow">${esc(t("publicReviews"))}</span><h2>${esc(t("reviews"))}</h2></div><button class="btn btn-outline" data-action="review-form">${esc(t("writeReview"))}</button></div>
      ${reviews.length?`<div class="grid reviews-grid">${reviews.map(r=>`<article class="card review"><div class="stars">${"★".repeat(r.rating)}${"☆".repeat(5-r.rating)}</div><p>“${esc(reviewText(r))}”</p><strong>${esc(r.patientName)}</strong><br><small>${dateText(r.date)}</small></article>`).join("")}</div>`:`<div class="empty">${esc(t("noReviews"))}</div>`}
    </div></section>
    <section class="section" style="background:#edf4f8"><div class="wrap"><div class="section-head"><div><span class="eyebrow">${esc(t("gallery"))}</span><h2>${esc(t("gallery"))}</h2></div></div>
      <div class="gallery-grid">${state.clinic.gallery.map(src=>`<img src="${esc(src)}" loading="lazy" alt="${esc(t("gallery"))}">`).join("")}</div></div></section>
    <section class="section" id="contacts"><div class="wrap"><div class="section-head"><div><span class="eyebrow">${esc(t("contacts"))}</span><h2>${esc(t("visit"))}</h2></div></div><div class="contact-panel">
      <div class="contact-info"><h3>${esc(state.clinic.name)}</h3><p>${esc(localize(state.clinic.address))}</p><p><strong>${esc(t("call"))}:</strong> ${esc(state.clinic.phone)}</p><p><strong>${esc(t("email"))}:</strong> ${esc(state.clinic.email)}</p><p><strong>${esc(t("hours"))}:</strong> ${esc(localize(state.clinic.hours))}</p><a class="btn btn-primary" href="#booking">${esc(t("book"))}</a></div>
      <a class="map-panel" href="https://maps.google.com/?q=Tashkent+Amir+Temur+Avenue+45" target="_blank" rel="noopener"><span class="map-pin">${esc(t("address"))}: ${esc(localize(state.clinic.address))}</span></a>
    </div></div></section></main>${footer()}`;
  }
  function catalogPage(type) {
    const isDoctor=type==="doctors";
    const list=isDoctor?state.doctors.filter(d=>d.available):state.services.filter(s=>s.published);
    return `${header(type)}<main class="wrap"><div class="page-head"><span class="eyebrow">${esc(t(type))}</span><h1>${esc(isDoctor?t("team"):t("serviceCatalog"))}</h1><p>${esc(t("intro"))}</p></div>
      <div class="filter-row"><input class="input" type="search" data-filter="${type}" placeholder="${esc(t("search"))}"></div>
      <div class="grid ${isDoctor?"doctors-grid":"services-grid"}" id="${type}-list">${list.map(isDoctor?doctorCard:serviceCard).join("")}</div>
      <div class="empty" id="empty-${type}" hidden>${esc(t("noResults"))}</div></main>${footer()}`;
  }
  function bookingOptions(list,selected,label) {
    const item=t(label).toLowerCase();
    const placeholder=state.lang==="uz"?`${item}ni tanlang`:`${t("select")} ${item}`;
    return `<option value="">${esc(placeholder)}</option>${list.map(x=>`<option value="${esc(x.id)}" ${x.id===selected?"selected":""}>${esc(x.name?localize(x.name):x.name)}</option>`).join("")}`;
  }
  function getSlots(date,doctorId) {
    const {start,end,slotMinutes,days,closedDates}=state.schedule;
    const day=new Date(`${date}T12:00:00`).getDay();
    if (closedDates.includes(date) || !days.includes(day)) return [];
    const slots=[]; let [h,m]=start.split(":").map(Number); const [eh,em]=end.split(":").map(Number);
    while (h*60+m < eh*60+em) {
      const time=`${String(h).padStart(2,"0")}:${String(m).padStart(2,"0")}`;
      const occupied=state.appointments.some(a=>a.date===date && a.time===time && a.doctorId===doctorId && a.status!=="cancelled");
      if (!occupied) slots.push(time);
      m+=Number(slotMinutes)||60; h+=Math.floor(m/60); m%=60;
    }
    return slots;
  }
  function bookingModal({serviceId="",doctorId=""}={}) {
    const modalBody=`<div class="modal-inner"><div class="modal-head"><h2 id="modal-title">${esc(t("request"))}</h2><button class="close-button" data-action="close-modal" aria-label="${esc(t("close"))}">×</button></div>
      <p style="color:var(--muted);font-size:13px">${esc(t("intro"))}</p><form id="booking-form"><div class="form-grid">
      <div class="field"><label>${esc(t("service"))} *</label><select name="serviceId" required>${bookingOptions(state.services.filter(s=>s.published).map(s=>({id:s.id,name:localize(s.name)})),serviceId,"service")}</select></div>
      <div class="field"><label>${esc(t("doctor"))} *</label><select name="doctorId" required>${bookingOptions(state.doctors.filter(d=>d.available).map(d=>({id:d.id,name:d.name})),doctorId,"doctor")}</select></div>
      <div class="field"><label>${esc(t("date"))} *</label><input type="date" name="date" min="${todayISO()}" value="${todayISO()}" required></div>
      <div class="field"><label>${esc(t("time"))} *</label><select name="time" required><option value="">${esc(t("select"))}</option></select></div>
      <div class="field"><label>${esc(t("name"))} *</label><input name="name" required value="${esc(state.session?.role==="patient"?state.session.name:"")}"></div>
      <div class="field"><label>${esc(t("phone"))} *</label><input name="phone" type="tel" required placeholder="+998 90 123 45 67" value="${esc(state.session?.role==="patient"?getById(state.patients,state.session.patientId)?.phone||"":"")}"></div>
      <div class="field wide"><label>${esc(t("comment"))}</label><textarea name="comment"></textarea></div></div>
      <div class="demo-notice">${esc(t("demoWarning"))}</div><div class="modal-actions"><button type="button" class="btn btn-outline" data-action="close-modal">${esc(t("cancel"))}</button><button class="btn btn-primary">${esc(t("send"))}</button></div></form></div>`;
    showModal(modalBody);
    const form=document.querySelector("#booking-form"); if(form) updateTimeOptions(form);
  }
  function updateTimeOptions(form) {
    const date=form.elements.date.value, doctorId=form.elements.doctorId.value, select=form.elements.time;
    const slots=doctorId&&date?getSlots(date,doctorId):[];
    select.innerHTML=`<option value="">${esc(t("select"))}</option>${slots.map(s=>`<option>${s}</option>`).join("")}`;
    if(!slots.length&&doctorId&&date) select.innerHTML=`<option value="">${esc(t("noSlots"))}</option>`;
  }
  function showModal(content) { modal.innerHTML=content; if(!modal.open) modal.showModal(); }

  function loginPage() {
    return `<main class="auth-shell"><section class="auth-art"><a class="brand" href="#home">${logo()}</a><div><span class="eyebrow" style="color:#80c8f1">${esc(t("demoMode"))}</span><h1>${esc(t("adminTitle"))}</h1><p>${esc(t("demoWarning"))}</p></div><small>© ${new Date().getFullYear()} ${esc(state.clinic.name)}</small></section>
      <section class="auth-main"><form class="auth-box" id="login-form"><div class="brand" style="margin-bottom:26px">${logo()}</div><h2>${esc(t("adminTitle"))}</h2><p>${esc(t("demoNotice"))}</p>
      <div class="field"><label>${esc(t("username"))}</label><input name="username" autocomplete="username" required></div>
      <div class="field"><label>${esc(t("password"))}</label><div style="display:flex;gap:7px"><input name="password" type="password" autocomplete="current-password" required style="flex:1"><button class="btn btn-outline" type="button" data-action="toggle-password">${esc(t("showPassword"))}</button></div></div>
      <label class="checkbox"><input type="checkbox" name="remember"> ${esc(t("remember"))}</label>
      <div class="demo-notice">${esc(t("demoWarning"))}</div><p id="login-error" style="color:var(--danger);min-height:20px;margin:12px 0 0"></p>
      <button class="btn btn-primary" style="width:100%;margin-top:9px">${esc(t("login"))}</button><button type="button" class="btn btn-outline" style="width:100%;margin-top:9px" data-action="patient-register">${esc(t("patientRegister"))}</button><button type="button" class="btn btn-outline" style="width:100%;margin-top:9px" data-action="demo-list">${esc(t("demoAccess"))}</button>
      <div class="demo-box" id="demo-list"><strong>${esc(t("demoAccess"))}</strong><div class="demo-accounts">${DEMO_USERS.map(u=>`<button type="button" class="demo-account" data-action="fill-demo" data-email="${esc(u.email)}"><strong>${esc(roleLabel(u.role))}</strong><span>${esc(u.email)} · ${esc(u.password)}</span></button>`).join("")}</div></div>
      <a class="btn btn-light" style="width:100%;margin-top:10px" href="#home">← ${esc(t("backSite"))}</a><div style="margin-top:16px">${langSelect()}</div></form></section></main>`;
  }
  function patientRegisterModal() {
    showModal(`<div class="modal-inner"><div class="modal-head"><h2 id="modal-title">${esc(t("patientRegister"))}</h2><button class="close-button" data-action="close-modal">×</button></div>
      <form id="patient-register-form"><div class="form-grid">
      <div class="field"><label>${esc(t("name"))} *</label><input name="name" required></div>
      <div class="field"><label>${esc(t("phone"))} *</label><input name="phone" type="tel" required></div>
      <div class="field"><label>${esc(t("email"))} *</label><input name="email" type="email" required></div>
      <div class="field"><label>${esc(t("dateOfBirth"))}</label><input name="birthDate" type="date"></div>
      <div class="field wide"><label>${esc(t("password"))} (min. 6)</label><input name="password" type="password" minlength="6" required></div>
      </div><p id="register-error" style="color:var(--danger);min-height:18px"></p>
      <div class="modal-actions"><button type="button" class="btn btn-outline" data-action="close-modal">${esc(t("cancel"))}</button><button class="btn btn-primary">${esc(t("register"))}</button></div></form></div>`);
  }
  function publicAccountPage() {
    const s=state.session, patient=getById(state.patients,s.patientId);
    if(!patient) return `${header()}<main class="wrap section"><div class="empty">${esc(t("noData"))} <a href="#login">${esc(t("login"))}</a></div></main>${footer()}`;
    const rows=state.appointments.filter(a=>a.patientId===patient.id).sort((a,b)=>`${b.date}${b.time}`.localeCompare(`${a.date}${a.time}`));
    const future=rows.filter(a=>a.date>=todayISO()&&a.status!=="cancelled");
    return `${header()}<main class="wrap"><div class="page-head"><span class="eyebrow">${esc(t("account"))}</span><h1>${esc(t("profile"))}: ${esc(patient.name)}</h1><p>${esc(t("demoMode"))} · ${esc(t("rolePatient"))}</p></div>
      <div class="admin-grid-2"><section class="panel"><div class="panel-head"><h2>${esc(t("profile"))}</h2></div><form id="profile-form" class="form-grid">
      <div class="field"><label>${esc(t("name"))}</label><input name="name" value="${esc(patient.name)}" required></div><div class="field"><label>${esc(t("phone"))}</label><input name="phone" value="${esc(patient.phone)}" required></div>
      <div class="field"><label>${esc(t("email"))}</label><input name="email" type="email" value="${esc(patient.email)}"></div><div class="field"><label>${esc(t("dateOfBirth"))}</label><input name="birthDate" type="date" value="${esc(patient.birthDate||"")}"></div>
      <div class="wide"><button class="btn btn-primary">${esc(t("updateProfile"))}</button></div></form></section>
      <section class="panel"><div class="panel-head"><h2>${esc(t("upcoming"))}</h2><button class="btn btn-primary btn-sm" data-action="booking">${esc(t("book"))}</button></div>
      ${future.length?future.map(a=>`<div class="role-card" style="margin:8px 0"><strong>${dateText(a.date)} · ${esc(a.time)}</strong><br>${esc(serviceName(a.serviceId))} · ${esc(doctorName(a.doctorId))}<br>${badge(a.status)} ${a.status!=="cancelled"?`<button class="btn btn-danger btn-sm" data-action="patient-cancel" data-id="${esc(a.id)}">${esc(t("cancelAppointment"))}</button>`:""}</div>`).join(""):`<p>${esc(t("noAppointments"))}</p>`}</section></div>
      <section class="panel"><div class="panel-head"><h2>${esc(t("visitHistory"))}</h2></div>${appointmentTable(rows,"patient")}</section>
      <section class="panel"><div class="panel-head"><h2>${esc(t("favorites"))}</h2></div><div class="grid doctors-grid">${state.doctors.filter(d=>patientFavorites().includes(d.id)).map(doctorCard).join("")||`<p>${esc(t("noData"))}</p>`}</div></section>
      <button class="btn btn-outline" data-action="logout">${esc(t("logout"))}</button></main>${footer()}`;
  }
  function adminMenu(role) {
    const items=[
      ["dashboard","▦","dashboard"],["appointments","▤","appointments"],["patients","♙","patients"],
      ["doctors","✚","doctors"],["services","◇","services"],["schedule","▦","scheduleNav"],
      ["finance","＄","finance"],["reviews","☆","reviewsNav"],["website","⌂","website"],
      ["employees","♧","employees"],["settings","⚙","settings"]
    ].filter(x=>ROUTE_ACCESS[x[0]]?.includes(role));
    return items.map(([route,icon,label])=>`<button class="side-link ${state.adminView===route?"active":""}" data-admin="${route}"><span class="side-icon">${icon}</span>${esc(t(label))}</button>`).join("");
  }
  function adminShell(content) {
    const role=state.session.role;
    return `<div class="admin-shell"><aside class="sidebar" id="sidebar"><a class="brand" href="#admin">${logo()}</a><div class="side-label">${esc(roleLabel(role))}</div><nav class="side-nav">${adminMenu(role)}</nav>
      <div class="side-bottom"><div class="user-mini">${esc(state.session.name)}<small>${esc(roleLabel(role))}</small></div><button class="side-link" data-action="logout"><span class="side-icon">↪</span>${esc(t("logout"))}</button><a class="side-link" href="#home">← ${esc(t("backSite"))}</a></div></aside>
      <section class="admin-main"><header class="admin-top"><div style="display:flex;align-items:center;gap:12px"><button class="btn btn-outline btn-sm mobile-side-button" data-action="sidebar">☰</button><h1>${esc(t(state.adminView||"dashboard"))}</h1></div><div class="admin-top-actions">${langSelect()}<span class="badge badge-active">${esc(roleLabel(role))}</span></div></header><main class="admin-content">${content}</main></section></div>`;
  }
  function appointmentTable(rows, context="admin") {
    if(!rows.length) return `<div class="empty">${esc(t("noAppointments"))}</div>`;
    const role=state.session?.role;
    return `<div class="table-wrap"><table><thead><tr><th>${esc(t("appointmentDate"))}</th><th>${esc(t("patient"))}</th><th>${esc(t("doctor"))}</th><th>${esc(t("service"))}</th><th>${esc(t("status"))}</th><th>${esc(t("actions"))}</th></tr></thead><tbody>${rows.map(a=>{
      const actions=[];
      if(context==="patient") {
        if(a.date>=todayISO()&&a.status!=="cancelled") actions.push(`<button class="btn btn-danger btn-sm" data-action="patient-cancel" data-id="${esc(a.id)}">${esc(t("cancel"))}</button>`);
      } else if(role==="doctor") {
        if(a.status==="confirmed"||a.status==="new") actions.push(`<button class="btn btn-light btn-sm" data-action="arrived" data-id="${esc(a.id)}">${esc(t("markArrived"))}</button>`);
        if(a.status==="arrived") actions.push(`<button class="btn btn-primary btn-sm" data-action="complete" data-id="${esc(a.id)}">${esc(t("finish"))}</button>`);
        actions.push(`<button class="btn btn-outline btn-sm" data-action="doctor-note" data-id="${esc(a.id)}">${esc(t("notes"))}</button>`);
      } else {
        if(a.status==="new") actions.push(`<button class="btn btn-light btn-sm" data-action="confirm" data-id="${esc(a.id)}">${esc(t("confirm"))}</button>`);
        if(!["completed","cancelled"].includes(a.status)) actions.push(`<button class="btn btn-outline btn-sm" data-action="move" data-id="${esc(a.id)}">${esc(t("reschedule"))}</button>`);
        if(!["completed","cancelled"].includes(a.status)) actions.push(`<button class="btn btn-danger btn-sm" data-action="cancel-appointment" data-id="${esc(a.id)}">${esc(t("cancel"))}</button>`);
        if(a.status==="arrived") actions.push(`<button class="btn btn-primary btn-sm" data-action="complete" data-id="${esc(a.id)}">${esc(t("finish"))}</button>`);
        if(role==="superadmin"||role==="admin") actions.push(`<button class="btn btn-outline btn-sm" data-action="appointment-note" data-id="${esc(a.id)}">${esc(t("adminNote"))}</button>`);
      }
      return `<tr><td>${dateText(a.date)}<br><strong>${esc(a.time)}</strong></td><td>${esc(patientName(a.patientId))}</td><td>${esc(doctorName(a.doctorId))}</td><td>${esc(serviceName(a.serviceId))}</td><td>${badge(a.status)}</td><td><div class="table-actions">${actions.join("")}</div></td></tr>`;
    }).join("")}</tbody></table></div>`;
  }
  function statCard(label,value,note="") { return `<div class="stat-card"><span>${esc(label)}</span><strong>${esc(value)}</strong><small>${esc(note)}</small></div>`; }
  function dashboardView() {
    const role=state.session.role;
    if(role==="accountant") return financeView(true);
    let rows=state.appointments;
    if(role==="doctor") rows=rows.filter(a=>a.doctorId===state.session.doctorId);
    const todayRows=rows.filter(a=>a.date===todayISO());
    const revenue=state.payments.reduce((sum,p)=>sum+Number(p.amount),0);
    const chart=Array.from({length:6},(_,i)=>{
      const d=new Date(); d.setMonth(d.getMonth()-5+i); const m=d.getMonth();
      const count=rows.filter(a=>new Date(`${a.date}T12:00:00`).getMonth()===m&&a.status!=="cancelled").length;
      return {label:monthShort(d.getMonth()),count};
    });
    return `<div class="stats-grid">${role==="doctor"?statCard(t("upcoming"),rows.filter(a=>a.date>=todayISO()&&a.status!=="cancelled").length,t("mySchedule")):statCard(t("totalPatients"),state.patients.length,t("patients"))}
      ${statCard(t("totalAppointments"),rows.length,t("all"))}${statCard(t("todayAppointments"),todayRows.length,t("today"))}
      ${role==="superadmin"||role==="admin"?statCard(t("revenue"),money(revenue),t("paid")):""}</div>
      <div class="admin-grid-2"><section class="panel"><div class="panel-head"><div><h2>${esc(t("latest"))}</h2><p>${esc(t("chartHint"))}</p></div></div>${appointmentTable(rows.slice().sort((a,b)=>`${b.date}${b.time}`.localeCompare(`${a.date}${a.time}`)).slice(0,6))}</section>
      <section class="panel"><div class="panel-head"><div><h2>${esc(t("monthly"))}</h2><p>${esc(t("chartHint"))}</p></div></div><div class="bar-chart">${chart.map(x=>`<div class="bar-group"><div class="bar" title="${x.count}" style="height:${Math.max(5,Math.min(100,x.count*15))}%"></div><small>${esc(x.label)}</small></div>`).join("")}</div></section></div>
      ${role==="doctor"?`<section class="panel"><div class="panel-head"><h2>${esc(t("myPatients"))}</h2></div>${patientTable([...new Set(rows.map(a=>a.patientId))].map(id=>getById(state.patients,id)).filter(Boolean),"doctor")}</section>`:""}`;
  }
  function patientTable(rows,context="admin") {
    if(!rows.length) return `<div class="empty">${esc(t("noData"))}</div>`;
    return `<div class="table-wrap"><table><thead><tr><th>${esc(t("nameColumn"))}</th><th>${esc(t("phone"))}</th><th>${esc(t("email"))}</th><th>${esc(t("dateOfBirth"))}</th>${context==="admin"?`<th>${esc(t("actions"))}</th>`:""}</tr></thead><tbody>${rows.map(p=>`<tr><td><strong>${esc(p.name)}</strong></td><td>${esc(p.phone)}</td><td>${esc(p.email)}</td><td>${dateText(p.birthDate)}</td>${context==="admin"?`<td class="table-actions"><button class="btn btn-outline btn-sm" data-action="edit-patient" data-id="${esc(p.id)}">${esc(t("edit"))}</button><button class="btn btn-outline btn-sm" data-action="patient-history" data-id="${esc(p.id)}">${esc(t("history"))}</button><button class="btn btn-danger btn-sm" data-action="delete-patient" data-id="${esc(p.id)}">${esc(t("delete"))}</button></td>`:""}</tr>`).join("")}</tbody></table></div>`;
  }
  function appointmentView() {
    let rows=state.appointments.slice().sort((a,b)=>`${a.date}${a.time}`.localeCompare(`${b.date}${b.time}`));
    if(state.session.role==="doctor") rows=rows.filter(a=>a.doctorId===state.session.doctorId);
    return `<section class="panel"><div class="panel-head"><div><h2>${esc(t("appointments"))}</h2><p>${esc(t("intro"))}</p></div>${["superadmin","admin","registrar"].includes(state.session.role)?`<button class="btn btn-primary" data-action="booking">${esc(t("add"))}</button>`:""}</div>
      <div class="filter-row"><input class="input" type="search" placeholder="${esc(t("searchRecords"))}" data-filter="appointments-search"><input type="date" class="input" data-filter="appointment-date">
      ${state.session.role==="doctor"?"":`<select class="select-control" data-filter="appointment-doctor"><option value="">${esc(t("allDoctorsFilter"))}</option>${state.doctors.map(d=>`<option value="${esc(d.id)}">${esc(d.name)}</option>`).join("")}</select>`}
      <select class="select-control" data-filter="appointment-service"><option value="">${esc(t("allServicesFilter"))}</option>${state.services.map(s=>`<option value="${esc(s.id)}">${esc(localize(s.name))}</option>`).join("")}</select>
      <select class="select-control" data-filter="appointment-status"><option value="">${esc(t("allStatuses"))}</option>${Object.keys(STATUS).map(s=>`<option value="${s}">${esc(statusLabel(s))}</option>`).join("")}</select></div>
      <div id="appointments-table">${appointmentTable(rows)}</div></section>`;
  }
  function patientAdminView() {
    const doctorView=state.session.role==="doctor";
    const doctorPatientIds=new Set(state.appointments.filter(a=>a.doctorId===state.session.doctorId).map(a=>a.patientId));
    const rows=doctorView?state.patients.filter(p=>doctorPatientIds.has(p.id)):state.patients;
    return `<section class="panel"><div class="panel-head"><div><h2>${esc(t("patients"))}</h2><p>${rows.length} ${esc(t("totalPatients").toLowerCase())}</p></div>${doctorView?"":`<button class="btn btn-primary" data-action="add-patient">${esc(t("addPatient"))}</button>`}</div>
      <div class="filter-row"><input class="input" type="search" data-filter="patient-search" placeholder="${esc(t("searchPatients"))}"></div><div id="patient-table">${patientTable(rows,doctorView?"doctor":"admin")}</div></section>`;
  }
  function doctorAdminView() {
    return `<section class="panel"><div class="panel-head"><div><h2>${esc(t("doctors"))}</h2><p>${state.doctors.length}</p></div><button class="btn btn-primary" data-action="add-doctor">${esc(t("addDoctor"))}</button></div>
      <div class="table-wrap"><table><thead><tr><th>${esc(t("nameColumn"))}</th><th>${esc(t("specialty"))}</th><th>${esc(t("experience"))}</th><th>${esc(t("schedule"))}</th><th>${esc(t("status"))}</th><th>${esc(t("actions"))}</th></tr></thead><tbody>${state.doctors.map(d=>`<tr><td>${esc(d.name)}</td><td>${esc(localize(d.specialty))}</td><td>${d.experience} ${esc(t("experienceYears"))}</td><td>${esc(doctorSchedule(d.schedule))}</td><td><span class="badge ${d.available?"badge-active":"badge-inactive"}">${esc(d.available?t("active"):t("inactive"))}</span></td><td class="table-actions"><button class="btn btn-outline btn-sm" data-action="edit-doctor" data-id="${esc(d.id)}">${esc(t("edit"))}</button><button class="btn btn-danger btn-sm" data-action="delete-doctor" data-id="${esc(d.id)}">${esc(t("delete"))}</button></td></tr>`).join("")}</tbody></table></div></section>`;
  }
  function serviceAdminView() {
    return `<section class="panel"><div class="panel-head"><div><h2>${esc(t("serviceCatalog"))}</h2><p>${state.services.length}</p></div><button class="btn btn-primary" data-action="add-service">${esc(t("add"))}</button></div>
      <div class="table-wrap"><table><thead><tr><th>${esc(t("service"))}</th><th>${esc(t("price"))}</th><th>${esc(t("duration"))}</th><th>${esc(t("status"))}</th><th>${esc(t("actions"))}</th></tr></thead><tbody>${state.services.map(s=>`<tr><td>${esc(localize(s.name))}</td><td>${money(s.price)}</td><td>${s.duration} ${esc(t("durationMin"))}</td><td><span class="badge ${s.published?"badge-published":"badge-inactive"}">${esc(s.published?t("published"):t("hidden"))}</span></td><td class="table-actions"><button class="btn btn-outline btn-sm" data-action="edit-service" data-id="${esc(s.id)}">${esc(t("edit"))}</button><button class="btn btn-danger btn-sm" data-action="delete-service" data-id="${esc(s.id)}">${esc(t("delete"))}</button></td></tr>`).join("")}</tbody></table></div></section>`;
  }
  function scheduleView() {
    const selectedDoctor=state.session.role==="doctor"?state.session.doctorId:state.scheduleDoctor||state.doctors[0]?.id;
    const monday=new Date(); monday.setDate(monday.getDate()-((monday.getDay()+6)%7));
    const week=Array.from({length:7},(_,i)=>{const d=new Date(monday);d.setDate(d.getDate()+i);return d.toISOString().slice(0,10);});
    return `<section class="panel"><div class="panel-head"><div><h2>${esc(t("scheduleNav"))}</h2><p>${esc(t("free"))} / ${esc(t("busy"))}</p></div>${state.session.role!=="doctor"?`<button class="btn btn-outline" data-action="schedule-settings">${esc(t("settings"))}</button>`:""}</div>
      ${state.session.role!=="doctor"?`<div class="filter-row"><select class="select-control" data-action="schedule-doctor">${state.doctors.map(d=>`<option value="${esc(d.id)}" ${d.id===selectedDoctor?"selected":""}>${esc(d.name)}</option>`).join("")}</select></div>`:`<p>${esc(doctorName(state.session.doctorId))}</p>`}
      <div class="schedule-grid">${week.map(date=>`<div class="day-cell"><small>${esc(calendarDate(date))}</small>${getSlots(date,selectedDoctor).slice(0,4).map(s=>`<div class="slot">${esc(s)} · ${esc(t("free"))}</div>`).join("")}${state.appointments.filter(a=>a.date===date&&a.doctorId===selectedDoctor&&a.status!=="cancelled").map(a=>`<div class="slot busy">${esc(a.time)} · ${esc(patientName(a.patientId))}</div>`).join("")}${!getSlots(date,selectedDoctor).length&&!state.appointments.some(a=>a.date===date&&a.doctorId===selectedDoctor&&a.status!=="cancelled")?`<small>${esc(t("noData"))}</small>`:""}</div>`).join("")}</div></section>`;
  }
  function financeView(standalone=false) {
    const total=state.payments.reduce((s,p)=>s+Number(p.amount),0);
    const today=state.payments.filter(p=>p.date===todayISO()).reduce((s,p)=>s+Number(p.amount),0);
    const month=state.payments.filter(p=>p.date.slice(0,7)===todayISO().slice(0,7)).reduce((s,p)=>s+Number(p.amount),0);
    const expenses=state.expenses.reduce((s,e)=>s+Number(e.amount),0);
    const unpaid=state.appointments.filter(a=>!a.paid&&a.status==="completed").length;
    return `${standalone?"":""}<div class="stats-grid">${statCard(t("allRevenue"),money(total),t("paid"))}${statCard(t("todayRevenue"),money(today),t("today"))}${statCard(t("monthlyRevenue"),money(month),t("monthly"))}${statCard(t("expense"),money(expenses),`${t("netRevenue")}: ${money(total-expenses)}`)}</div>
      <section class="panel"><div class="panel-head"><div><h2>${esc(t("paymentHistory"))}</h2><p>${esc(t("reports"))}</p></div><button class="btn btn-outline" data-action="export-payments">${esc(t("exportCsv"))}</button></div>
      <div class="table-wrap"><table><thead><tr><th>${esc(t("appointmentDate"))}</th><th>${esc(t("patient"))}</th><th>${esc(t("service"))}</th><th>${esc(t("payment"))}</th><th>${esc(t("paymentMethod"))}</th><th></th></tr></thead><tbody>${state.appointments.filter(a=>a.status==="completed").map(a=>`<tr><td>${dateText(a.date)}</td><td>${esc(patientName(a.patientId))}</td><td>${esc(serviceName(a.serviceId))}</td><td>${a.paid?money(a.price):esc(t("unpaid"))}</td><td>${esc(paymentMethodName(a.paymentMethod))}</td><td>${a.paid?"":`<button class="btn btn-light btn-sm" data-action="mark-paid" data-id="${esc(a.id)}">${esc(t("paid"))}</button>`}</td></tr>`).join("")}</tbody></table></div></section>
      <section class="panel"><div class="panel-head"><div><h2>${esc(t("expenseHistory"))}</h2><p>${esc(t("expense"))}: ${money(expenses)} · ${esc(t("unpaid"))}: ${unpaid}</p></div><button class="btn btn-primary" data-action="add-expense">${esc(t("addExpense"))}</button></div>
      <div class="table-wrap"><table><thead><tr><th>${esc(t("date"))}</th><th>${esc(t("description"))}</th><th>${esc(t("category"))}</th><th>${esc(t("price"))}</th><th></th></tr></thead><tbody>${state.expenses.slice().sort((a,b)=>b.date.localeCompare(a.date)).map(e=>`<tr><td>${dateText(e.date)}</td><td>${esc(localize(e.description))}</td><td>${esc(t(e.category))}</td><td>${money(e.amount)}</td><td><button class="btn btn-danger btn-sm" data-action="delete-expense" data-id="${esc(e.id)}">${esc(t("delete"))}</button></td></tr>`).join("")}</tbody></table></div></section>`;
  }
  function reviewsAdminView() {
    return `<section class="panel"><div class="panel-head"><div><h2>${esc(t("reviewsNav"))}</h2><p>${esc(t("publicReviews"))}</p></div><button class="btn btn-primary" data-action="add-review">${esc(t("addReview"))}</button></div>
    ${state.reviews.length?`<div class="table-wrap"><table><thead><tr><th>${esc(t("nameColumn"))}</th><th>${esc(t("rating"))}</th><th>${esc(t("comment"))}</th><th>${esc(t("date"))}</th><th>${esc(t("status"))}</th><th>${esc(t("actions"))}</th></tr></thead><tbody>${state.reviews.map(r=>`<tr><td>${esc(r.patientName)}</td><td>${"★".repeat(r.rating)}</td><td>${esc(r.text)}</td><td>${dateText(r.date)}</td><td><span class="badge ${r.published?"badge-published":"badge-inactive"}">${esc(r.published?t("published"):t("hidden"))}</span></td><td class="table-actions"><button class="btn btn-light btn-sm" data-action="toggle-review" data-id="${esc(r.id)}">${esc(r.published?t("hide"):t("publish"))}</button><button class="btn btn-danger btn-sm" data-action="delete-review" data-id="${esc(r.id)}">${esc(t("delete"))}</button></td></tr>`).join("")}</tbody></table></div>`:`<div class="empty">${esc(t("noReviewsYet"))}</div>`}</section>`;
  }
  function websiteView() {
    return `<section class="panel"><div class="panel-head"><div><h2>${esc(t("website"))}</h2><p>${esc(t("clinic"))}</p></div></div><form id="website-form">
      <div class="form-grid"><div class="field"><label>${esc(t("siteName"))}</label><input name="name" value="${esc(state.clinic.name)}" required></div>
      <div class="field"><label>${esc(t("phone"))}</label><input name="phone" value="${esc(state.clinic.phone)}"></div>
      <div class="field"><label>${esc(t("email"))}</label><input name="email" value="${esc(state.clinic.email)}"></div>
      <div class="field"><label>${esc(t("addressLabel"))}</label><input name="address" value="${esc(localize(state.clinic.address))}"></div>
      <div class="field"><label>${esc(t("workHours"))}</label><input name="hours" value="${esc(localize(state.clinic.hours))}"></div>
      <div class="field"><label>${esc(t("logo"))}</label><input name="logo" type="url" value="${esc(state.clinic.logo||"")}"><input name="logoFile" type="file" accept="image/*"><input name="logoData" type="hidden" value="${esc(state.clinic.logoData||"")}"><input name="logoKey" type="hidden" value="${esc(state.clinic.logoKey||"")}"></div>
      <div class="field wide"><label>${esc(t("heroImage"))}</label><input name="heroImage" type="url" value="${esc(state.clinic.heroImage||IMG.hero)}"><input name="heroImageFile" type="file" accept="image/*" capture="environment"><input name="heroImageData" type="hidden" value="${esc(state.clinic.heroImageData||"")}"><input name="heroImageKey" type="hidden" value="${esc(state.clinic.heroImageKey||"")}"></div>
      <div class="field wide"><label>${esc(t("heroTextLabel"))}</label><textarea name="hero">${esc(localize(state.clinic.hero))}</textarea></div>
      <div class="field wide"><label>${esc(t("social"))}</label><input name="social" value="${esc(state.clinic.social||"")}"></div>
      <div class="field wide"><label>${esc(t("galleryLabel"))}</label><textarea name="gallery">${esc(state.clinic.gallery.join(", "))}</textarea></div>
      </div><button class="btn btn-primary">${esc(t("save"))}</button></form></section>`;
  }
  function employeesView() {
    const all=[...state.employees.filter(e=>e.role!=="patient"),...state.employees.filter(e=>e.role==="patient")];
    return `<section class="panel"><div class="panel-head"><div><h2>${esc(t("employeesTitle"))}</h2><p>${all.length}</p></div><button class="btn btn-primary" data-action="add-employee">${esc(t("add"))}</button></div>
      <div class="filter-row"><input class="input" type="search" data-filter="employee-search" placeholder="${esc(t("search"))}"><select class="select-control" data-filter="employee-role"><option value="">${esc(t("allRoles"))}</option>${Object.keys(ROLE_NAMES).map(r=>`<option value="${r}">${esc(roleLabel(r))}</option>`).join("")}</select></div>
      <div class="table-wrap"><table><thead><tr><th>${esc(t("nameColumn"))}</th><th>${esc(t("username"))}</th><th>${esc(t("role"))}</th><th>${esc(t("status"))}</th><th>${esc(t("created"))}</th><th>${esc(t("actions"))}</th></tr></thead><tbody>${all.map(e=>`<tr><td>${esc(e.name)}</td><td>${esc(e.email)}</td><td>${esc(roleLabel(e.role))}</td><td><span class="badge ${e.active?"badge-active":"badge-inactive"}">${esc(e.active?t("active"):t("inactive"))}</span></td><td>${dateText(e.createdAt)}</td><td class="table-actions"><button class="btn btn-outline btn-sm" data-action="edit-employee" data-id="${esc(e.id)}">${esc(t("edit"))}</button>${!DEMO_USERS.some(d=>d.email===e.email)?`<button class="btn btn-danger btn-sm" data-action="delete-employee" data-id="${esc(e.id)}">${esc(t("delete"))}</button>`:""}</td></tr>`).join("")}</tbody></table></div>
      <div class="demo-notice" style="margin-top:15px">${esc(t("demoWarning"))}</div></section>`;
  }
  function settingsView() {
    return `<div class="admin-grid-2"><section class="panel"><div class="panel-head"><h2>${esc(t("settings"))}</h2></div><div class="field"><label>${esc(t("language"))}</label>${langSelect()}</div>
      <div class="field"><label>${esc(t("theme"))}</label><select class="select-control" data-action="theme"><option value="light" ${state.theme==="light"?"selected":""}>${esc(t("light"))}</option><option value="dark" ${state.theme==="dark"?"selected":""}>${esc(t("dark"))}</option></select></div>
      <div class="field"><label>${esc(t("scheduleNav"))}</label><p>${esc(t("workdays"))}: ${state.schedule.days.join(", ")} · ${state.schedule.start}–${state.schedule.end} · ${state.schedule.slotMinutes} ${esc(t("durationMin"))}</p><button class="btn btn-outline" data-action="schedule-settings">${esc(t("edit"))}</button></div>
      <div class="role-card"><strong>${esc(t("demoMode"))}</strong><br>${esc(t("demoWarning"))}</div></section>
      <section class="panel"><div class="panel-head"><h2>${esc(t("system"))}</h2></div><p>${esc(t("export"))} / ${esc(t("import"))}</p><div class="table-actions"><button class="btn btn-primary" data-action="export-data">${esc(t("export"))}</button><label class="btn btn-outline">${esc(t("import"))}<input type="file" accept="application/json" data-action="import-data" hidden></label></div>
      <p style="margin-top:15px"><button class="btn btn-outline" data-action="reset-demo">${esc(t("demoMode"))}: ${esc(t("update"))}</button></p></section></div>`;
  }
  function adminView() {
    if(!state.session) return loginPage();
    const role=state.session.role;
    if(!ROUTE_ACCESS[state.adminView]?.includes(role)) {
      state.adminView=role==="patient"?"dashboard":"dashboard";
      if(!ROUTE_ACCESS.dashboard.includes(role)) return publicAccountPage();
    }
    document.body.classList.toggle("theme-dark",state.theme==="dark");
    const views={dashboard:dashboardView,appointments:appointmentView,patients:patientAdminView,doctors:doctorAdminView,
      services:serviceAdminView,schedule:scheduleView,finance:financeView,reviews:reviewsAdminView,
      website:websiteView,employees:employeesView,settings:settingsView};
    return adminShell((views[state.adminView]||dashboardView)());
  }
  function render() {
    document.documentElement.lang=state.lang==="uzc"?"uz":state.lang;
    document.body.classList.toggle("theme-dark",state.theme==="dark");
    const route=location.hash.slice(1).split("?")[0]||"home";
    if(route==="admin"&&state.session?.role==="patient") { location.hash="account"; app.innerHTML=publicAccountPage(); }
    else if(route==="admin") { app.innerHTML=adminView(); }
    else if(route==="login") app.innerHTML=state.session?.role==="patient"?publicAccountPage():loginPage();
    else if(route==="services"||route==="doctors") app.innerHTML=catalogPage(route);
    else if(route==="booking") { app.innerHTML=homePage(); bookingModal(); }
    else if(route==="account") app.innerHTML=state.session?.role==="patient"?publicAccountPage():loginPage();
    else app.innerHTML=homePage();
    const nav=document.querySelector(".nav");
    if(nav) nav.querySelectorAll("a").forEach(a=>a.classList.toggle("active",a.dataset.route===route));
    document.title=`${state.clinic.name} — ${t("clinic")}`;
  }
  function routeAdmin(view) {
    if(!state.session) { location.hash="admin"; return; }
    if(!ROUTE_ACCESS[view]?.includes(state.session.role)) { notify(t("noAccess")); return; }
    state.adminView=view; render(); document.querySelector("#sidebar")?.classList.remove("open");
  }
  function login(email,password) {
    let user=[...DEMO_USERS,...state.employees,...(state.patientAccounts||[])].find(u=>u.email.toLowerCase()===email.toLowerCase()&&u.password===password&&u.active!==false);
    if(!user) return false;
    state.session={id:user.id||uid(),email:user.email,role:user.role,name:user.name,patientId:user.patientId,doctorId:user.doctorId};
    state.adminView=user.role==="patient"?"dashboard":"dashboard";
    persist();
    location.hash=user.role==="patient"?"account":"admin";
    return true;
  }
  function logout() { state.session=null; persist(); location.hash="home"; render(); }
  function addPatientFromForm(data) {
    let p=state.patients.find(x=>x.phone===data.phone);
    if(p) { p.name=data.name; if(data.email)p.email=data.email; }
    else { p={id:uid(),name:data.name,phone:data.phone,email:data.email||"",birthDate:"",notes:""}; state.patients.push(p); }
    return p;
  }
  function addAppointment(data) {
    const patient=addPatientFromForm(data);
    const duplicate=state.appointments.some(a=>a.date===data.date&&a.time===data.time&&a.doctorId===data.doctorId&&a.status!=="cancelled");
    if(duplicate) { notify(t("noSlots")); return false; }
    const service=getById(state.services,data.serviceId);
    state.appointments.push({id:uid(),patientId:patient.id,doctorId:data.doctorId,serviceId:data.serviceId,date:data.date,time:data.time,status:"new",comment:data.comment||"",adminNote:"",paid:false,price:service?.price||0,paymentMethod:""});
    persist(); return true;
  }

  function showRecordForm(type,id) {
    const record=id?getById(type==="patient"?"patients":type==="doctor"?"doctors":type==="service"?"services":"employees",id):null;
    const editing=!!record;
    const titles={
      doctor:editing?"editDoctor":"addDoctor",service:editing?"editService":"addService",
      employee:editing?"editEmployee":"addEmployee",patient:editing?"editPatient":"addPatient"
    };
    const title=t(titles[type]);
    let fields="";
    const field=(label,name,value="",kind="text",required=false,wide=false)=>`<div class="field ${wide?"wide":""}"><label>${esc(label)}${required?" *":""}</label>${kind==="textarea"?`<textarea name="${name}" ${required?"required":""}>${esc(value)}</textarea>`:`<input name="${name}" type="${kind}" value="${esc(value)}" ${required?"required":""}>`}</div>`;
    if(type==="patient") fields=field(t("name"),"name",record?.name,"text",true)+field(t("phone"),"phone",record?.phone,"tel",true)+field(t("email"),"email",record?.email,"email")+field(t("dateOfBirth"),"birthDate",record?.birthDate,"date")+field(t("notes"),"notes",record?.notes,"textarea",false,true);
    const photoFields=`<div class="field wide"><label>${esc(t("uploadImage"))}</label><input name="image" type="url" placeholder="https://…" value="${esc(record?.image||"")}"><input name="imageFile" type="file" accept="image/*" capture="environment"><input name="imageData" type="hidden" value="${esc(record?.imageData||"")}"><input name="imageKey" type="hidden" value="${esc(record?.imageKey||"")}"><small>${esc(t("imageUploadHint"))}</small></div>`;
    const ruLabel=state.lang==="uz"?"Ruscha":"Русский",uzLabel=state.lang==="uz"?"O‘zbekcha (lotin)":"Узбекский (латиница)";
    if(type==="doctor") fields=field(t("name"),"name",record?.name,"text",true)+field(`${t("specialty")} · ${ruLabel}`,"specialty_ru",record?.specialty?.ru||"","text",true)+field(`${t("specialty")} · ${uzLabel}`,"specialty_uz",record?.specialty?.uz||"","text",true)+field(t("experience"),"experience",record?.experience||0,"number",true)+field(t("schedule"),"schedule",record?doctorSchedule(record.schedule):doctorSchedule("Mon–Sat, 09:00–18:00"))+photoFields+field(`${t("bio")} · ${ruLabel}`,"bio_ru",record?.bio?.ru||"","textarea",false,true)+field(`${t("bio")} · ${uzLabel}`,"bio_uz",record?.bio?.uz||"","textarea",false,true)+`<div class="field"><label class="checkbox"><input name="available" type="checkbox" ${record?.available!==false?"checked":""}> ${esc(t("available"))}</label></div>`;
    if(type==="service") {
      const v=record?.name||{},d=record?.description||{};
      fields=`      <div class="field wide"><label>${esc(t("name"))} · RU</label><input name="name_ru" value="${esc(v.ru||"")}" required></div>
      <div class="field wide"><label>${esc(t("name"))} · UZ (Latin)</label><input name="name_uz" value="${esc(v.uz||"")}" required></div>
      <div class="field"><label>${esc(t("price"))}</label><input name="price" type="number" min="0" value="${record?.price||0}" required></div><div class="field"><label>${esc(t("duration"))} (${esc(t("durationMin"))})</label><input name="duration" type="number" min="5" value="${record?.duration||30}" required></div>
      ${["ru","uz"].map(l=>`<div class="field wide"><label>${esc(t("comment"))} · ${l==="uz"?"UZ (Latin)":"RU"}</label><textarea name="desc_${l}">${esc(d[l]||"")}</textarea></div>`).join("")}
      ${photoFields}<div class="field"><label class="checkbox"><input name="published" type="checkbox" ${record?.published!==false?"checked":""}> ${esc(t("published"))}</label></div>`;
    }
    if(type==="employee") fields=field(t("name"),"name",record?.name,"text",true)+field(t("email"),"email",record?.email,"email",true)+field(t("password"),"password",record?.password,"text",true)+`<div class="field"><label>${esc(t("role"))}</label><select name="role">${["superadmin","admin","registrar","doctor","accountant","patient"].map(r=>`<option value="${r}" ${record?.role===r?"selected":""}>${esc(roleLabel(r))}</option>`).join("")}</select></div><div class="field"><label>${esc(t("selectedDoctor"))}</label><select name="doctorId"><option value="">—</option>${state.doctors.map(d=>`<option value="${esc(d.id)}" ${record?.doctorId===d.id?"selected":""}>${esc(d.name)}</option>`).join("")}</select></div><div class="field"><label>${esc(t("active"))}</label><select name="active"><option value="true" ${record?.active!==false?"selected":""}>${esc(t("active"))}</option><option value="false" ${record?.active===false?"selected":""}>${esc(t("inactive"))}</option></select></div>`;
    showModal(`<div class="modal-inner"><div class="modal-head"><h2 id="modal-title">${esc(title)}</h2><button class="close-button" data-action="close-modal">×</button></div><form id="record-form" data-type="${type}" data-id="${esc(id||"")}"><div class="form-grid">${fields}</div><div class="modal-actions"><button type="button" class="btn btn-outline" data-action="close-modal">${esc(t("cancel"))}</button><button class="btn btn-primary">${esc(t("save"))}</button></div></form></div>`);
  }
  function saveRecord(form) {
    const type=form.dataset.type,id=form.dataset.id,data=Object.fromEntries(new FormData(form).entries());
    const old=id?getById(type==="patient"?"patients":type==="doctor"?"doctors":type==="service"?"services":"employees",id):null;
    if(type==="patient") {
      const p=old||{id:uid(),name:"",phone:"",email:"",birthDate:"",notes:""};
      Object.assign(p,{name:data.name,phone:data.phone,email:data.email,birthDate:data.birthDate,notes:data.notes});
      if(!old) state.patients.push(p);
    } else if(type==="doctor") {
      const d=old||{id:uid()}; Object.assign(d,{name:data.name,specialty:{ru:data.specialty_ru,en:data.specialty_uz,uz:data.specialty_uz,uzc:data.specialty_uz},experience:Number(data.experience),schedule:{ru:state.lang==="ru"?data.schedule:old?.schedule?.ru||"Пн–Сб, 09:00–18:00",uz:state.lang==="uz"?data.schedule:old?.schedule?.uz||"Du–Sh, 09:00–18:00"},bio:{ru:data.bio_ru,en:data.bio_uz,uz:data.bio_uz,uzc:data.bio_uz},available:form.elements.available.checked,imageData:data.imageData||old?.imageData,imageKey:data.imageKey||old?.imageKey,image:data.image||old?.image||IMG.doctor});
      if(!old) state.doctors.push(d);
    } else if(type==="service") {
      const s=old||{id:uid()}; Object.assign(s,{name:{ru:data.name_ru,en:data.name_uz,uz:data.name_uz,uzc:data.name_uz},description:{ru:data.desc_ru,en:data.desc_uz,uz:data.desc_uz,uzc:data.desc_uz},price:Number(data.price),duration:Number(data.duration),imageData:data.imageData||old?.imageData,imageKey:data.imageKey||old?.imageKey,image:data.image||old?.image||IMG.service,published:form.elements.published.checked});
      if(!old) state.services.push(s);
    } else if(type==="employee") {
      const e=old||{id:uid(),createdAt:todayISO()}; Object.assign(e,{name:data.name,email:data.email,password:data.password,role:data.role,doctorId:data.doctorId||undefined,active:data.active==="true"});
      if(!old) state.employees.push(e);
    }
    persist(); modal.close(); render(); notify(t("saved"));
  }
  function showSimpleForm(title,fields,onSave) {
    showModal(`<div class="modal-inner"><div class="modal-head"><h2 id="modal-title">${esc(title)}</h2><button class="close-button" data-action="close-modal">×</button></div><form id="simple-form"><div class="form-grid">${fields}</div><div class="modal-actions"><button type="button" class="btn btn-outline" data-action="close-modal">${esc(t("cancel"))}</button><button class="btn btn-primary">${esc(t("save"))}</button></div></form></div>`);
    document.querySelector("#simple-form").addEventListener("submit",e=>{e.preventDefault();onSave(Object.fromEntries(new FormData(e.currentTarget).entries()),e.currentTarget);});
  }
  function openScheduleSettings() {
    const days=state.schedule.days;
    showSimpleForm(t("scheduleNav"),`<div class="field"><label>${esc(t("workdays"))} (1=${state.lang==="uz"?"Du":"Пн"}, 0=${state.lang==="uz"?"Yak":"Вс"})</label><input name="days" value="${days.join(",")}" required></div>
      <div class="field"><label>${esc(t("startTime"))}</label><input type="time" name="start" value="${esc(state.schedule.start)}"></div>
      <div class="field"><label>${esc(t("endTime"))}</label><input type="time" name="end" value="${esc(state.schedule.end)}"></div>
      <div class="field"><label>${esc(t("duration"))} (${esc(t("durationMin"))})</label><input type="number" name="slotMinutes" value="${state.schedule.slotMinutes}" min="15" step="15"></div>
      <div class="field wide"><label>${esc(t("closedDates"))} (${esc(t("dateFormat"))}, comma separated)</label><input name="closedDates" value="${esc(state.schedule.closedDates.join(", "))}"></div>`,
      data=>{state.schedule={...state.schedule,days:data.days.split(",").map(x=>Number(x.trim())).filter(x=>x>=0&&x<=6),start:data.start,end:data.end,slotMinutes:Number(data.slotMinutes),closedDates:data.closedDates.split(",").map(x=>x.trim()).filter(Boolean)};persist();render();notify(t("saved"));});
  }
  function exportFile(name,data,type="application/json") {
    const blob=new Blob([data],{type}),url=URL.createObjectURL(blob),a=document.createElement("a");
    a.href=url;a.download=name;a.click();URL.revokeObjectURL(url);
  }
  function exportPayments() {
    const rows=[["date","type","description","amount","payment method"],
      ...state.appointments.filter(a=>a.status==="completed").map(a=>[a.date,"income",`${patientName(a.patientId)} · ${serviceName(a.serviceId)}`,a.price,a.paymentMethod||""]),
      ...state.expenses.map(e=>[e.date,"expense",localize(e.description),-Number(e.amount),e.category])];
    exportFile("dental-clinic-payments.csv",rows.map(r=>r.map(x=>`"${String(x).replaceAll('"','""')}"`).join(",")).join("\n"),"text/csv");
  }
  function filterAppointments() {
    let rows=state.appointments.slice();
    if(state.session.role==="doctor") rows=rows.filter(a=>a.doctorId===state.session.doctorId);
    const q=document.querySelector('[data-filter="appointments-search"]')?.value.toLowerCase()||"";
    const date=document.querySelector('[data-filter="appointment-date"]')?.value||"";
    const doctor=document.querySelector('[data-filter="appointment-doctor"]')?.value||"";
    const service=document.querySelector('[data-filter="appointment-service"]')?.value||"";
    const status=document.querySelector('[data-filter="appointment-status"]')?.value||"";
    rows=rows.filter(a=>(!q||`${patientName(a.patientId)} ${doctorName(a.doctorId)} ${serviceName(a.serviceId)}`.toLowerCase().includes(q))&&(!date||a.date===date)&&(!doctor||a.doctorId===doctor)&&(!service||a.serviceId===service)&&(!status||a.status===status));
    document.querySelector("#appointments-table").innerHTML=appointmentTable(rows);
  }
  function handleAction(action,el) {
    const id=el.dataset.id;
    if(action==="menu") document.querySelector("#public-nav")?.classList.toggle("open");
    if(action==="language") setLang(el.value);
    if(action==="booking") bookingModal();
    if(action==="patient-register") patientRegisterModal();
    if(action==="book-service") bookingModal({serviceId:id});
    if(action==="book-doctor") bookingModal({doctorId:id});
    if(action==="toggle-favorite"&&state.session?.role==="patient") {
      state.favoritesByPatient=state.favoritesByPatient||{};
      const current=patientFavorites();
      state.favoritesByPatient[state.session.patientId]=current.includes(id)?current.filter(x=>x!==id):[...current,id];
      persist();render();
    }
    if(action==="close-modal") modal.close();
    if(action==="logout") logout();
    if(action==="sidebar") document.querySelector("#sidebar")?.classList.toggle("open");
    if(action==="demo-list") document.querySelector("#demo-list")?.classList.toggle("open");
    if(action==="toggle-password") { const input=document.querySelector('[name="password"]'); if(input) input.type=input.type==="password"?"text":"password"; }
    if(action==="fill-demo") { const form=document.querySelector("#login-form"); form.elements.username.value=el.dataset.email; form.elements.password.value=DEMO_USERS.find(x=>x.email===el.dataset.email)?.password||state.employees.find(x=>x.email===el.dataset.email)?.password||"";document.querySelector("#demo-list")?.classList.remove("open"); }
    if(action==="confirm") { const a=getById(state.appointments,id); if(a){a.status="confirmed";persist();render();notify(t("saved"));} }
    if(action==="arrived") { const a=getById(state.appointments,id);if(a){a.status="arrived";persist();render();} }
    if(action==="complete") { const a=getById(state.appointments,id);if(a){a.status="completed";a.paid=true;if(!state.payments.some(p=>p.appointmentId===a.id))state.payments.push({id:uid(),appointmentId:a.id,amount:a.price,date:todayISO(),method:a.paymentMethod||"Cash"});persist();render();notify(t("saved"));} }
    if(action==="cancel-appointment"||action==="patient-cancel") { const a=getById(state.appointments,id);if(a){a.status="cancelled";persist();render();notify(t("saved"));} }
    if(action==="move") { const a=getById(state.appointments,id);if(a) showSimpleForm(t("reschedule"),`<div class="field"><label>${esc(t("date"))}</label><input type="date" name="date" min="${todayISO()}" value="${esc(a.date)}" required></div><div class="field"><label>${esc(t("time"))}</label><input type="time" name="time" value="${esc(a.time)}" required></div>`,d=>{if(state.appointments.some(x=>x.id!==a.id&&x.doctorId===a.doctorId&&x.date===d.date&&x.time===d.time&&x.status!=="cancelled")){notify(t("noSlots"));return;}a.date=d.date;a.time=d.time;persist();modal.close();render();});}
    if(action==="appointment-note"||action==="doctor-note") { const a=getById(state.appointments,id);if(a) showSimpleForm(action==="doctor-note"?t("doctorNote"):t("adminNote"),`<div class="field wide"><label>${esc(t("notes"))}</label><textarea name="note">${esc(action==="doctor-note"?a.doctorNote||"":a.adminNote||"")}</textarea></div>`,d=>{    if(action==="doctor-note")a.doctorNote=d.note;else a.adminNote=d.note;persist();modal.close();notify(t("saved"));});}
    if(action==="add-patient") showRecordForm("patient");
    if(action==="edit-patient") showRecordForm("patient",id);
    if(action==="delete-patient") { if(confirm(t("confirmDelete"))){state.patients=state.patients.filter(p=>p.id!==id);persist();render();notify(t("deleted"));} }
    if(action==="patient-history") { const rows=state.appointments.filter(a=>a.patientId===id);showModal(`<div class="modal-inner"><div class="modal-head"><h2 id="modal-title">${esc(t("history"))}: ${esc(patientName(id))}</h2><button class="close-button" data-action="close-modal">×</button></div>${appointmentTable(rows)}</div>`); }
    if(action==="add-doctor") showRecordForm("doctor");
    if(action==="edit-doctor") showRecordForm("doctor",id);
    if(action==="delete-doctor") { if(confirm(t("confirmDelete"))){state.doctors=state.doctors.filter(d=>d.id!==id);persist();render();notify(t("deleted"));} }
    if(action==="add-service") showRecordForm("service");
    if(action==="edit-service") showRecordForm("service",id);
    if(action==="delete-service") { if(confirm(t("confirmDelete"))){state.services=state.services.filter(d=>d.id!==id);persist();render();notify(t("deleted"));} }
    if(action==="schedule-settings") openScheduleSettings();
    if(action==="schedule-doctor") { state.scheduleDoctor=el.value;render(); }
    if(action==="toggle-review") { const r=getById(state.reviews,id);if(r){r.published=!r.published;persist();render();} }
    if(action==="delete-review") {if(confirm(t("confirmDelete"))){state.reviews=state.reviews.filter(r=>r.id!==id);persist();render();}}
    if(action==="add-review"||action==="review-form") {
      const patient=state.session?.role==="patient"?getById(state.patients,state.session.patientId):null;
      showSimpleForm(t("writeReview"),`<div class="field"><label>${esc(t("name"))}</label><input name="name" value="${esc(patient?.name||"")}" required></div><div class="field"><label>${esc(t("ratingSelect"))}</label><select name="rating"><option>5</option><option>4</option><option>3</option><option>2</option><option>1</option></select></div><div class="field wide"><label>${esc(t("comment"))}</label><textarea name="text" required></textarea></div>`,d=>{state.reviews.unshift({id:uid(),patientName:d.name,rating:Number(d.rating),text:d.text,date:todayISO(),published:state.session?.role==="superadmin"||state.session?.role==="admin"});persist();modal.close();render();notify(state.session?.role==="admin"?t("saved"):t("thanksReview"));});
    }
    if(action==="add-employee") showRecordForm("employee");
    if(action==="edit-employee") showRecordForm("employee",id);
    if(action==="delete-employee") { if(confirm(t("confirmDelete"))){state.employees=state.employees.filter(e=>e.id!==id);persist();render();} }
    if(action==="theme") {state.theme=el.value;persist();document.body.classList.toggle("theme-dark",state.theme==="dark");notify(t("themeSaved"));}
    if(action==="export-data") exportFile("dental-clinic-demo.json",JSON.stringify(state,null,2));
    if(action==="export-payments") exportPayments();
    if(action==="add-expense") {
      showSimpleForm(t("addExpense"),`<div class="field"><label>${esc(t("date"))}</label><input name="date" type="date" value="${todayISO()}" required></div>
        <div class="field"><label>${esc(t("expenseCategory"))}</label><select name="category">${["supplies","rent","maintenance","utilities"].map(c=>`<option value="${c}">${esc(t(c))}</option>`).join("")}</select></div>
        <div class="field wide"><label>${esc(t("description"))} · Русский</label><input name="description_ru" required></div>
        <div class="field wide"><label>${esc(t("description"))} · O‘zbekcha (lotin)</label><input name="description_uz" required></div>
        <div class="field"><label>${esc(t("price"))}</label><input name="amount" type="number" min="1" required></div>`,
        data=>{state.expenses.push({id:uid(),date:data.date,description:{ru:data.description_ru,uz:data.description_uz},category:data.category,amount:Number(data.amount)});persist();modal.close();render();notify(t("saved"));});
    }
    if(action==="delete-expense") { if(confirm(t("confirmDelete"))){state.expenses=state.expenses.filter(e=>e.id!==id);persist();render();} }
    if(action==="mark-paid") { const a=getById(state.appointments,id);if(a){a.paid=true;a.paymentMethod=a.paymentMethod||"Cash";state.payments.push({id:uid(),appointmentId:a.id,amount:a.price,date:todayISO(),method:a.paymentMethod});persist();render();} }
    if(action==="reset-demo") { if(confirm(t("confirmDelete"))){const seed=makeSeed();seed.lang=state.lang;seed.theme=state.theme;seed.session=state.session;state=seed;persist();render();} }
  }

  document.addEventListener("click",event=>{
    const route=event.target.closest("[data-route]");
    if(route){event.preventDefault();const destination=route.dataset.route;const [target,anchor]=destination.split("#");location.hash=target;if(anchor)setTimeout(()=>document.getElementById(anchor)?.scrollIntoView({behavior:"smooth"}),80);document.querySelector("#public-nav")?.classList.remove("open");return;}
    const admin=event.target.closest("[data-admin]");
    if(admin){routeAdmin(admin.dataset.admin);return;}
    const action=event.target.closest("[data-action]");
    if(action&&!["language","theme","schedule-doctor","import-data"].includes(action.dataset.action)) handleAction(action.dataset.action,action);
  });
  document.addEventListener("change",event=>{
    const el=event.target;
    if(el.matches('[data-action="language"]')) {setLang(el.value);return;}
    if(el.matches('[data-action="theme"]')) {handleAction("theme",el);return;}
    if(el.matches('[data-action="schedule-doctor"]')) {handleAction("schedule-doctor",el);return;}
    if(el.matches('[data-action="import-data"]')) {
      const file=el.files?.[0];if(!file)return;const reader=new FileReader();
      reader.onload=()=>{try{const data=JSON.parse(reader.result);if(!Array.isArray(data.appointments)||!Array.isArray(data.patients)||!Array.isArray(data.services))throw new Error("Invalid Dental Clinic backup.");state={...makeSeed(),...data,session:state.session};persist();render();notify(t("saved"));}catch(error){console.error(error);notify(t("importError"));}};
      reader.onerror=()=>notify(t("fileReadError"));reader.readAsText(file);return;
    }
    if(el.matches('input[name="image"],input[name="logo"],input[name="heroImage"]')) {
      const prefix=el.name==="heroImage"?"heroImage":el.name;
      if(el.form.elements[`${prefix}Data`]) el.form.elements[`${prefix}Data`].value="";
      if(el.form.elements[`${prefix}Key`]) el.form.elements[`${prefix}Key`].value="";
    }
    if(el.matches('input[name="imageFile"],input[name="logoFile"],input[name="heroImageFile"]')&&el.files?.[0]) {
      const file=el.files[0];
      if(!file.type.startsWith("image/")) { notify(t("invalidImage"));el.value="";return; }
      const prefix=el.name==="logoFile"?"logo":el.name==="heroImageFile"?"heroImage":"image";
      const reader=new FileReader();
      reader.onload=async()=>{
        try {
          const image=new Image();
          image.onload=async()=>{
            try {
              const scale=Math.min(1,1200/Math.max(image.width,image.height));
              const canvas=document.createElement("canvas");
              canvas.width=Math.max(1,Math.round(image.width*scale));canvas.height=Math.max(1,Math.round(image.height*scale));
              const context=canvas.getContext("2d");
              if(!context) throw new Error("Canvas is unavailable.");
              context.drawImage(image,0,0,canvas.width,canvas.height);
              const data=canvas.toDataURL("image/jpeg",.82);
              const stored=await saveImage(data);
              el.form.elements[`${prefix}Data`].value=stored.imageData;
              el.form.elements[`${prefix}Key`].value=stored.imageKey;
              el.form.elements[prefix].value="";
              notify(t("dataSaved"));
            } catch(error) { console.error("Could not store uploaded image:",error);notify(t("imageSaveError")); }
          };
          image.onerror=()=>notify(t("imageProcessError"));
          image.src=String(reader.result);
        } catch(error) { console.error("Could not store uploaded image:",error);notify(t("imageSaveError")); }
      };
      reader.onerror=()=>notify(t("imageReadError"));
      reader.readAsDataURL(file);
      return;
    }
    if(el.closest("#booking-form")&&(el.name==="date"||el.name==="doctorId")) updateTimeOptions(el.form);
  });
  document.addEventListener("input",event=>{
    const el=event.target,filter=el.dataset.filter;
    if(filter==="appointments-search"||filter==="appointment-date"||filter==="appointment-doctor"||filter==="appointment-service"||filter==="appointment-status") filterAppointments();
    if(filter==="patient-search") {
      const q=el.value.toLowerCase(),doctorView=state.session.role==="doctor";
      const doctorPatientIds=new Set(state.appointments.filter(a=>a.doctorId===state.session.doctorId).map(a=>a.patientId));
      const rows=state.patients.filter(p=>(!doctorView||doctorPatientIds.has(p.id))&&`${p.name} ${p.phone} ${p.email}`.toLowerCase().includes(q));
      document.querySelector("#patient-table").innerHTML=patientTable(rows,doctorView?"doctor":"admin");
    }
    if(filter==="employee-search"||filter==="employee-role") {
      const q=document.querySelector('[data-filter="employee-search"]')?.value.toLowerCase()||"",role=document.querySelector('[data-filter="employee-role"]')?.value||"";
      const rows=state.employees.filter(e=>(!q||`${e.name} ${e.email}`.toLowerCase().includes(q))&&(!role||e.role===role));
      const body=document.querySelector(".panel tbody"); if(body) body.innerHTML=rows.map(e=>`<tr><td>${esc(e.name)}</td><td>${esc(e.email)}</td><td>${esc(roleLabel(e.role))}</td><td>${esc(e.active?t("active"):t("inactive"))}</td><td>${dateText(e.createdAt)}</td><td><button class="btn btn-outline btn-sm" data-action="edit-employee" data-id="${esc(e.id)}">${esc(t("edit"))}</button></td></tr>`).join("");
    }
    if(filter==="services"||filter==="doctors") {
      const q=el.value.toLowerCase(),isDoctor=filter==="doctors";
      const list=isDoctor?state.doctors.filter(d=>`${d.name} ${localize(d.specialty)}`.toLowerCase().includes(q)):state.services.filter(s=>`${localize(s.name)} ${localize(s.description)}`.toLowerCase().includes(q));
      document.querySelector(`#${filter}-list`).innerHTML=list.map(isDoctor?doctorCard:serviceCard).join("");
      document.querySelector(`#empty-${filter}`).hidden=list.length>0;
    }
  });
  document.addEventListener("submit",event=>{
    const form=event.target;
    if(form.id==="patient-register-form") {
      event.preventDefault();
      const data=Object.fromEntries(new FormData(form).entries()),email=data.email.trim().toLowerCase();
      if([...DEMO_USERS,...state.employees,...(state.patientAccounts||[])].some(u=>u.email.toLowerCase()===email)) {
        document.querySelector("#register-error").textContent=state.lang==="uz"?"Bu elektron pochta allaqachon ro‘yxatdan o‘tgan.":"Этот адрес электронной почты уже зарегистрирован.";
        return;
      }
      const phoneOwner=state.patients.find(p=>p.phone===data.phone);
      if(phoneOwner&&phoneOwner.email.toLowerCase()!==email) {
        document.querySelector("#register-error").textContent=t("phoneUsed");
        return;
      }
      const patient=addPatientFromForm({...data,email});
      patient.birthDate=data.birthDate||"";
      state.patientAccounts=state.patientAccounts||[];
      state.patientAccounts.push({id:uid(),email,password:data.password,role:"patient",name:patient.name,patientId:patient.id,active:true,createdAt:todayISO()});
      persist();
      modal.close();
      login(email,data.password);
      render();
      notify(t("registrationSuccess"));
      return;
    }
    if(form.id==="login-form") {
      event.preventDefault();
      if(!login(form.elements.username.value.trim(),form.elements.password.value)) document.querySelector("#login-error").textContent=t("invalidLogin");
      else render();
    }
    if(form.id==="booking-form") {
      event.preventDefault();const data=Object.fromEntries(new FormData(form).entries());
      if(!addAppointment(data))return;modal.close();location.hash=state.session?.role==="patient"?"account":"home";render();notify(t("bookingSuccess"));
    }
    if(form.id==="record-form") {event.preventDefault();saveRecord(form);}
    if(form.id==="profile-form") {
      event.preventDefault();const p=getById(state.patients,state.session.patientId);Object.assign(p,Object.fromEntries(new FormData(form).entries()));persist();render();notify(t("saved"));
    }
    if(form.id==="website-form") {
      event.preventDefault();const data=Object.fromEntries(new FormData(form).entries());Object.assign(state.clinic,{...data,address:{...(typeof state.clinic.address==="object"?state.clinic.address:{}),[state.lang]:data.address},hours:{...(typeof state.clinic.hours==="object"?state.clinic.hours:{}),[state.lang]:data.hours},hero:{...(typeof state.clinic.hero==="object"?state.clinic.hero:{}),[state.lang]:data.hero},gallery:data.gallery.split(",").map(x=>x.trim()).filter(Boolean)});persist();render();notify(t("siteSaved"));
    }
    if(form.id==="simple-form") event.preventDefault();
  });
  window.addEventListener("hashchange",render);
  window.addEventListener("storage",event=>{if(event.key==="dentalClinicDemo"){state=load();render();}});
  render();
})();
