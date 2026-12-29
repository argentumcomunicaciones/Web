export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {});
  const { title, price, redirectType } = body;
  const ACCESS_TOKEN = process.env.MP_ACCESS_TOKEN || "APP_USR-8187149980772984-110913-289b1d7b68c5796732c14b56687a80e5-26195356";

  // Validación estricta del cupón exclusivo de Classroom en backend (evita manipulación de precios)
  const rawCoupon = typeof (body.coupon ?? body.cupon) === 'string'
    ? (body.coupon ?? body.cupon).trim().toUpperCase()
    : '';
  const hasClassroomCoupon = rawCoupon === 'CLASSROOM30';

  const CATALOG_PRICES_ARS = {
    'curso-1-vivo': hasClassroomCoupon ? 42000 : 60000,
    'curso-1': 45000,
    'curso-2': 45000,
    'master-pack-48': 30000
  };

  const rawBodyCourses = Array.isArray(body.courses) ? [...new Set(body.courses)] : [];
  const isLiveCourseRedirect = redirectType === 'curso-1-vivo' || redirectType === 'curso-vivo' || redirectType === 'curso-c1-vivo';
  const hasLiveCourse = isLiveCourseRedirect || rawBodyCourses.includes('curso-1-vivo');

  // Cálculo seguro de precio en servidor para ítems del catálogo
  let computedUnitPrice = null;
  if (rawBodyCourses.length > 0 && rawBodyCourses.every(id => Object.prototype.hasOwnProperty.call(CATALOG_PRICES_ARS, id))) {
    computedUnitPrice = rawBodyCourses.reduce((sum, id) => sum + CATALOG_PRICES_ARS[id], 0);
  } else if (isLiveCourseRedirect) {
    computedUnitPrice = CATALOG_PRICES_ARS['curso-1-vivo'];
  } else if (redirectType === 'curso-1' || redirectType === 'curso-c1' || redirectType === 'c1' || redirectType === 'curso-2' || redirectType === 'curso-c2' || redirectType === 'c2') {
    computedUnitPrice = 45000;
  } else if (redirectType === 'asesoria' || redirectType === 'consultoria' || redirectType === 'guia-megapack') {
    computedUnitPrice = 30000;
  }

  const finalUnitPrice = computedUnitPrice !== null ? computedUnitPrice : Number(price);

  // Enrutamiento post-pago individual
  let successUrl = "https://electrolabeducativa.com.ar";
  let modalidad = hasLiveCourse ? 'vivo' : (body.modalidad || '');
  if (redirectType === 'asesoria' || redirectType === 'consultoria') {
    successUrl = "https://electrolabeducativa.com.ar/gracias-consultoria.html";
  } else if (redirectType === 'guias') {
    successUrl = "https://electrolabeducativa.com.ar/gracias-guias.html";
  } else if (redirectType && redirectType.startsWith('guia-')) {
    const itemKey = redirectType.replace('guia-', '');
    successUrl = `https://electrolabeducativa.com.ar/gracias-guias.html?item=${itemKey}`;
  } else if (isLiveCourseRedirect || (rawBodyCourses.length === 1 && rawBodyCourses[0] === 'curso-1-vivo')) {
    modalidad = 'vivo';
    const liveMonto = CATALOG_PRICES_ARS['curso-1-vivo'];
    successUrl = `https://electrolabeducativa.com.ar/gracias-curso.html?curso=c1&modalidad=vivo&monto=${liveMonto}${hasClassroomCoupon ? '&cupon=CLASSROOM30' : ''}`;
  } else if (redirectType && (redirectType.startsWith('curso') || redirectType === 'c1' || redirectType === 'c2')) {
    if (redirectType === 'curso-1' || redirectType === 'curso-c1' || redirectType === 'c1') {
      successUrl = "https://electrolabeducativa.com.ar/gracias-curso.html?curso=c1&monto=45000";
    } else if (redirectType === 'curso-2' || redirectType === 'curso-c2' || redirectType === 'c2') {
      successUrl = "https://electrolabeducativa.com.ar/gracias-curso.html?curso=c2&monto=45000";
    } else if (redirectType.startsWith('curso-')) {
      const cursoKey = redirectType.replace('curso-', '');
      successUrl = `https://electrolabeducativa.com.ar/gracias-curso.html?curso=${cursoKey}&monto=${finalUnitPrice || 45000}`;
    } else {
      successUrl = `https://electrolabeducativa.com.ar/gracias-curso.html?monto=${finalUnitPrice || 45000}`;
    }
  }

  // Detección de cursos para metadata y provisión de accesos automáticos
  let courses = [];
  if (rawBodyCourses.length > 0) {
    courses = [...new Set(
      rawBodyCourses
        .filter(c => c !== 'master-pack-48')
        .map(c => (c === 'curso-1-vivo' ? 'curso-1' : c))
    )];
  } else if (isLiveCourseRedirect || redirectType === 'curso-1' || redirectType === 'curso-c1' || redirectType === 'c1') {
    courses = ['curso-1'];
  } else if (redirectType === 'curso-2' || redirectType === 'curso-c2' || redirectType === 'c2') {
    courses = ['curso-2'];
  } else if (redirectType && redirectType.startsWith('curso')) {
    const t = (title || '').toLowerCase();
    if (t.includes('curso 1') || t.includes('introducción')) courses.push('curso-1');
    if (t.includes('curso 2') || t.includes('diodos')) courses.push('curso-2');
    if (courses.length === 0) courses = ['curso-1'];
  }

  const preferenceData = {
    items: [
      {
        title: title || "Servicio Educativo ElectroLab",
        unit_price: finalUnitPrice,
        quantity: 1,
        currency_id: "ARS"
      }
    ],
    back_urls: {
      success: successUrl,
      pending: "https://electrolabeducativa.com.ar",
      failure: "https://electrolabeducativa.com.ar"
    },
    auto_return: "approved",
    notification_url: "https://electrolabeducativa.com.ar/api/webhook-mp",
    metadata: {
      courses: courses,
      modalidad: modalidad,
      coupon: hasClassroomCoupon ? 'CLASSROOM30' : '',
      redirect_type: redirectType || '',
      item_title: title || ''
    },
    external_reference: JSON.stringify({
      courses: courses,
      modalidad: modalidad,
      coupon: hasClassroomCoupon ? 'CLASSROOM30' : '',
      redirectType: redirectType || '',
      title: title || ''
    })
  };

  try {
    const response = await fetch("https://api.mercadopago.com/checkout/preferences", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${ACCESS_TOKEN}`
      },
      body: JSON.stringify(preferenceData)
    });

    const data = await response.json();
    if (data.init_point) {
      return res.status(200).json({ init_point: data.init_point });
    } else {
      console.error("Error MP API:", data);
      return res.status(500).json({ error: "Error creando preferencia", details: data });
    }
  } catch (err) {
    console.error("Fetch error:", err);
    return res.status(500).json({ error: "Error interno del servidor" });
  }
}
