import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const PhotoSubmission = ({ currentLanguage }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    caption: '',
    file: null
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [dragActive, setDragActive] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e?.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleFileChange = (e) => {
    const file = e?.target?.files?.[0];
    if (file && file?.type?.startsWith('image/')) {
      setFormData(prev => ({
        ...prev,
        file
      }));
    }
  };

  const handleDrag = (e) => {
    e?.preventDefault();
    e?.stopPropagation();
    if (e?.type === 'dragenter' || e?.type === 'dragover') {
      setDragActive(true);
    } else if (e?.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e?.preventDefault();
    e?.stopPropagation();
    setDragActive(false);
    
    const file = e?.dataTransfer?.files?.[0];
    if (file && file?.type?.startsWith('image/')) {
      setFormData(prev => ({
        ...prev,
        file
      }));
    }
  };

  const handleSubmit = async (e) => {
    e?.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsSubmitting(false);
    setSubmitSuccess(true);
    
    // Reset form after success
    setTimeout(() => {
      setFormData({ name: '', email: '', caption: '', file: null });
      setSubmitSuccess(false);
      setIsOpen(false);
    }, 2000);
  };

  const isFormValid = formData?.name && formData?.email && formData?.caption && formData?.file;

  return (
    <>
      {/* Trigger Button */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <Button
          variant="outline"
          size="lg"
          iconName="Camera"
          iconPosition="left"
          onClick={() => setIsOpen(true)}
          className="w-full sm:w-auto"
        >
          {currentLanguage === 'fr' ? 'Partagez vos photos' :
           currentLanguage === 'ar'? 'شارك صورك' : 'Share your photos'}
        </Button>
      </motion.div>
      {/* Modal */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setIsOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="bg-background rounded-2xl shadow-2xl w-full max-w-md max-h-[90vh] overflow-y-auto"
              onClick={(e) => e?.stopPropagation()}
            >
              {/* Header */}
              <div className="flex items-center justify-between p-6 border-b border-border">
                <div>
                  <h2 className="font-heading font-bold text-xl text-foreground">
                    {currentLanguage === 'fr' ? 'Partagez votre photo' :
                     currentLanguage === 'ar'? 'شارك صورتك' : 'Share your photo'}
                  </h2>
                  <p className="text-sm text-text-secondary font-body mt-1">
                    {currentLanguage === 'fr' ? 'Montrez-nous vos moments au Café Rahiq' :
                     currentLanguage === 'ar'? 'أرنا لحظاتك في مقهى رحيق' : 'Show us your moments at Café Rahiq'}
                  </p>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setIsOpen(false)}
                >
                  <Icon name="X" size={20} />
                </Button>
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit} className="p-6 space-y-6">
                {/* File Upload */}
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2 font-body">
                    {currentLanguage === 'fr' ? 'Photo' :
                     currentLanguage === 'ar'? 'صورة' : 'Photo'} *
                  </label>
                  
                  <div
                    className={`relative border-2 border-dashed rounded-lg p-6 text-center transition-colors duration-200 ${
                      dragActive 
                        ? 'border-primary bg-primary/5' 
                        : formData?.file 
                          ? 'border-success bg-success/5' :'border-border hover:border-primary/50'
                    }`}
                    onDragEnter={handleDrag}
                    onDragLeave={handleDrag}
                    onDragOver={handleDrag}
                    onDrop={handleDrop}
                  >
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleFileChange}
                      className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                    />
                    
                    {formData?.file ? (
                      <div className="space-y-2">
                        <Icon name="CheckCircle" size={32} className="text-success mx-auto" />
                        <p className="text-sm font-medium text-success font-body">
                          {formData?.file?.name}
                        </p>
                        <p className="text-xs text-text-secondary font-caption">
                          {currentLanguage === 'fr' ? 'Cliquez pour changer' :
                           currentLanguage === 'ar'? 'انقر للتغيير' : 'Click to change'}
                        </p>
                      </div>
                    ) : (
                      <div className="space-y-2">
                        <Icon name="Upload" size={32} className="text-text-secondary mx-auto" />
                        <p className="text-sm font-medium text-foreground font-body">
                          {currentLanguage === 'fr' ? 'Glissez votre photo ici' :
                           currentLanguage === 'ar'? 'اسحب صورتك هنا' : 'Drag your photo here'}
                        </p>
                        <p className="text-xs text-text-secondary font-caption">
                          {currentLanguage === 'fr' ? 'ou cliquez pour parcourir' :
                           currentLanguage === 'ar'? 'أو انقر للتصفح' : 'or click to browse'}
                        </p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Name Input */}
                <Input
                  label={currentLanguage === 'fr' ? 'Votre nom' :
                         currentLanguage === 'ar'? 'اسمك' : 'Your name'}
                  type="text"
                  name="name"
                  value={formData?.name}
                  onChange={handleInputChange}
                  placeholder={currentLanguage === 'fr' ? 'Entrez votre nom' :
                              currentLanguage === 'ar'? 'أدخل اسمك' : 'Enter your name'}
                  required
                />

                {/* Email Input */}
                <Input
                  label={currentLanguage === 'fr' ? 'Email' :
                         currentLanguage === 'ar'? 'البريد الإلكتروني' : 'Email'}
                  type="email"
                  name="email"
                  value={formData?.email}
                  onChange={handleInputChange}
                  placeholder={currentLanguage === 'fr' ? 'votre@email.com' :
                              currentLanguage === 'ar'? 'your@email.com' : 'your@email.com'}
                  required
                />

                {/* Caption Input */}
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2 font-body">
                    {currentLanguage === 'fr' ? 'Légende' :
                     currentLanguage === 'ar'? 'التعليق' : 'Caption'} *
                  </label>
                  <textarea
                    name="caption"
                    value={formData?.caption}
                    onChange={handleInputChange}
                    placeholder={currentLanguage === 'fr' ? 'Décrivez votre expérience au Café Rahiq...' :
                                currentLanguage === 'ar'? 'صف تجربتك في مقهى رحيق...' : 'Describe your experience at Café Rahiq...'}
                    rows={3}
                    required
                    className="w-full px-3 py-2 border border-border rounded-lg focus:ring-2 focus:ring-ring focus:border-transparent resize-none font-body text-sm"
                  />
                </div>

                {/* Success Message */}
                <AnimatePresence>
                  {submitSuccess && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="flex items-center space-x-2 p-3 bg-success/10 border border-success/20 rounded-lg"
                    >
                      <Icon name="CheckCircle" size={20} className="text-success" />
                      <p className="text-sm font-medium text-success font-body">
                        {currentLanguage === 'fr' ? 'Photo soumise avec succès!' :
                         currentLanguage === 'ar'? 'تم إرسال الصورة بنجاح!' : 'Photo submitted successfully!'}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Submit Button */}
                <Button
                  type="submit"
                  variant="default"
                  size="lg"
                  fullWidth
                  loading={isSubmitting}
                  disabled={!isFormValid || isSubmitting || submitSuccess}
                  iconName={submitSuccess ? "Check" : "Send"}
                  iconPosition="left"
                >
                  {isSubmitting 
                    ? (currentLanguage === 'fr' ? 'Envoi en cours...' :
                       currentLanguage === 'ar'? 'جاري الإرسال...' : 'Submitting...')
                    : submitSuccess
                      ? (currentLanguage === 'fr' ? 'Envoyé!' :
                         currentLanguage === 'ar'? 'تم الإرسال!' : 'Submitted!')
                      : (currentLanguage === 'fr' ? 'Partager la photo' :
                         currentLanguage === 'ar'? 'شارك الصورة' : 'Share photo')
                  }
                </Button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default PhotoSubmission;