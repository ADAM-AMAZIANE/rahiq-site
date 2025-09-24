import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';

const ContactForm = () => {
  const [currentLanguage, setCurrentLanguage] = useState('fr');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    messageType: '',
    subject: '',
    message: '',
    preferredContact: 'email',
    newsletter: false
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  useEffect(() => {
    const savedLanguage = localStorage.getItem('cafe-language') || 'fr';
    setCurrentLanguage(savedLanguage);
  }, []);

  const formLabels = {
    fr: {
      title: "Contactez-Nous",
      subtitle: "Nous aimerions avoir de vos nouvelles",
      name: "Nom complet",
      email: "Adresse email",
      phone: "Numéro de téléphone",
      messageType: "Type de message",
      subject: "Sujet",
      message: "Votre message",
      preferredContact: "Méthode de contact préférée",
      newsletter: "S\'abonner à notre newsletter",
      submit: "Envoyer le message",
      sending: "Envoi en cours...",
      success: "Message envoyé avec succès!",
      error: "Erreur lors de l\'envoi. Veuillez réessayer."
    },
    ar: {
      title: "اتصل بنا",
      subtitle: "نود أن نسمع منك",
      name: "الاسم الكامل",
      email: "عنوان البريد الإلكتروني",
      phone: "رقم الهاتف",
      messageType: "نوع الرسالة",
      subject: "الموضوع",
      message: "رسالتك",
      preferredContact: "طريقة الاتصال المفضلة",
      newsletter: "اشترك في نشرتنا الإخبارية",
      submit: "إرسال الرسالة",
      sending: "جاري الإرسال...",
      success: "تم إرسال الرسالة بنجاح!",
      error: "خطأ في الإرسال. يرجى المحاولة مرة أخرى."
    },
    en: {
      title: "Contact Us",
      subtitle: "We\'d love to hear from you",
      name: "Full Name",
      email: "Email Address",
      phone: "Phone Number",
      messageType: "Message Type",
      subject: "Subject",
      message: "Your Message",
      preferredContact: "Preferred Contact Method",
      newsletter: "Subscribe to our newsletter",
      submit: "Send Message",
      sending: "Sending...",
      success: "Message sent successfully!",
      error: "Error sending message. Please try again."
    }
  };

  const messageTypeOptions = [
    {
      value: 'general',
      label: {
        fr: 'Demande générale',
        ar: 'استفسار عام',
        en: 'General Inquiry'
      }
    },
    {
      value: 'reservation',
      label: {
        fr: 'Réservation',
        ar: 'حجز',
        en: 'Reservation'
      }
    },
    {
      value: 'event',
      label: {
        fr: 'Événement privé',
        ar: 'حدث خاص',
        en: 'Private Event'
      }
    },
    {
      value: 'catering',
      label: {
        fr: 'Service traiteur',
        ar: 'خدمة الطعام',
        en: 'Catering Service'
      }
    },
    {
      value: 'feedback',
      label: {
        fr: 'Commentaires',
        ar: 'ملاحظات',
        en: 'Feedback'
      }
    },
    {
      value: 'complaint',
      label: {
        fr: 'Réclamation',
        ar: 'شكوى',
        en: 'Complaint'
      }
    }
  ];

  const contactMethodOptions = [
    {
      value: 'email',
      label: {
        fr: 'Email',
        ar: 'البريد الإلكتروني',
        en: 'Email'
      }
    },
    {
      value: 'phone',
      label: {
        fr: 'Téléphone',
        ar: 'الهاتف',
        en: 'Phone'
      }
    },
    {
      value: 'whatsapp',
      label: {
        fr: 'WhatsApp',
        ar: 'واتساب',
        en: 'WhatsApp'
      }
    }
  ];

  const validateForm = () => {
    const newErrors = {};

    if (!formData?.name?.trim()) {
      newErrors.name = currentLanguage === 'fr' ? 'Le nom est requis' :
                      currentLanguage === 'ar' ? 'الاسم مطلوب' : 'Name is required';
    }

    if (!formData?.email?.trim()) {
      newErrors.email = currentLanguage === 'fr' ? 'L\'email est requis' :
                       currentLanguage === 'ar' ? 'البريد الإلكتروني مطلوب' : 'Email is required';
    } else if (!/\S+@\S+\.\S+/?.test(formData?.email)) {
      newErrors.email = currentLanguage === 'fr' ? 'Format d\'email invalide' :
                       currentLanguage === 'ar' ? 'تنسيق البريد الإلكتروني غير صحيح' : 'Invalid email format';
    }

    if (!formData?.messageType) {
      newErrors.messageType = currentLanguage === 'fr' ? 'Sélectionnez un type de message' :
                             currentLanguage === 'ar' ? 'اختر نوع الرسالة' : 'Select message type';
    }

    if (!formData?.message?.trim()) {
      newErrors.message = currentLanguage === 'fr' ? 'Le message est requis' :
                         currentLanguage === 'ar' ? 'الرسالة مطلوبة' : 'Message is required';
    } else if (formData?.message?.trim()?.length < 10) {
      newErrors.message = currentLanguage === 'fr' ? 'Le message doit contenir au moins 10 caractères' :
                         currentLanguage === 'ar' ? 'يجب أن تحتوي الرسالة على 10 أحرف على الأقل' : 'Message must be at least 10 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors)?.length === 0;
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
    
    // Clear error when user starts typing
    if (errors?.[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: ''
      }));
    }
  };

  const handleSubmit = async (e) => {
    e?.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      setSubmitStatus('success');
      setFormData({
        name: '',
        email: '',
        phone: '',
        messageType: '',
        subject: '',
        message: '',
        preferredContact: 'email',
        newsletter: false
      });
    } catch (error) {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-card rounded-xl border border-border p-6 shadow-warm-lg">
      <div className="mb-6">
        <h3 className="text-xl font-heading font-semibold text-card-foreground mb-2">
          {formLabels?.[currentLanguage]?.title}
        </h3>
        <p className="text-muted-foreground font-body">
          {formLabels?.[currentLanguage]?.subtitle}
        </p>
      </div>
      {submitStatus === 'success' && (
        <div className="mb-6 p-4 bg-success/10 border border-success/20 rounded-lg">
          <div className="flex items-center space-x-3">
            <Icon name="CheckCircle" size={20} className="text-success" />
            <p className="text-success font-body font-medium">
              {formLabels?.[currentLanguage]?.success}
            </p>
          </div>
        </div>
      )}
      {submitStatus === 'error' && (
        <div className="mb-6 p-4 bg-error/10 border border-error/20 rounded-lg">
          <div className="flex items-center space-x-3">
            <Icon name="AlertCircle" size={20} className="text-error" />
            <p className="text-error font-body font-medium">
              {formLabels?.[currentLanguage]?.error}
            </p>
          </div>
        </div>
      )}
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Name and Email */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            label={formLabels?.[currentLanguage]?.name}
            type="text"
            value={formData?.name}
            onChange={(e) => handleInputChange('name', e?.target?.value)}
            error={errors?.name}
            required
            placeholder={currentLanguage === 'fr' ? 'Entrez votre nom' :
                        currentLanguage === 'ar' ? 'أدخل اسمك' : 'Enter your name'}
          />
          <Input
            label={formLabels?.[currentLanguage]?.email}
            type="email"
            value={formData?.email}
            onChange={(e) => handleInputChange('email', e?.target?.value)}
            error={errors?.email}
            required
            placeholder={currentLanguage === 'fr' ? 'votre@email.com' :
                        currentLanguage === 'ar' ? 'your@email.com' : 'your@email.com'}
          />
        </div>

        {/* Phone and Message Type */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            label={formLabels?.[currentLanguage]?.phone}
            type="tel"
            value={formData?.phone}
            onChange={(e) => handleInputChange('phone', e?.target?.value)}
            placeholder="+212 6XX XXX XXX"
          />
          <Select
            label={formLabels?.[currentLanguage]?.messageType}
            options={messageTypeOptions?.map(option => ({
              value: option?.value,
              label: option?.label?.[currentLanguage]
            }))}
            value={formData?.messageType}
            onChange={(value) => handleInputChange('messageType', value)}
            error={errors?.messageType}
            required
            placeholder={currentLanguage === 'fr' ? 'Sélectionnez un type' :
                        currentLanguage === 'ar' ? 'اختر نوعاً' : 'Select a type'}
          />
        </div>

        {/* Subject */}
        <Input
          label={formLabels?.[currentLanguage]?.subject}
          type="text"
          value={formData?.subject}
          onChange={(e) => handleInputChange('subject', e?.target?.value)}
          placeholder={currentLanguage === 'fr' ? 'Sujet de votre message' :
                      currentLanguage === 'ar' ? 'موضوع رسالتك' : 'Subject of your message'}
        />

        {/* Message */}
        <div>
          <label className="block text-sm font-medium text-card-foreground font-body mb-2">
            {formLabels?.[currentLanguage]?.message} *
          </label>
          <textarea
            value={formData?.message}
            onChange={(e) => handleInputChange('message', e?.target?.value)}
            rows={5}
            className="w-full px-3 py-2 border border-border rounded-lg bg-input text-card-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent resize-none font-body"
            placeholder={currentLanguage === 'fr' ? 'Écrivez votre message ici...' :
                        currentLanguage === 'ar' ? 'اكتب رسالتك هنا...' : 'Write your message here...'}
          />
          {errors?.message && (
            <p className="mt-1 text-sm text-error font-caption">{errors?.message}</p>
          )}
        </div>

        {/* Preferred Contact Method */}
        <Select
          label={formLabels?.[currentLanguage]?.preferredContact}
          options={contactMethodOptions?.map(option => ({
            value: option?.value,
            label: option?.label?.[currentLanguage]
          }))}
          value={formData?.preferredContact}
          onChange={(value) => handleInputChange('preferredContact', value)}
        />

        {/* Newsletter Checkbox */}
        <div className="flex items-start space-x-3">
          <input
            type="checkbox"
            id="newsletter"
            checked={formData?.newsletter}
            onChange={(e) => handleInputChange('newsletter', e?.target?.checked)}
            className="mt-1 w-4 h-4 text-primary bg-input border-border rounded focus:ring-ring focus:ring-2"
          />
          <label htmlFor="newsletter" className="text-sm text-card-foreground font-body cursor-pointer">
            {formLabels?.[currentLanguage]?.newsletter}
            <span className="block text-xs text-muted-foreground font-caption mt-1">
              {currentLanguage === 'fr' ?'Recevez nos dernières nouvelles et offres spéciales'
                : currentLanguage === 'ar' ?'احصل على آخر أخبارنا والعروض الخاصة' :'Get our latest news and special offers'}
            </span>
          </label>
        </div>

        {/* Submit Button */}
        <Button
          type="submit"
          variant="default"
          size="lg"
          fullWidth
          loading={isSubmitting}
          iconName="Send"
          iconPosition="right"
          disabled={isSubmitting}
        >
          {isSubmitting ? formLabels?.[currentLanguage]?.sending : formLabels?.[currentLanguage]?.submit}
        </Button>
      </form>
      {/* Additional Contact Info */}
      <div className="mt-6 pt-6 border-t border-border">
        <p className="text-sm text-muted-foreground font-body text-center mb-4">
          {currentLanguage === 'fr' ?'Ou contactez-nous directement:'
            : currentLanguage === 'ar' ?'أو اتصل بنا مباشرة:' :'Or contact us directly:'}
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <a
            href="tel:+212539123456"
            className="flex items-center space-x-2 px-4 py-2 bg-muted/30 rounded-lg hover:bg-muted/50 transition-colors duration-200"
          >
            <Icon name="Phone" size={16} className="text-primary" />
            <span className="text-sm font-body text-card-foreground">+212 539 123 456</span>
          </a>
          <a
            href="https://wa.me/212661234567"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center space-x-2 px-4 py-2 bg-muted/30 rounded-lg hover:bg-muted/50 transition-colors duration-200"
          >
            <Icon name="MessageCircle" size={16} className="text-primary" />
            <span className="text-sm font-body text-card-foreground">WhatsApp</span>
          </a>
        </div>
      </div>
    </div>
  );
};

export default ContactForm;