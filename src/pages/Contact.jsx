import React, { useState, useEffect } from 'react';
import { 
  Mail, 
  MessageSquare, 
  Send, 
  Copy, 
  Check, 
  Sparkles, 
  Clock,
  ArrowUpRight
} from 'lucide-react';
import { useLocation } from 'react-router-dom';
import { personalInfo } from '../data/portfolioData';
import { useToast } from '../context/ToastContext';
import './Contact.css';

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const location = useLocation();
  const { showToast } = useToast();
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [formSubmitted, setFormSubmitted] = useState(false);

  useEffect(() => {
    if (location.state?.service) {
      setFormData((prev) => ({
        ...prev,
        message: `Hola Stormy, me interesa solicitar un servicio de: ${location.state.service}.\n\nDetalles: `
      }));
    }
  }, [location.state]);

  const handleCopyDiscord = () => {
    navigator.clipboard.writeText(personalInfo.contact.discord);
    setCopied(true);
    showToast(`Discord copiado: ${personalInfo.contact.discord}`);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    setFormSubmitted(true);
    showToast('Mensaje enviado correctamente');
  };

  return (
    <div className="contact-page animate-fade-in">
      <div className="container section-wrapper">
        {/* Header */}
        <div className="section-header">
          <h1 className="section-title">Contactar conmigo</h1>
          <p className="section-desc">
            ¿Tienes una propuesta, encargo de bot, servidor o proyecto web? Estaré encantado de escuchar tus requerimientos.
          </p>
        </div>

        <div className="contact-grid">
          {/* Direct channels */}
          <div className="contact-channels-column">
            <div className="card contact-direct-card">
              <div className="contact-direct-header">
                <div className="channel-icon-badge">
                  <MessageSquare size={20} />
                </div>
                <div>
                  <span className="channel-type">Discord</span>
                  <h3 className="channel-id">{personalInfo.contact.discord}</h3>
                </div>
              </div>
              <p className="channel-desc">
                La vía más rápida para hablar de proyectos, detalles técnicos y dudas en tiempo real.
              </p>
              <button 
                onClick={handleCopyDiscord}
                className="btn btn-secondary btn-sm"
                style={{ width: '100%', marginTop: '1rem' }}
              >
                {copied ? <Check size={14} /> : <Copy size={14} />}
                <span>{copied ? '¡Usuario copiado al portapapeles!' : 'Copiar usuario de Discord'}</span>
              </button>
            </div>

            <div className="card contact-direct-card">
              <div className="contact-direct-header">
                <div className="channel-icon-badge">
                  <Mail size={20} />
                </div>
                <div>
                  <span className="channel-type">Correo Electrónico</span>
                  <h3 className="channel-id">{personalInfo.contact.email}</h3>
                </div>
              </div>
              <p className="channel-desc">
                Para propuestas formales, descripciones detalladas de requerimientos y cotizaciones.
              </p>
              <a 
                href={`mailto:${personalInfo.contact.email}`}
                className="btn btn-secondary btn-sm"
                style={{ width: '100%', marginTop: '1rem', display: 'flex' }}
              >
                <span>Enviar correo</span>
                <ArrowUpRight size={14} />
              </a>
            </div>

            <div className="contact-availability-box">
              <div className="status-indicator-dot"></div>
              <span>{personalInfo.contact.status}</span>
            </div>
          </div>

          {/* Contact form */}
          <div className="contact-form-column">
            <div className="card contact-form-card">
              <h2 className="form-card-title">Envíame un mensaje</h2>
              <p className="form-card-desc">
                Completa el formulario y me pondré en contacto contigo a la brevedad.
              </p>

              {formSubmitted ? (
                <div className="form-success-box animate-fade-in">
                  <div className="success-icon">
                    <Check size={28} />
                  </div>
                  <h3>¡Mensaje registrado con éxito!</h3>
                  <p>Gracias por contactar, {formData.name}. Revisaré tu mensaje y te responderé lo antes posible.</p>
                  <button 
                    onClick={() => { setFormSubmitted(false); setFormData({ name: '', email: '', message: '' }); }}
                    className="btn btn-secondary btn-sm"
                    style={{ marginTop: '1rem' }}
                  >
                    Enviar otro mensaje
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="contact-form">
                  <div className="form-group">
                    <label htmlFor="name" className="form-label">Nombre o Alias</label>
                    <input
                      id="name"
                      type="text"
                      required
                      placeholder="Tu nombre o nick de Discord"
                      className="form-input"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="email" className="form-label">Correo electrónico de contacto</label>
                    <input
                      id="email"
                      type="email"
                      required
                      placeholder="nombre@dominio.com"
                      className="form-input"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="message" className="form-label">Detalles del proyecto o consulta</label>
                    <textarea
                      id="message"
                      rows={4}
                      required
                      placeholder="Cuéntame brevemente qué necesitas (tipo de bot, servidor de Minecraft, web...)"
                      className="form-input form-textarea"
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    />
                  </div>

                  <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '0.5rem' }}>
                    <span>Enviar mensaje</span>
                    <Send size={15} />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
