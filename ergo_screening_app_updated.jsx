import React, { useEffect, useMemo, useRef, useState } from "react";

const dangerCatalog = [
  {
    id: "lifting",
    title: "Levantamiento y transporte manual",
    norm: "ISO 11228-1",
    intro: "Se activa cuando hay levantamiento, descenso o transporte manual de objetos de 3 kg o más.",
    keyQuestion: "¿Hay levantamiento/descenso manual o transporte de un objeto de 3 kg o más?",
    keyField: "hasLifting",
    preliminary: [
      "Temperatura extrema",
      "Suelo resbaladizo, irregular, inestable o inclinado",
      "Espacio insuficiente",
      "La carga dificulta la visión",
      "Centro de gravedad inestable",
      "Bordes, salientes o superficies peligrosas",
      "Superficies demasiado frías o calientes",
      "La tarea dura más de 8 horas al día",
    ],
    acceptable: [
      "Carga entre 3 y 5 kg, cerca del cuerpo, sin torsión y entre caderas-hombros, hasta 5 levantamientos/min",
      "Carga entre 5.1 y 10 kg, cerca del cuerpo, sin torsión y entre caderas-hombros, hasta 1 levantamiento/min",
      "No hay cargas mayores de 10 kg",
    ],
    critical: [
      "Manos al inicio o fin por encima de 175 cm o debajo de 0 cm",
      "Desplazamiento vertical mayor a 175 cm",
      "Carga más allá del alcance máximo del brazo",
      "Torsión extrema del cuerpo sin mover los pies",
      "Más de 15 levantamientos/min en duración corta",
      "Más de 12 levantamientos/min en duración media",
      "Más de 8 levantamientos/min en duración larga",
      "Carga excede límites de referencia",
      "Masa acumulada transportada crítica en 8 horas",
    ],
    methodologyHint: "Profundizar con ISO 11228-1 o ecuación NIOSH según el contexto.",
  },
  {
    id: "pushpull",
    title: "Empujar y jalar",
    norm: "ISO 11228-2",
    intro: "Se activa cuando se empujan o jalan cargas con las dos manos o con todo el cuerpo.",
    keyQuestion: "¿Hay acciones de empujar o jalar cargas con las dos manos o con todo el cuerpo?",
    keyField: "hasPushPull",
    preliminary: [
      "Suelo resbaladizo, agrietado, desigual o con pendiente",
      "Trayectoria restringida o limitada",
      "Temperatura ambiental demasiado alta",
      "Objeto o carro limita la visión o el movimiento",
      "Objeto inestable",
      "Superficies afiladas o elementos sobresalientes",
      "Ruedas gastadas, rotas o mal mantenidas",
      "Ruedas inadecuadas para la condición de trabajo",
    ],
    acceptable: [
      "Fuerza ligera o esfuerzo percibido bajo",
      "Duración hasta 8 horas/día",
      "Altura de agarre entre cadera y mitad del pecho",
      "Tronco erguido sin torsión ni flexión",
      "Manos al frente y dentro del ancho de hombros",
    ],
    critical: [
      "Fuerza inicial muy alta o sostenida muy alta",
      "Tronco con torsión o flexión marcada",
      "Esfuerzo desigual o descontrolado",
      "Manos fuera del ancho de hombros o detrás del cuerpo",
      "Altura de agarre >150 cm o <60 cm",
      "Componente vertical de resistencia",
      "Duración mayor a 8 horas/día",
    ],
    methodologyHint: "Profundizar con ISO 11228-2 y medición o estimación de fuerza.",
  },
  {
    id: "repetitive",
    title: "Movimientos repetitivos de extremidades superiores",
    norm: "ISO 11228-3",
    intro: "Se activa cuando hay tareas repetitivas por 1 hora o más en el turno o cuando se repiten las mismas acciones por más del 50% del tiempo.",
    keyQuestion: "¿Hay una o más tareas repetitivas de extremidades superiores durante 1 hora o más en el turno?",
    keyField: "hasRepetitive",
    preliminary: [],
    acceptable: [
      "Miembros superiores trabajan menos del 50% del tiempo total",
      "Codos debajo del hombro casi todo el tiempo",
      "Fuerza moderada solo por no más de 1 hora",
      "Sin picos de fuerza importantes",
      "Pausas de al menos 8 minutos cada 2 horas",
      "Tarea repetitiva menor de 8 horas/día",
    ],
    critical: [
      "Acciones tan rápidas que no pueden contarse directamente",
      "Uno o ambos brazos al nivel del hombro o más durante la mitad o más del tiempo",
      "Agarre tipo pinza con dedos >80% del tiempo",
      "Picos de fuerza importantes",
      "Recuperación insuficiente o pausas escasas",
    ],
    methodologyHint: "Profundizar con ISO 11228-3, OCRA checklist o método equivalente.",
  },
  {
    id: "postures",
    title: "Posturas estáticas o incómodas",
    norm: "ISO 11226",
    intro: "Se activa cuando hay posturas mantenidas más de 4 segundos y repetidas en una parte importante del tiempo de trabajo.",
    keyQuestion: "¿Hay posturas estáticas o incómodas mantenidas más de 4 segundos y repetidas?",
    keyField: "hasPostures",
    preliminary: [],
    acceptable: [
      "No hay inclinación sostenida de cabeza o cuello",
      "No hay tronco inclinado o girado sin apoyo",
      "No hay brazos por encima del hombro por tiempo importante",
      "No hay muñecas en postura extrema mantenida",
      "No hay cuclillas o rodillas sostenidas repetidamente",
    ],
    critical: [
      "Cuello muy flexionado, extendido o lateralizado de forma sostenida",
      "Tronco inclinado o girado de forma sostenida y repetida",
      "Brazos elevados durante parte importante del ciclo",
      "Muñecas desviadas o extremas mantenidas",
      "Cuclillas o rodillas repetidas con permanencia",
    ],
    methodologyHint: "Profundizar con ISO 11226 y, según el caso, RULA o REBA.",
  },
  {
    id: "forces",
    title: "Aplicación de fuerzas",
    norm: "UNE-EN 1005-3 / evaluación específica",
    intro: "Se activa cuando el puesto exige accionar controles, mandos, herramientas o pedales usando fuerza.",
    keyQuestion: "¿El trabajo exige aplicar fuerza con manos, dedos, pies o piernas?",
    keyField: "hasForces",
    preliminary: [
      "La herramienta o control carece de buen agarre",
      "La fuerza se aplica en postura incómoda",
      "La frecuencia de aplicación es alta",
      "No hay apoyos o descansos suficientes",
    ],
    acceptable: [
      "La fuerza es ligera u ocasional",
      "No genera dolor ni fatiga importante",
      "La postura se mantiene neutra la mayor parte del tiempo",
      "Hay variación y pausas",
    ],
    critical: [
      "La fuerza es intensa o sostenida",
      "Se requiere pinza fuerte o presión con dedos repetida",
      "Hay dolor, temblor o fatiga marcada",
      "La fuerza se combina con repetición o postura forzada",
    ],
    methodologyHint: "Profundizar con UNE-EN 1005-3 y evaluación específica de fuerza manual.",
  },
];

