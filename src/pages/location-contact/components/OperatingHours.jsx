import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';

const OperatingHours = () => {
  const [currentLanguage, setCurrentLanguage] = useState('fr');
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const savedLanguage = localStorage.getItem('cafe-language') || 'fr';
    setCurrentLanguage(savedLanguage);

    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 60000); // Update every minute

    return () => clearInterval(timer);
  }, []);

  const hoursLabels = {
    fr: {
      title: "Heures d\'Ouverture",
      currentStatus: "Statut Actuel",
      open: "Ouvert",
      closed: "Fermé",
      opensAt: "Ouvre à",
      closesAt: "Ferme à",
      specialHours: "Heures Spéciales",
      holidays: "Jours Fériés",
      note: "Note"
    },
    ar: {
      title: "ساعات العمل",
      currentStatus: "الحالة الحالية",
      open: "مفتوح",
      closed: "مغلق",
      opensAt: "يفتح في",
      closesAt: "يغلق في",
      specialHours: "ساعات خاصة",
      holidays: "العطل",
      note: "ملاحظة"
    },
    en: {
      title: "Opening Hours",
      currentStatus: "Current Status",
      open: "Open",
      closed: "Closed",
      opensAt: "Opens at",
      closesAt: "Closes at",
      specialHours: "Special Hours",
      holidays: "Holidays",
      note: "Note"
    }
  };

  const weekDays = {
    fr: ['Dimanche', 'Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi'],
    ar: ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'],
    en: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
  };

  const operatingHours = [
    { day: 0, hours: '8:00 - 22:00', isOpen: true }, // Sunday
    { day: 1, hours: '7:00 - 23:00', isOpen: true }, // Monday
    { day: 2, hours: '7:00 - 23:00', isOpen: true }, // Tuesday
    { day: 3, hours: '7:00 - 23:00', isOpen: true }, // Wednesday
    { day: 4, hours: '7:00 - 24:00', isOpen: true }, // Thursday
    { day: 5, hours: '7:00 - 24:00', isOpen: true }, // Friday
    { day: 6, hours: '8:00 - 24:00', isOpen: true }  // Saturday
  ];

  const specialDates = [
    {
      date: '2024-01-01',
      name: { fr: 'Nouvel An', ar: 'رأس السنة', en: 'New Year' },
      hours: '10:00 - 20:00'
    },
    {
      date: '2024-07-30',
      name: { fr: 'Fête du Trône', ar: 'عيد العرش', en: 'Throne Day' },
      hours: '9:00 - 22:00'
    },
    {
      date: '2024-08-14',
      name: { fr: 'Journée Oued Ed-Dahab', ar: 'يوم وادي الذهب', en: 'Oued Ed-Dahab Day' },
      hours: '8:00 - 20:00'
    }
  ];

  const getCurrentStatus = () => {
    const now = new Date();
    const currentDay = now?.getDay();
    const currentHour = now?.getHours();
    const currentMinute = now?.getMinutes();
    const currentTimeInMinutes = currentHour * 60 + currentMinute;

    const todayHours = operatingHours?.find(h => h?.day === currentDay);
    if (!todayHours || !todayHours?.isOpen) {
      return { isOpen: false, message: hoursLabels?.[currentLanguage]?.closed };
    }

    const [openTime, closeTime] = todayHours?.hours?.split(' - ');
    const [openHour, openMin] = openTime?.split(':')?.map(Number);
    const [closeHour, closeMin] = closeTime?.split(':')?.map(Number);
    
    const openTimeInMinutes = openHour * 60 + openMin;
    let closeTimeInMinutes = closeHour * 60 + closeMin;
    
    // Handle midnight (24:00)
    if (closeHour === 24) {
      closeTimeInMinutes = 24 * 60;
    }

    if (currentTimeInMinutes >= openTimeInMinutes && currentTimeInMinutes < closeTimeInMinutes) {
      return { 
        isOpen: true, 
        message: `${hoursLabels?.[currentLanguage]?.open} • ${hoursLabels?.[currentLanguage]?.closesAt} ${closeTime}` 
      };
    } else if (currentTimeInMinutes < openTimeInMinutes) {
      return { 
        isOpen: false, 
        message: `${hoursLabels?.[currentLanguage]?.closed} • ${hoursLabels?.[currentLanguage]?.opensAt} ${openTime}` 
      };
    } else {
      return { 
        isOpen: false, 
        message: hoursLabels?.[currentLanguage]?.closed 
      };
    }
  };

  const status = getCurrentStatus();
  const today = currentTime?.getDay();

  return (
    <div className="bg-card rounded-xl border border-border p-6 shadow-warm-lg">
      <div className="flex items-center space-x-3 mb-6">
        <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
          <Icon name="Clock" size={18} className="text-primary" />
        </div>
        <h3 className="text-xl font-heading font-semibold text-card-foreground">
          {hoursLabels?.[currentLanguage]?.title}
        </h3>
      </div>
      {/* Current Status */}
      <div className="mb-6 p-4 bg-muted/30 rounded-lg">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className={`w-3 h-3 rounded-full ${status?.isOpen ? 'bg-success' : 'bg-error'} animate-pulse`} />
            <div>
              <p className="text-sm font-medium text-muted-foreground font-body">
                {hoursLabels?.[currentLanguage]?.currentStatus}
              </p>
              <p className={`text-base font-medium font-body ${status?.isOpen ? 'text-success' : 'text-error'}`}>
                {status?.message}
              </p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-sm text-muted-foreground font-caption">
              {currentTime?.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </p>
            <p className="text-xs text-muted-foreground font-caption">
              {weekDays?.[currentLanguage]?.[today]}
            </p>
          </div>
        </div>
      </div>
      {/* Weekly Schedule */}
      <div className="space-y-3 mb-6">
        {operatingHours?.map((schedule) => (
          <div
            key={schedule?.day}
            className={`flex items-center justify-between p-3 rounded-lg transition-colors duration-200 ${
              schedule?.day === today 
                ? 'bg-primary/10 border border-primary/20' :'bg-muted/20 hover:bg-muted/30'
            }`}
          >
            <div className="flex items-center space-x-3">
              {schedule?.day === today && (
                <div className="w-2 h-2 bg-primary rounded-full" />
              )}
              <span className={`font-medium font-body ${
                schedule?.day === today ? 'text-primary' : 'text-card-foreground'
              }`}>
                {weekDays?.[currentLanguage]?.[schedule?.day]}
              </span>
            </div>
            <div className="flex items-center space-x-2">
              <span className={`font-data text-sm ${
                schedule?.day === today ? 'text-primary' : 'text-muted-foreground'
              }`}>
                {schedule?.hours}
              </span>
              {schedule?.isOpen ? (
                <Icon name="Check" size={16} className="text-success" />
              ) : (
                <Icon name="X" size={16} className="text-error" />
              )}
            </div>
          </div>
        ))}
      </div>
      {/* Special Hours */}
      <div className="border-t border-border pt-6">
        <h4 className="text-lg font-heading font-medium text-card-foreground mb-4 flex items-center space-x-2">
          <Icon name="Calendar" size={16} className="text-primary" />
          <span>{hoursLabels?.[currentLanguage]?.specialHours}</span>
        </h4>
        <div className="space-y-2">
          {specialDates?.map((special, index) => (
            <div key={index} className="flex items-center justify-between p-3 bg-muted/20 rounded-lg">
              <div>
                <p className="text-sm font-medium text-card-foreground font-body">
                  {special?.name?.[currentLanguage]}
                </p>
                <p className="text-xs text-muted-foreground font-caption">
                  {new Date(special.date)?.toLocaleDateString()}
                </p>
              </div>
              <span className="text-sm font-data text-muted-foreground">
                {special?.hours}
              </span>
            </div>
          ))}
        </div>
      </div>
      {/* Note */}
      <div className="mt-6 p-4 bg-warning/10 border border-warning/20 rounded-lg">
        <div className="flex items-start space-x-3">
          <Icon name="Info" size={16} className="text-warning mt-0.5" />
          <div>
            <p className="text-sm font-medium text-warning font-body mb-1">
              {hoursLabels?.[currentLanguage]?.note}
            </p>
            <p className="text-xs text-muted-foreground font-caption">
              {currentLanguage === 'fr' ?'Les heures peuvent varier pendant les jours fériés et les événements spéciaux. Appelez-nous pour confirmer.'
                : currentLanguage === 'ar' ?'قد تختلف الساعات خلال العطل والمناسبات الخاصة. اتصل بنا للتأكيد.' :'Hours may vary during holidays and special events. Call us to confirm.'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OperatingHours;