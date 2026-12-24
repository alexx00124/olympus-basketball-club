import { ubicacion } from '@/content/contacto';
import { horarios } from '@/content/horarios';
import { CanalesOficiales } from './CanalesOficiales';

/** Panel lateral de canales oficiales y referencia de horarios. */
export function CanalesPanel() {
  return (
    <aside className="focus-on-dark bg-navy p-6 text-white sm:p-9 max-[520px]:p-[22px]">
      <h2 className="text-[2.9rem] max-[520px]:text-[2.4rem]">
        Conecta con nosotros
      </h2>
      <p className="mt-3 text-sm text-muted">
        Encuentra al club en sus canales oficiales.
      </p>

      <CanalesOficiales />

      <hr className="my-7 border-0 border-t border-[#485772]" />
      <p className="text-[0.77rem] font-bold tracking-[0.145em] text-gold uppercase">
        {ubicacion}
      </p>
      {horarios.length === 0 ? (
        <p className="mt-2 text-xs text-muted">
          Horarios de entrenamiento pendientes de confirmación.
        </p>
      ) : (
        <ul className="mt-3 grid gap-1.5 text-sm text-muted">
          {horarios.map((horario, index) => (
            <li key={`${horario.dia}-${horario.inicio}-${index}`}>
              <span className="font-bold text-white">{horario.dia}:</span> {horario.inicio} – {horario.fin}
              {horario.categoria ? ` · ${horario.categoria}` : ''}
            </li>
          ))}
        </ul>
      )}
    </aside>
  );
}