const emptyEval = {
  empresa: "",
  sede: "",
  puesto: "",
  area: "",
  trabajador: "",
  evaluador: "",
  fecha: new Date().toISOString().slice(0, 10),
  descripcion: "",
  turno: "Diurno",
  tiempoObservado: "",
  hasLifting: false,
  hasPushPull: false,
  hasRepetitive: false,
  hasPostures: false,
  hasForces: false,
};

function scoreDanger(active, prelim, acceptable, critical) {
  if (!active) return { state: "No aplica", level: 0, tone: "slate" };
  if (critical > 0) return { state: "Crítico", level: 3, tone: "red" };
  if (acceptable >= 3 && prelim === 0) return { state: "Aceptable", level: 1, tone: "green" };
  return { state: "Presente / revisar a detalle", level: 2, tone: "amber" };
}

function cx(...classes) {
  return classes.filter(Boolean).join(" ");
}

function Icon({ symbol, className = "", ariaLabel = "" }) {
  return (
    <span className={cx("inline-flex items-center justify-center", className)} aria-hidden={ariaLabel ? undefined : true} aria-label={ariaLabel || undefined}>
      {symbol}
    </span>
  );
}

function Panel({ children, className = "" }) {
  return <div className={cx("rounded-[28px] border border-violet-100 bg-white shadow-sm", className)}>{children}</div>;
}

function PanelHeader({ icon, title, right }) {
  return (
    <div className="flex flex-col gap-3 border-b border-slate-100 p-5 md:flex-row md:items-center md:justify-between">
      <div className="flex items-center gap-2 text-xl font-semibold text-slate-900">
        {icon}
        <span>{title}</span>
      </div>
      {right}
    </div>
  );
}

function TextInput(props) {
  return <input {...props} className={cx("w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-violet-400 focus:ring-2 focus:ring-violet-100", props.className)} />;
}

function TextArea(props) {
  return <textarea {...props} className={cx("w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-violet-400 focus:ring-2 focus:ring-violet-100", props.className)} />;
}

function SelectInput({ value, onChange, options }) {
  return (
    <select value={value} onChange={(e) => onChange(e.target.value)} className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-violet-400 focus:ring-2 focus:ring-violet-100">
      {options.map((opt) => (
        <option key={opt} value={opt}>{opt}</option>
      ))}
    </select>
  );
}

function Button({ children, variant = "primary", className = "", ...props }) {
  const styles = {
    primary: "bg-violet-600 text-white hover:bg-violet-700",
    secondary: "bg-slate-800 text-white hover:bg-slate-900",
    outline: "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50",
    danger: "bg-red-600 text-white hover:bg-red-700",
  };
  return <button {...props} className={cx("inline-flex items-center justify-center gap-2 rounded-2xl px-4 py-3 text-sm font-medium transition", styles[variant], className)} />;
}

function Badge({ tone = "slate", children }) {
  const tones = {
    slate: "bg-slate-100 text-slate-700 border-slate-200",
    violet: "bg-violet-50 text-violet-700 border-violet-200",
    red: "bg-red-50 text-red-700 border-red-200",
    amber: "bg-amber-50 text-amber-700 border-amber-200",
    green: "bg-emerald-50 text-emerald-700 border-emerald-200",
  };
  return <span className={cx("inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium", tones[tone])}>{children}</span>;
}

function CheckRow({ id, label, checked, onChange }) {
  return (
    <label htmlFor={id} className="flex cursor-pointer items-start gap-3 rounded-2xl p-2 hover:bg-slate-50">
      <input id={id} type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} className="mt-1 h-4 w-4 accent-violet-600" />
      <span className="text-sm leading-5 text-slate-700">{label}</span>
    </label>
  );
}

function BinaryChoice({ value, onChange }) {
  return (
    <div className="grid grid-cols-2 gap-2">
      <button
        type="button"
        onClick={() => onChange(true)}
        className={cx(
          "rounded-2xl border px-4 py-3 text-sm font-semibold transition",
          value ? "border-violet-600 bg-violet-600 text-white" : "border-slate-200 bg-white text-slate-700 hover:bg-violet-50"
        )}
      >
        SI
      </button>
      <button
        type="button"
        onClick={() => onChange(false)}
        className={cx(
          "rounded-2xl border px-4 py-3 text-sm font-semibold transition",
          value === false ? "border-slate-800 bg-slate-800 text-white" : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
        )}
      >
        NO
      </button>
    </div>
  );
}

function StepFooter({ onBack, onNext, backLabel = "Anterior", nextLabel = "SIGUIENTE", showBack = true, showNext = true }) {
  return (
    <div className="mt-6 flex flex-col gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:justify-between">
      <div>
        {showBack ? (
          <Button variant="outline" onClick={onBack}>
            <Icon symbol="←" className="h-4 w-4" ariaLabel="anterior" />
            {backLabel}
          </Button>
        ) : null}
      </div>
      <div>
        {showNext ? (
          <Button onClick={onNext}>
            {nextLabel}
            <Icon symbol="→" className="h-4 w-4" ariaLabel="continuar" />
          </Button>
        ) : null}
      </div>
    </div>
  );
}

