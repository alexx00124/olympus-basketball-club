'use client';

import { useRef, useState, type FormEvent } from 'react';
import { Copy, Mail, MessageCircle } from 'lucide-react';
import { contacto } from '@/content/contacto';
import { categorias } from '@/content/categorias';
import { planes } from '@/content/planes';

type CanalEnvio = 'whatsapp' | 'correo';

interface DatosInscripcion {
  nombre: string;
  telefono: string;
  categoria: string;
  plan: string;
  observaciones: string;
}

const SIN_OFERTA = 'Por confirmar';

function valorInicial(opciones: readonly string[]): string {
  return opciones.length > 0 ? '' : SIN_OFERTA;
}

/** Prepara la solicitud en el dispositivo del usuario; sin backend ni almacenamiento. */
export function FormularioInscripcion({ titleLevel: Heading = 'h2' }: { titleLevel?: 'h2' | 'h3' }) {
  const [datos, setDatos] = useState<DatosInscripcion>({
    nombre: '',
    telefono: '',
    categoria: valorInicial(categorias),
    plan: valorInicial(planes),
    observaciones: '',
  });
  const [canal, setCanal] = useState<CanalEnvio>('whatsapp');
  const [estado, setEstado] = useState('');
  const [campoInvalido, setCampoInvalido] = useState<'nombre' | 'telefono' | null>(null);
  const [mensajePreparado, setMensajePreparado] = useState('');
  const nombreRef = useRef<HTMLInputElement>(null);
  const telefonoRef = useRef<HTMLInputElement>(null);
  const mensajeRef = useRef<HTMLTextAreaElement>(null);

  function actualizar(campo: keyof DatosInscripcion, valor: string) {
    setDatos((previos) => ({ ...previos, [campo]: valor }));
    if (campo === 'nombre' || campo === 'telefono') setCampoInvalido(null);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const submitter = (event.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null;
    const canalElegido = (submitter?.dataset.channel as CanalEnvio | undefined) ?? canal;

    const nombre = datos.nombre.trim();
    const telefono = datos.telefono.trim();
    if (nombre.length < 2) {
      setCampoInvalido('nombre');
      setEstado('Ingresa tu nombre completo.');
      nombreRef.current?.focus();
      return;
    }
    if (telefono.replace(/\D/g, '').length < 7) {
      setCampoInvalido('telefono');
      setEstado('Revisa el número de contacto: ingresa al menos siete dígitos.');
      telefonoRef.current?.focus();
      return;
    }
    if (!datos.categoria || !datos.plan) {
      setEstado('Selecciona una categoría y un plan para preparar tu solicitud.');
      return;
    }

    setCampoInvalido(null);
    const mensaje = [
      'Solicitud de inscripción — OLYMPUS BASKETBALL CLUB',
      `Nombre: ${nombre}`,
      `Contacto: ${telefono}`,
      `Categoría: ${datos.categoria}`,
      `Plan: ${datos.plan}`,
      `Observaciones: ${datos.observaciones.trim() || 'Ninguna'}`,
    ].join('\n');
    setMensajePreparado(mensaje);

    if (canalElegido === 'whatsapp') {
      const digitos = contacto.whatsapp.replace(/\D/g, '');
      if (/^\d{8,15}$/.test(digitos)) {
        window.open(
          `https://wa.me/${digitos}?text=${encodeURIComponent(mensaje)}`,
          '_blank',
          'noopener,noreferrer',
        );
        setEstado('Mensaje preparado; confirma el envío en WhatsApp.');
        return;
      }
    } else {
      const correo = contacto.correo.trim();
      if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo)) {
        window.location.assign(`mailto:${correo}?subject=${encodeURIComponent(
          'Solicitud de inscripción — OLYMPUS',
        )}&body=${encodeURIComponent(mensaje)}`);
        setEstado('Mensaje preparado; confirma el envío en tu aplicación de correo.');
        return;
      }
    }

    setEstado('No se ha configurado un destino oficial. Puedes copiar tu mensaje, pero aún no se ha enviado.');
  }

  async function copiarMensaje() {
    try {
      await navigator.clipboard.writeText(mensajePreparado);
      setEstado('Mensaje copiado.');
    } catch {
      mensajeRef.current?.focus();
      mensajeRef.current?.select();
      setEstado('Mensaje seleccionado. Presiona Ctrl+C o usa la opción Copiar.');
    }
  }

  return (
    <div className="border border-line bg-white p-6 sm:p-10 max-[520px]:p-[22px]">
      <Heading id="formulario-inscripcion-titulo" className="text-[2.9rem] max-[520px]:text-[2.4rem]">
        Formulario de inscripción
      </Heading>
      <p className="mt-3 text-sm text-body">
        Completa los datos para preparar tu solicitud.
      </p>

      <form id="inscripcion" noValidate onSubmit={handleSubmit} className="mt-6">
        <div className="mb-5">
          <label
            htmlFor="nombre"
            className="mb-2 block text-[13px] font-bold text-navy"
          >
            Nombre completo
          </label>
          <input
            ref={nombreRef}
            id="nombre"
            type="text"
            autoComplete="name"
            required
            placeholder="Escribe tu nombre completo"
            value={datos.nombre}
            onChange={(event) => actualizar('nombre', event.target.value)}
            aria-invalid={campoInvalido === 'nombre'}
            aria-describedby="estado-formulario"
            className="block min-h-[49px] w-full rounded-[2px] border border-[#BAC1CD] bg-white px-3.5 py-3 text-navy placeholder:text-[#718096]"
          />
        </div>

        <div className="mb-5">
          <label
            htmlFor="telefono"
            className="mb-2 block text-[13px] font-bold text-navy"
          >
            Número de contacto
          </label>
          <input
            ref={telefonoRef}
            id="telefono"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            required
            placeholder="Ej. 300 000 0000"
            value={datos.telefono}
            onChange={(event) => actualizar('telefono', event.target.value)}
            aria-invalid={campoInvalido === 'telefono'}
            aria-describedby="estado-formulario"
            className="block min-h-[49px] w-full rounded-[2px] border border-[#BAC1CD] bg-white px-3.5 py-3 text-navy placeholder:text-[#718096]"
          />
        </div>

        <div className="mb-5 grid grid-cols-1 gap-5 sm:grid-cols-2 max-[520px]:gap-0">
          <div>
            <label
              htmlFor="categoria"
              className="mb-2 block text-[13px] font-bold text-navy"
            >
              Categoría
            </label>
            <select
              id="categoria"
              required
              value={datos.categoria}
              onChange={(event) => actualizar('categoria', event.target.value)}
              className="block min-h-[49px] w-full rounded-[2px] border border-[#BAC1CD] bg-white px-3.5 py-3 text-navy"
            >
              {categorias.length > 0 ? (
                <>
                  <option value="" disabled>Selecciona una opción</option>
                  {categorias.map((opcion) => (
                    <option key={opcion} value={opcion}>{opcion}</option>
                  ))}
                </>
              ) : (
                <option value={SIN_OFERTA}>Por confirmar (sin oferta publicada)</option>
              )}
            </select>
          </div>
          <div>
            <label
              htmlFor="plan"
              className="mb-2 block text-[13px] font-bold text-navy"
            >
              Plan
            </label>
            <select
              id="plan"
              required
              value={datos.plan}
              onChange={(event) => actualizar('plan', event.target.value)}
              className="block min-h-[49px] w-full rounded-[2px] border border-[#BAC1CD] bg-white px-3.5 py-3 text-navy"
            >
              {planes.length > 0 ? (
                <>
                  <option value="" disabled>Selecciona una opción</option>
                  {planes.map((opcion) => (
                    <option key={opcion} value={opcion}>{opcion}</option>
                  ))}
                </>
              ) : (
                <option value={SIN_OFERTA}>Por confirmar (sin oferta publicada)</option>
              )}
            </select>
          </div>
        </div>

        <div className="mb-5">
          <label
            htmlFor="observaciones"
            className="mb-2 block text-[13px] font-bold text-navy"
          >
            Observaciones <span className="font-normal text-[#66758A]">(opcional)</span>
          </label>
          <textarea
            id="observaciones"
            rows={4}
            placeholder="Ej. Me gustaría conocer los horarios de entrenamiento."
            value={datos.observaciones}
            onChange={(event) => actualizar('observaciones', event.target.value)}
            className="block w-full rounded-[2px] border border-[#BAC1CD] bg-white px-3.5 py-3 text-navy placeholder:text-[#718096]"
          />
        </div>

        <div className="grid grid-cols-1 gap-3 sm:flex sm:flex-wrap max-[520px]:grid">
          <button
            type="submit"
            data-channel="whatsapp"
            onClick={() => setCanal('whatsapp')}
            className="inline-flex min-h-[53px] items-center justify-center gap-3 rounded-[2px] border border-gold bg-gold px-6 py-3 text-[13px] font-bold text-navy hover:bg-[#F0CB51]"
          >
            <MessageCircle aria-hidden="true" className="h-4 w-4" />
            Enviar por WhatsApp
          </button>
          <button
            type="submit"
            data-channel="correo"
            onClick={() => setCanal('correo')}
            className="inline-flex min-h-[53px] items-center justify-center gap-3 rounded-[2px] border border-navy bg-transparent px-6 py-3 text-[13px] font-bold text-navy hover:bg-navy hover:text-white"
          >
            <Mail aria-hidden="true" className="h-4 w-4" />
            Enviar por correo electrónico
          </button>
        </div>

        <p
          id="estado-formulario"
          role="status"
          aria-live="polite"
          className="mt-4 text-[13px] text-body"
        >
          {estado}
        </p>

        {mensajePreparado && (
          <div className="mt-5">
            <label
              htmlFor="mensaje-preparado"
              className="mb-2 block text-[13px] font-bold text-navy"
            >
              Mensaje preparado
            </label>
            <textarea
              ref={mensajeRef}
              id="mensaje-preparado"
              readOnly
              rows={7}
              value={mensajePreparado}
              className="mb-3 block w-full rounded-[2px] border border-[#BAC1CD] bg-paper px-3.5 py-3 text-sm text-navy"
            />
            <button
              type="button"
              onClick={copiarMensaje}
              className="inline-flex min-h-[53px] items-center justify-center gap-3 rounded-[2px] border border-navy bg-transparent px-6 py-3 text-[13px] font-bold text-navy hover:bg-navy hover:text-white"
            >
              <Copy aria-hidden="true" className="h-4 w-4" />
              Copiar mensaje
            </button>
          </div>
        )}

        <p className="mt-5 text-xs text-body">
          No almacenamos ni enviamos datos desde un servidor. La solicitud se prepara en tu dispositivo y tú confirmas el envío.
        </p>
      </form>
    </div>
  );
}