export default function App() {
  const videoRef = useRef(null);
  const mediaRecorderRef = useRef(null);
  const streamRef = useRef(null);
  const [tab, setTab] = useState("evaluacion");
  const [evalData, setEvalData] = useState(emptyEval);
  const [notes, setNotes] = useState("");
  const [files, setFiles] = useState([]);
  const [evidenceError, setEvidenceError] = useState("");
  const [captures, setCaptures] = useState([]);
  const [cameraOpen, setCameraOpen] = useState(false);
  const [recording, setRecording] = useState(false);
  const uploadInputRef = useRef(null);
  const [checkMap, setCheckMap] = useState(() => {
    const initial = {};
    dangerCatalog.forEach((d) => {
      initial[d.id] = {
        preliminary: d.preliminary.map(() => false),
        acceptable: d.acceptable.map(() => false),
        critical: d.critical.map(() => false),
        observation: "",
      };
    });
    return initial;
  });

  useEffect(() => {
    return () => stopCamera();
  }, []);

  const activeCount = useMemo(() => dangerCatalog.filter((d) => evalData[d.keyField]).length, [evalData]);

  const results = useMemo(() => dangerCatalog.map((d) => {
    const group = checkMap[d.id];
    return {
      ...d,
      ...scoreDanger(evalData[d.keyField], group.preliminary.filter(Boolean).length, group.acceptable.filter(Boolean).length, group.critical.filter(Boolean).length),
      preliminaryCount: group.preliminary.filter(Boolean).length,
      acceptableCount: group.acceptable.filter(Boolean).length,
      criticalCount: group.critical.filter(Boolean).length,
      observation: group.observation,
    };
  }), [checkMap, evalData]);

  const summary = useMemo(() => ({
    critical: results.filter((r) => r.level === 3),
    review: results.filter((r) => r.level === 2),
    acceptable: results.filter((r) => r.level === 1),
  }), [results]);

  const ergonomicMap = useMemo(() => results.map((r) => ({
    id: r.id,
    title: r.title,
    norm: r.norm,
    state: r.state,
    tone: r.tone,
    exhaustive: r.level >= 2,
    methodology: r.level >= 2 ? r.methodologyHint : "No se requiere evaluación exhaustiva inmediata; mantener seguimiento y control operativo.",
    priorityLabel: r.level === 3 ? "Sí, prioridad alta" : r.level === 2 ? "Sí, evaluación exhaustiva" : r.level === 1 ? "Seguimiento" : "No aplica",
  })), [results]);

  const dangerChartData = useMemo(() => {
    return results
      .filter((r) => r.level > 0)
      .map((r) => {
        const total = Math.max(r.preliminary.length + r.acceptable.length + r.critical.length, 1);
        const matched = r.preliminaryCount + r.acceptableCount + r.criticalCount;
        const percentage = Math.max(r.level === 3 ? 85 : r.level === 2 ? 55 : 25, Math.round((matched / total) * 100));
        return {
          id: r.id,
          label: r.title,
          percentage: Math.min(100, percentage),
          tone: r.tone,
        };
      })
      .sort((a, b) => b.percentage - a.percentage);
  }, [results]);

  const filledGeneral = [
    evalData.empresa,
    evalData.sede,
    evalData.puesto,
    evalData.area,
    evalData.trabajador,
    evalData.evaluador,
    evalData.descripcion,
    evalData.tiempoObservado,
  ].filter(Boolean).length;
  const progress = Math.min(100, Math.round(((filledGeneral + activeCount) / 13) * 100));

  async function startCamera() {
    try {
      if (!navigator.mediaDevices?.getUserMedia) {
        alert("Este navegador no permite acceso a cámara desde esta vista.");
        return;
      }
      const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
      streamRef.current = stream;
      if (videoRef.current) videoRef.current.srcObject = stream;
      setCameraOpen(true);
    } catch (error) {
      alert("No se pudo acceder a la cámara o micrófono. Revisa permisos del navegador o usa la carga de archivos.");
    }
  }

  function stopCamera() {
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== "inactive") {
      mediaRecorderRef.current.stop();
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    setRecording(false);
    setCameraOpen(false);
  }

  function takePhoto() {
    if (!videoRef.current || !videoRef.current.videoWidth) {
      setEvidenceError("No se pudo tomar la foto. Usa la opción CARGAR ARCHIVO si tu navegador restringe la cámara.");
      return;
    }
    const photoCount = [...captures, ...files].filter((item) => item.type === "photo").length;
    if (photoCount >= 5) {
      setEvidenceError("Solo se pueden registrar máximo 5 fotos por evaluación.");
      return;
    }
    const canvas = document.createElement("canvas");
    canvas.width = videoRef.current.videoWidth;
    canvas.height = videoRef.current.videoHeight;
    const ctx = canvas.getContext("2d");
    ctx.drawImage(videoRef.current, 0, 0);
    const dataUrl = canvas.toDataURL("image/png");
    setEvidenceError("");
    setCaptures((prev) => [{ type: "photo", url: dataUrl, name: `foto-${prev.length + 1}.png` }, ...prev]);
  }

  function startRecording() {
    if (!streamRef.current || typeof MediaRecorder === "undefined") {
      alert("La grabación de video no está disponible en este navegador.");
      return;
    }
    const chunks = [];
    const recorder = new MediaRecorder(streamRef.current);
    mediaRecorderRef.current = recorder;
    recorder.ondataavailable = (e) => {
      if (e.data?.size > 0) chunks.push(e.data);
    };
    recorder.onstop = () => {
      const blob = new Blob(chunks, { type: "video/webm" });
      const url = URL.createObjectURL(blob);
      setCaptures((prev) => [{ type: "video", url, name: `video-${prev.length + 1}.webm` }, ...prev]);
    };
    recorder.start();
    setRecording(true);
  }

  function stopRecording() {
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== "inactive") mediaRecorderRef.current.stop();
    setRecording(false);
  }

  function updateEval(key, value) {
    setEvalData((prev) => ({ ...prev, [key]: value }));
  }

  function toggleItem(dangerId, section, index, checked) {
    setCheckMap((prev) => ({
      ...prev,
      [dangerId]: {
        ...prev[dangerId],
        [section]: prev[dangerId][section].map((item, i) => (i === index ? checked : item)),
      },
    }));
  }

  function updateObservation(dangerId, observation) {
    setCheckMap((prev) => ({ ...prev, [dangerId]: { ...prev[dangerId], observation } }));
  }

  function handleUpload(event) {
    const selected = Array.from(event.target.files || []);
    const currentPhotoCount = [...captures, ...files].filter((item) => item.type === "photo").length;
    const incomingPhotoCount = selected.filter((file) => file.type.startsWith("image")).length;

    if (currentPhotoCount + incomingPhotoCount > 5) {
      setEvidenceError(`Solo se permiten máximo 5 fotos. Actualmente tienes ${currentPhotoCount} y estás intentando cargar ${incomingPhotoCount}.`);
      event.target.value = "";
      return;
    }

    const mapped = selected.map((file) => ({
      name: file.name,
      type: file.type.startsWith("video") ? "video" : "photo",
      url: URL.createObjectURL(file),
      size: file.size,
    }));
    setEvidenceError("");
    setFiles((prev) => [...mapped, ...prev]);
    event.target.value = "";
  }

  function removeEvidence(index, source) {
    if (source === "captures") setCaptures((prev) => prev.filter((_, i) => i !== index));
    if (source === "files") setFiles((prev) => prev.filter((_, i) => i !== index));
  }

  function openUploadDialog() {
    uploadInputRef.current?.click();
  }

  function resetForm() {
    stopCamera();
    setTab("evaluacion");
    setEvalData({ ...emptyEval, fecha: new Date().toISOString().slice(0, 10) });
    setNotes("");
    setEvidenceError("");
    setFiles([]);
    setCaptures([]);
    setCheckMap(() => {
      const initial = {};
      dangerCatalog.forEach((d) => {
        initial[d.id] = {
          preliminary: d.preliminary.map(() => false),
          acceptable: d.acceptable.map(() => false),
          critical: d.critical.map(() => false),
          observation: "",
        };
      });
      return initial;
    });
  }

  function exportReport() {
    const report = {
      datosGenerales: evalData,
      notasGenerales: notes,
      adjuntos: [...files, ...captures].map((f) => ({ nombre: f.name, tipo: f.type })),
      resultados: results.map((r) => ({
        peligro: r.title,
        norma: r.norm,
        estado: r.state,
        preliminaresMarcados: r.preliminaryCount,
        aceptablesMarcados: r.acceptableCount,
        criticosMarcados: r.criticalCount,
        observacion: r.observation,
        siguientePaso: r.methodologyHint,
      })),
      mapaErgonomico: ergonomicMap.map((item) => ({
        peligro: item.title,
        clasificacion: item.state,
        requiereEvaluacionExhaustiva: item.exhaustive ? "SI" : "NO",
        prioridad: item.priorityLabel,
        metodologiaRecomendada: item.methodology,
      })),
    };
    const blob = new Blob([JSON.stringify(report, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `screening-ergonomico-${evalData.puesto || "puesto"}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }

  function exportPrintableReport() {
    const evidenceItems = [...captures, ...files];
    const printableWindow = window.open("", "_blank", "width=1200,height=900");
    if (!printableWindow) {
      alert("No se pudo abrir la ventana de impresión. Revisa si el navegador bloqueó las ventanas emergentes.");
      return;
    }

    const generalRows = [
      ["Empresa", evalData.empresa || "-"],
      ["Sede", evalData.sede || "-"],
      ["Puesto", evalData.puesto || "-"],
      ["Área", evalData.area || "-"],
      ["Trabajador observado", evalData.trabajador || "-"],
      ["Evaluador", evalData.evaluador || "-"],
      ["Fecha", evalData.fecha || "-"],
      ["Turno", evalData.turno || "-"],
      ["Tiempo observado", evalData.tiempoObservado || "-"],
      ["Descripción", evalData.descripcion || "-"],
      ["Notas de evidencia", notes || "-"],
    ];

    const generalHtml = generalRows
      .map(([label, value]) => `<tr><th>${label}</th><td>${value}</td></tr>`)
      .join("");

    const questionsHtml = dangerCatalog
      .map((d) => `<tr><td>${d.title}</td><td>${evalData[d.keyField] ? "SI" : "NO"}</td><td>${d.keyQuestion}</td></tr>`)
      .join("");

    const resultsHtml = results
      .map((r) => {
        const source = checkMap[r.id];
        const selectedList = (items, flags) => items.filter((_, i) => flags[i]).map((item) => `<li>${item}</li>`).join("") || "<li>No marcado</li>";
        return `
          <section class="block">
            <h3>${r.title}</h3>
            <p><strong>Norma:</strong> ${r.norm}</p>
            <p><strong>Estado:</strong> ${r.state}</p>
            <p><strong>Factores adicionales:</strong></p>
            <ul>${selectedList(r.preliminary, source.preliminary)}</ul>
            <p><strong>Condiciones aceptables:</strong></p>
            <ul>${selectedList(r.acceptable, source.acceptable)}</ul>
            <p><strong>Condiciones críticas:</strong></p>
            <ul>${selectedList(r.critical, source.critical)}</ul>
            <p><strong>Observación:</strong> ${r.observation || "-"}</p>
            <p><strong>Siguiente paso:</strong> ${r.methodologyHint}</p>
          </section>
        `;
      })
      .join("");

    const evidenceHtml = evidenceItems.length
      ? evidenceItems
          .map((item) => {
            const media = item.type === "video"
              ? `<div class="media-tag">Video registrado: ${item.name}</div>`
              : `<img src="${item.url}" alt="${item.name}" />`;
            return `<div class="evidence-card">${media}<p>${item.name}</p></div>`;
          })
          .join("")
      : '<p>No se registraron evidencias.</p>';

    const priorityHtml = `
      <div class="summary-grid">
        <div class="summary-card critical"><h4>Críticos (${summary.critical.length})</h4>${summary.critical.map((item) => `<p>• ${item.title}</p>`).join("") || "<p>Sin peligros críticos detectados.</p>"}</div>
        <div class="summary-card review"><h4>Revisión detallada (${summary.review.length})</h4>${summary.review.map((item) => `<p>• ${item.title}</p>`).join("") || "<p>No hay peligros en esta categoría.</p>"}</div>
        <div class="summary-card acceptable"><h4>Aceptables (${summary.acceptable.length})</h4>${summary.acceptable.map((item) => `<p>• ${item.title}</p>`).join("") || "<p>No se registraron condiciones aceptables concluyentes.</p>"}</div>
      </div>
    `;

    const dangerMapHtml = ergonomicMap
      .map((item) => `
        <tr>
          <td>${item.title}</td>
          <td>${item.state}</td>
          <td>${item.exhaustive ? "SI" : "NO"}</td>
          <td>${item.priorityLabel}</td>
          <td>${item.methodology}</td>
        </tr>
      `)
      .join("");

    const chartRowsHtml = dangerChartData.length
      ? dangerChartData.map((item) => {
          const bg = item.tone === "red" ? "#4f81bd" : item.tone === "amber" ? "#4f81bd" : "#9ca3af";
          return `
            <div class="chart-row">
              <div class="chart-label">${item.label}</div>
              <div class="chart-bar-wrap">
                <div class="chart-bar" style="width:${item.percentage}%; background:${bg};"></div>
                <span class="chart-value">${item.percentage.toFixed(1)}%</span>
              </div>
            </div>
          `;
        }).join("")
      : "<p>No hay peligros marcados para graficar.</p>";

    printableWindow.document.write(`
      <html>
        <head>
          <title>Reporte ErgoScreen SST</title>
          <style>
            body { font-family: Arial, sans-serif; color: #1f2937; margin: 24px; }
            h1, h2, h3, h4 { margin: 0 0 10px; }
            h1 { color: #5b21b6; }
            h2 { margin-top: 28px; color: #374151; border-bottom: 2px solid #ede9fe; padding-bottom: 8px; }
            table { width: 100%; border-collapse: collapse; margin-top: 12px; }
            th, td { border: 1px solid #e5e7eb; padding: 10px; text-align: left; vertical-align: top; }
            th { background: #f5f3ff; width: 28%; }
            .block { border: 1px solid #e5e7eb; border-radius: 14px; padding: 16px; margin-top: 14px; page-break-inside: avoid; }
            .summary-grid { display: grid; grid-template-columns: 1fr; gap: 12px; }
            .summary-card { border-radius: 14px; padding: 16px; border: 1px solid; }
            .critical { background: #fef2f2; border-color: #fecaca; }
            .review { background: #fffbeb; border-color: #fde68a; }
            .acceptable { background: #ecfdf5; border-color: #a7f3d0; }
            .evidence-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px; }
            .evidence-card { border: 1px solid #e5e7eb; border-radius: 14px; padding: 12px; page-break-inside: avoid; }
            .evidence-card img { width: 100%; max-height: 240px; object-fit: cover; border-radius: 10px; }
            .media-tag { background: #f5f3ff; color: #5b21b6; border-radius: 10px; padding: 16px; font-weight: 600; }
            ul { margin-top: 8px; }
            .top-note { background: #f8fafc; border: 1px solid #e5e7eb; border-radius: 14px; padding: 14px; margin-top: 12px; }
            .chart-box { border: 1px solid #e5e7eb; border-radius: 14px; padding: 16px; margin-top: 14px; }
            .chart-row { display: grid; grid-template-columns: 240px 1fr; gap: 14px; align-items: center; margin-bottom: 14px; }
            .chart-label { font-size: 14px; color: #1e3a5f; }
            .chart-bar-wrap { position: relative; height: 26px; background: #eef2ff; border-radius: 6px; overflow: visible; }
            .chart-bar { height: 100%; border-radius: 6px; }
            .chart-value { position: absolute; right: -58px; top: 3px; font-size: 14px; color: #1e3a5f; }
            .danger-map-table td, .danger-map-table th { font-size: 13px; }
            .danger-yes { color: #991b1b; font-weight: 700; }
            .danger-no { color: #166534; font-weight: 700; }
            @media (max-width: 800px) { .chart-row { grid-template-columns: 1fr; } .chart-value { position: static; display: inline-block; margin-left: 8px; } }
            @media print {
              body { margin: 12mm; }
              .print-actions { display: none; }
            }
          </style>
        </head>
        <body>
          <div class="print-actions" style="margin-bottom:16px;">
            <button onclick="window.print()" style="background:#5b21b6;color:white;border:none;border-radius:10px;padding:10px 14px;cursor:pointer;">Imprimir / Guardar PDF</button>
          </div>
          <h1>Reporte completo ErgoScreen SST</h1>
          <div class="top-note">
            Este reporte integra todas las pantallas del aplicativo: datos generales, preguntas clave, evaluación por peligro, evidencias y priorización final.
          </div>

          <h2>1. Datos generales</h2>
          <table>${generalHtml}</table>

          <h2>2. Preguntas clave marcadas</h2>
          <table>
            <thead><tr><th>Peligro</th><th>Marcación</th><th>Pregunta</th></tr></thead>
            <tbody>${questionsHtml}</tbody>
          </table>

          <h2>3. Resultados por peligro ergonómico</h2>
          ${resultsHtml}

          <h2>4. Evidencias registradas</h2>
          <div class="evidence-grid">${evidenceHtml}</div>

          <h2>5. Priorización final</h2>
          ${priorityHtml}

          <h2>6. Mapa de los 5 peligros ergonómicos</h2>
          <table class="danger-map-table">
            <thead><tr><th>Peligro</th><th>Clasificación</th><th>¿Evaluación exhaustiva?</th><th>Prioridad</th><th>Metodología recomendada</th></tr></thead>
            <tbody>${dangerMapHtml}</tbody>
          </table>

          <h2>7. Gráfica resumen del puesto</h2>
          <div class="chart-box">${chartRowsHtml}</div>

          <h2>8. Texto sugerido de informe</h2>
          <div class="block">
            En la primera etapa de screening del puesto <strong>${evalData.puesto || "evaluado"}</strong>, se identificaron <strong>${summary.critical.length}</strong> peligros en condición crítica y <strong>${summary.review.length}</strong> peligros que requieren evaluación ergonómica más detallada. Esta revisión rápida no reemplaza una evaluación cuantitativa; sirve para priorizar la intervención y orientar la selección metodológica.
          </div>
        </body>
      </html>
    `);
    printableWindow.document.close();
  }

  const tabButton = (id, label) => (
    <button
      key={id}
      onClick={() => setTab(id)}
      className={cx(
        "rounded-2xl border px-4 py-3 text-sm font-medium transition",
        tab === id ? "border-violet-600 bg-violet-600 text-white" : "border-violet-100 bg-white text-slate-700 hover:bg-violet-50"
      )}
    >
      {label}
    </button>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-slate-50 to-violet-50 text-slate-800">
      <div className="mx-auto max-w-7xl p-4 md:p-8">
        <div className="mb-6 flex flex-col gap-4 rounded-[28px] border border-violet-100 bg-white/90 p-5 shadow-sm md:flex-row md:items-center md:justify-between">
          <div>
            <div className="mb-2 flex items-center gap-2 text-violet-700">
              <Icon symbol="✦" className="h-5 w-5" ariaLabel="destacado" />
              <span className="text-sm font-medium">Screening ergonómico inicial</span>
            </div>
            <h1 className="text-2xl font-bold tracking-tight md:text-4xl">ErgoScreen SST</h1>
            <p className="mt-2 max-w-3xl text-sm text-slate-600 md:text-base">
              Aplicativo web para una revisión rápida del puesto de trabajo. Ayuda a identificar peligros ergonómicos,
              priorizar focos de acción y orientar la metodología detallada posterior.
            </p>
          </div>
          <div className="w-full max-w-sm rounded-3xl border border-violet-100 bg-violet-50 p-4">
            <div className="mb-2 flex items-center justify-between text-sm">
              <span className="text-slate-600">Avance de evaluación</span>
              <span className="font-semibold text-violet-700">{progress}%</span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-violet-100">
              <div className="h-full rounded-full bg-violet-600" style={{ width: `${progress}%` }} />
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              <Badge tone="violet">{activeCount} peligros activados</Badge>
              <Badge>{files.length + captures.length} evidencias</Badge>
            </div>
          </div>
        </div>

        <div className="mb-4 grid grid-cols-2 gap-2 md:grid-cols-4">
          {tabButton("evaluacion", "1. Evaluación")}
          {tabButton("peligros", "2. Peligros")}
          {tabButton("evidencias", "3. Evidencias")}
          {tabButton("reporte", "4. Reporte")}
        </div>

        {tab === "evaluacion" && (
          <div className="grid gap-4 lg:grid-cols-[1.3fr_0.7fr]">
            <Panel>
              <PanelHeader icon={<Icon symbol="📝" className="h-5 w-5 text-violet-600" ariaLabel="formulario" />} title="Datos generales del puesto" />
              <div className="grid gap-4 p-5 md:grid-cols-2">
                <TextInput placeholder="Empresa" value={evalData.empresa} onChange={(e) => updateEval("empresa", e.target.value)} />
                <TextInput placeholder="Sede / local" value={evalData.sede} onChange={(e) => updateEval("sede", e.target.value)} />
                <TextInput placeholder="Puesto evaluado" value={evalData.puesto} onChange={(e) => updateEval("puesto", e.target.value)} />
                <TextInput placeholder="Área / proceso" value={evalData.area} onChange={(e) => updateEval("area", e.target.value)} />
                <TextInput placeholder="Trabajador observado" value={evalData.trabajador} onChange={(e) => updateEval("trabajador", e.target.value)} />
                <TextInput placeholder="Evaluador SST" value={evalData.evaluador} onChange={(e) => updateEval("evaluador", e.target.value)} />
                <TextInput type="date" value={evalData.fecha} onChange={(e) => updateEval("fecha", e.target.value)} />
                <SelectInput value={evalData.turno} onChange={(value) => updateEval("turno", value)} options={["Diurno", "Nocturno", "Mixto"]} />
                <TextInput placeholder="Tiempo observado (ej. 25 min)" value={evalData.tiempoObservado} onChange={(e) => updateEval("tiempoObservado", e.target.value)} />
                <div className="md:col-span-2">
                  <TextArea placeholder="Describe la tarea principal, herramientas, ciclos y contexto observado." value={evalData.descripcion} onChange={(e) => updateEval("descripcion", e.target.value)} className="min-h-[120px]" />
                </div>
              </div>
            </Panel>

            <Panel>
              <PanelHeader icon={<Icon symbol="🔎" className="h-5 w-5 text-violet-600" ariaLabel="búsqueda" />} title="Preguntas clave" />
              <div className="space-y-4 p-5">
                {dangerCatalog.map((d) => (
                  <div key={d.id} className="rounded-2xl border border-slate-200 p-3">
                    <p className="mb-2 text-sm font-medium text-slate-900">{d.title}</p>
                    <p className="mb-3 text-xs text-slate-500">{d.keyQuestion}</p>
                    <BinaryChoice value={evalData[d.keyField]} onChange={(value) => updateEval(d.keyField, value)} />
                  </div>
                ))}
                <div className="rounded-2xl bg-violet-50 p-3 text-sm text-slate-600">
                  El flujo usa preguntas clave y evaluación rápida para clasificar cada peligro en no aplica, aceptable, presente para revisión o crítico.
                </div>
                <StepFooter showBack={false} onNext={() => setTab("peligros")} nextLabel="SIGUIENTE" />
              </div>
            </Panel>
          </div>
        )}

        {tab === "peligros" && (
          <div className="space-y-4">
            {dangerCatalog.map((danger) => {
              const enabled = evalData[danger.keyField];
              const res = results.find((r) => r.id === danger.id);
              return (
                <Panel key={danger.id}>
                  <PanelHeader
                    title={danger.title}
                    right={<Badge tone={res?.tone}>{res?.state}</Badge>}
                  />
                  <div className="p-5 pt-0">
                    <p className="mb-1 mt-4 text-sm text-slate-600">{danger.intro}</p>
                    <p className="mb-4 text-xs font-medium text-violet-700">Norma base sugerida: {danger.norm}</p>
                    {!enabled ? (
                      <div className="rounded-2xl border border-dashed border-slate-200 bg-slate-50 p-4 text-sm text-slate-500">
                        Este peligro está marcado como no presente en preguntas clave.
                      </div>
                    ) : (
                      <>
                        <div className="grid gap-4 lg:grid-cols-3">
                          {[
                            ["preliminary", "Factores adicionales", danger.preliminary],
                            ["acceptable", "Condiciones aceptables", danger.acceptable],
                            ["critical", "Condiciones críticas", danger.critical],
                          ].map(([section, title, items]) => (
                            <div key={section} className="rounded-3xl border border-slate-200 p-4">
                              <h3 className="mb-3 font-semibold text-slate-900">{title}</h3>
                              <div className="space-y-1">
                                {items.length === 0 && <p className="text-sm text-slate-400">No aplica en esta fase.</p>}
                                {items.map((item, index) => (
                                  <CheckRow
                                    key={index}
                                    id={`${danger.id}-${section}-${index}`}
                                    label={item}
                                    checked={checkMap[danger.id][section][index]}
                                    onChange={(checked) => toggleItem(danger.id, section, index, checked)}
                                  />
                                ))}
                              </div>
                            </div>
                          ))}
                        </div>
                        <div className="mt-4">
                          <TextArea
                            placeholder="Observaciones del evaluador: postura observada, frecuencia, percepción de esfuerzo, hallazgos de foto/video y comentarios del trabajador."
                            value={checkMap[danger.id].observation}
                            onChange={(e) => updateObservation(danger.id, e.target.value)}
                            className="min-h-[110px]"
                          />
                        </div>
                      </>
                    )}
                  </div>
                </Panel>
              );
            })}
            <StepFooter onBack={() => setTab("evaluacion")} onNext={() => setTab("evidencias")} nextLabel="SIGUIENTE" />
          </div>
        )}

        {tab === "evidencias" && (
          <div className="grid gap-4 lg:grid-cols-[0.9fr_1.1fr]">
            <Panel>
              <PanelHeader icon={<Icon symbol="📷" className="h-5 w-5 text-violet-600" ariaLabel="cámara" />} title="Captura de foto y video" />
              <div className="space-y-4 p-5">
                <div className="flex flex-wrap gap-2">
                  {!cameraOpen ? (
                    <Button onClick={startCamera}><Icon symbol="📷" className="h-4 w-4" ariaLabel="cámara" /> Activar cámara</Button>
                  ) : (
                    <Button variant="outline" onClick={stopCamera}><Icon symbol="■" className="h-4 w-4" ariaLabel="cerrar" /> Cerrar cámara</Button>
                  )}
                  <>
                    <input ref={uploadInputRef} type="file" accept="image/*,video/*" multiple className="hidden" onChange={handleUpload} />
                    <Button type="button" variant="secondary" onClick={openUploadDialog}><Icon symbol="⤴" className="h-4 w-4" ariaLabel="subir" /> Subir foto o video</Button>
                  </>
                </div>

                <div className="overflow-hidden rounded-[28px] border border-slate-200 bg-slate-950">
                  <video ref={videoRef} autoPlay playsInline muted className="aspect-video w-full object-cover" />
                </div>

                {cameraOpen && (
                  <div className="flex flex-wrap gap-2">
                    <Button variant="outline" onClick={takePhoto}><Icon symbol="📷" className="h-4 w-4" ariaLabel="foto" /> Tomar foto</Button>
                    {!recording ? (
                      <Button onClick={startRecording}><Icon symbol="▶" className="h-4 w-4" ariaLabel="grabar" /> Grabar video</Button>
                    ) : (
                      <Button variant="danger" onClick={stopRecording}><Icon symbol="■" className="h-4 w-4" ariaLabel="detener" /> Detener grabación</Button>
                    )}
                  </div>
                )}

                <TextArea placeholder="Notas sobre la evidencia: ángulos útiles, plano lateral, plano frontal, ciclo capturado y comentario del trabajador." value={notes} onChange={(e) => setNotes(e.target.value)} className="min-h-[120px]" />
                <div className="rounded-2xl bg-slate-50 p-3 text-sm text-slate-600">
                  Usa el botón <strong>Subir foto o video</strong> para cargar archivos directamente desde el dispositivo y analizarlos dentro de la evaluación. Máximo permitido: <strong>5 fotos</strong> por evaluación. Los archivos cargados se visualizan en pantalla y se incluyen en el informe final.
                </div>
                {evidenceError ? <div className="rounded-2xl border border-red-200 bg-red-50 p-3 text-sm text-red-700">{evidenceError}</div> : null}
                <StepFooter onBack={() => setTab("peligros")} onNext={() => setTab("reporte")} nextLabel="SIGUIENTE" />
              </div>
            </Panel>

            <Panel>
              <PanelHeader icon={<Icon symbol="🎥" className="h-5 w-5 text-violet-600" ariaLabel="video" />} title="Galería de evidencias" />
              <div className="p-5">
                {[...captures, ...files].length === 0 ? (
                  <div className="rounded-2xl border border-dashed border-slate-200 bg-slate-50 p-8 text-center text-sm text-slate-500">
                    Aún no hay evidencias cargadas.
                  </div>
                ) : (
                  <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                    {captures.map((item, index) => (
                      <div key={`capture-${index}`} className="overflow-hidden rounded-3xl border border-slate-200 bg-white">
                        {item.type === "video" ? (
                          <video src={item.url} controls className="aspect-video w-full bg-slate-950 object-cover" />
                        ) : (
                          <img src={item.url} alt={item.name} className="aspect-video w-full object-cover" />
                        )}
                        <div className="space-y-2 p-3">
                          <p className="truncate text-sm font-medium">{item.name}</p>
                          <div className="flex items-center justify-between gap-2">
                            <Badge>{item.type === "video" ? "Video" : "Foto"}</Badge>
                            <button onClick={() => removeEvidence(index, "captures")} className="text-xs text-slate-500 hover:text-red-600">Eliminar</button>
                          </div>
                        </div>
                      </div>
                    ))}
                    {files.map((item, index) => (
                      <div key={`file-${index}`} className="overflow-hidden rounded-3xl border border-slate-200 bg-white">
                        {item.type === "video" ? (
                          <video src={item.url} controls className="aspect-video w-full bg-slate-950 object-cover" />
                        ) : (
                          <img src={item.url} alt={item.name} className="aspect-video w-full object-cover" />
                        )}
                        <div className="space-y-2 p-3">
                          <p className="truncate text-sm font-medium">{item.name}</p>
                          <div className="flex items-center justify-between gap-2">
                            <Badge>{item.type === "video" ? "Video" : "Foto"}</Badge>
                            <button onClick={() => removeEvidence(index, "files")} className="text-xs text-slate-500 hover:text-red-600">Eliminar</button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </Panel>
          </div>
        )}

        {tab === "reporte" && (
          <div className="grid gap-4 xl:grid-cols-[1fr_0.9fr]">
            <Panel>
              <PanelHeader
                icon={<Icon symbol="📄" className="h-5 w-5 text-violet-600" ariaLabel="reporte" />}
                title="Resultado del screening"
                right={
                  <div className="flex flex-wrap gap-2">
                    <Button variant="outline" onClick={resetForm}><Icon symbol="🗑" className="h-4 w-4" ariaLabel="borrar" /> Borrar e iniciar otro puesto</Button>
                    <Button onClick={exportPrintableReport}><Icon symbol="🖨" className="h-4 w-4" ariaLabel="imprimir" /> Descargar evaluación PDF</Button>
                  </div>
                }
              />
              <div className="space-y-4 p-5">
                {results.map((r) => (
                  <div key={r.id} className="rounded-3xl border border-slate-200 p-4">
                    <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
                      <div>
                        <p className="font-semibold">{r.title}</p>
                        <p className="text-sm text-slate-500">Norma de referencia: {r.norm}</p>
                      </div>
                      <Badge tone={r.tone}>{r.state}</Badge>
                    </div>
                    <div className="mt-3 grid gap-3 text-sm md:grid-cols-3">
                      <div className="rounded-2xl bg-slate-50 p-3">Factores adicionales: <strong>{r.preliminaryCount}</strong></div>
                      <div className="rounded-2xl bg-slate-50 p-3">Aceptables marcados: <strong>{r.acceptableCount}</strong></div>
                      <div className="rounded-2xl bg-slate-50 p-3">Críticos marcados: <strong>{r.criticalCount}</strong></div>
                    </div>
                    <div className="mt-3 rounded-2xl bg-violet-50 p-3 text-sm text-slate-700">
                      <strong>Siguiente paso:</strong> {r.methodologyHint}
                    </div>
                    {r.observation && <p className="mt-3 text-sm text-slate-600">Observación: {r.observation}</p>}
                  </div>
                ))}
              </div>
            </Panel>

            <div className="space-y-4">
              <Panel>
                <PanelHeader icon={<Icon symbol="🗺️" className="h-5 w-5 text-violet-600" ariaLabel="mapa" />} title="Mapa de los 5 peligros ergonómicos" />
                <div className="overflow-x-auto p-5">
                  <table className="w-full min-w-[760px] border-collapse text-left text-sm">
                    <thead>
                      <tr className="border-b border-slate-200 text-slate-500">
                        <th className="px-3 py-3 font-medium">Peligro</th>
                        <th className="px-3 py-3 font-medium">Clasificación</th>
                        <th className="px-3 py-3 font-medium">Evaluación exhaustiva</th>
                        <th className="px-3 py-3 font-medium">Prioridad</th>
                        <th className="px-3 py-3 font-medium">Metodología recomendada</th>
                      </tr>
                    </thead>
                    <tbody>
                      {ergonomicMap.map((item) => (
                        <tr key={item.id} className="border-b border-slate-100 align-top">
                          <td className="px-3 py-3 font-medium text-slate-900">{item.title}</td>
                          <td className="px-3 py-3"><Badge tone={item.tone}>{item.state}</Badge></td>
                          <td className="px-3 py-3">
                            <span className={cx("font-semibold", item.exhaustive ? "text-red-700" : "text-emerald-700")}>
                              {item.exhaustive ? "Sí" : "No"}
                            </span>
                          </td>
                          <td className="px-3 py-3 text-slate-700">{item.priorityLabel}</td>
                          <td className="px-3 py-3 text-slate-600">{item.methodology}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </Panel>

              <Panel>
                <PanelHeader icon={<Icon symbol="🛡️" className="h-5 w-5 text-violet-600" ariaLabel="priorización" />} title="Priorización y gráfica" />
                <div className="space-y-4 p-5 text-sm">
                  <div className="rounded-3xl border border-slate-200 bg-white p-4">
                    <h3 className="mb-4 font-semibold text-slate-900">Gráfica resumen del puesto</h3>
                    {dangerChartData.length === 0 ? (
                      <p className="text-slate-500">Aún no hay peligros suficientes marcados para construir la gráfica.</p>
                    ) : (
                      <div className="space-y-4">
                        {dangerChartData.map((item) => (
                          <div key={item.id} className="grid gap-2 md:grid-cols-[180px_1fr_64px] md:items-center">
                            <div className="text-sm leading-5 text-slate-700">{item.label}</div>
                            <div className="h-5 overflow-hidden rounded bg-slate-200">
                              <div className="h-full rounded bg-blue-500" style={{ width: `${item.percentage}%` }} />
                            </div>
                            <div className="text-sm font-semibold text-slate-700">{item.percentage.toFixed(1)}%</div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                  <div className="rounded-3xl border border-red-200 bg-red-50 p-4">
                    <div className="mb-2 flex items-center gap-2 font-semibold text-red-700"><Icon symbol="⚠️" className="h-4 w-4" ariaLabel="alerta" /> Críticos ({summary.critical.length})</div>
                    {summary.critical.length === 0 ? <p className="text-red-700/80">Sin peligros críticos detectados en esta primera revisión.</p> : summary.critical.map((item) => <p key={item.id} className="mt-1">• {item.title}</p>)}
                  </div>
                  <div className="rounded-3xl border border-amber-200 bg-amber-50 p-4">
                    <div className="mb-2 flex items-center gap-2 font-semibold text-amber-700"><Icon symbol="›" className="h-4 w-4" ariaLabel="siguiente" /> Presentes para evaluación detallada ({summary.review.length})</div>
                    {summary.review.length === 0 ? <p className="text-amber-700/80">Ninguno en esta categoría.</p> : summary.review.map((item) => <p key={item.id} className="mt-1">• {item.title}</p>)}
                  </div>
                  <div className="rounded-3xl border border-emerald-200 bg-emerald-50 p-4">
                    <div className="mb-2 flex items-center gap-2 font-semibold text-emerald-700"><Icon symbol="✅" className="h-4 w-4" ariaLabel="aprobado" /> Aceptables ({summary.acceptable.length})</div>
                    {summary.acceptable.length === 0 ? <p className="text-emerald-700/80">No se registraron condiciones aceptables concluyentes.</p> : summary.acceptable.map((item) => <p key={item.id} className="mt-1">• {item.title}</p>)}
                  </div>
                </div>
              </Panel>

              <Panel>
                <PanelHeader title="Texto sugerido para informe breve" />
                <div className="p-5">
                  <div className="rounded-3xl bg-slate-50 p-4 text-sm leading-6 text-slate-700">
                    En la primera etapa de screening del puesto <strong>{evalData.puesto || "evaluado"}</strong>, se identificaron <strong>{summary.critical.length}</strong> peligros en condición crítica y <strong>{summary.review.length}</strong> peligros que requieren evaluación ergonómica más detallada. Esta revisión rápida no reemplaza una evaluación cuantitativa; sirve para priorizar la intervención y orientar la selección metodológica.
                  </div>
                  <StepFooter onBack={() => setTab("evidencias")} showNext={false} />
                  <div className="mt-4 flex flex-wrap gap-3">
                    <Button variant="outline" onClick={resetForm}><Icon symbol="🗑" className="h-4 w-4" ariaLabel="borrar" /> Borrar datos e iniciar otro puesto</Button>
                    <Button onClick={exportPrintableReport}><Icon symbol="🖨" className="h-4 w-4" ariaLabel="imprimir" /> Descargar evaluación PDF</Button>
                  </div>
                </div>
              </Panel>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
