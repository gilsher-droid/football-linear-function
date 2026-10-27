class I18n {
  constructor({
    defaultLocale = "he",
    storageKey = "football-linear-function.locale",
    messages = {}
  } = {}) {
    this.defaultLocale = defaultLocale;
    this.storageKey = storageKey;
    this.messages = messages;
    this.supportedLocales =
      Object.keys(messages);
    this.locale = this.getStoredLocale();

    this.applyDocumentLanguage();
  }

  getStoredLocale() {
    const requested = new URLSearchParams(window.location.search).get("lang");
    if (this.supportedLocales.includes(requested)) {
      try { window.localStorage.setItem(this.storageKey, requested); } catch (_) {}
      return requested;
    }
    try {
      const storedLocale =
        window.localStorage.getItem(
          this.storageKey
        );

      if (
        this.supportedLocales.includes(
          storedLocale
        )
      ) {
        return storedLocale;
      }
    } catch (error) {
      // The activity still works when storage is unavailable.
    }

    return this.defaultLocale;
  }

  setLocale(locale) {
    if (
      !this.supportedLocales.includes(
        locale
      ) ||
      locale === this.locale
    ) {
      return;
    }

    this.locale = locale;

    try {
      window.localStorage.setItem(
        this.storageKey,
        locale
      );
    } catch (error) {
      // Language switching does not depend on persistence.
    }

    this.applyDocumentLanguage();
    this.translateDocument();

    window.dispatchEvent(
      new CustomEvent(
        "football-linear-function:localechange",
        {
          detail: {
            locale
          }
        }
      )
    );
  }

  applyDocumentLanguage() {
    document.documentElement.lang =
      this.locale;
    document.documentElement.dir =
      ["he", "ar"].includes(this.locale)
        ? "rtl"
        : "ltr";
  }

  t(key, replacements = {}) {
    const localeMessages =
      this.messages[this.locale] || {};
    const fallbackMessages =
      this.messages[
        this.defaultLocale
      ] || {};
    const template =
      localeMessages[key] ??
      fallbackMessages[key] ??
      key;

    return Object.entries(
      replacements
    ).reduce(
      (
        result,
        [replacementKey, value]
      ) =>
        result.replaceAll(
          `{${replacementKey}}`,
          String(value)
        ),
      template
    );
  }

  translateDocument() {
    document.title =
      this.t("meta.title");

    const description =
      document.querySelector(
        'meta[name="description"]'
      );

    if (description) {
      description.setAttribute(
        "content",
        this.t("meta.description")
      );
    }

    document
      .querySelectorAll(
        "[data-i18n]"
      )
      .forEach((element) => {
        element.textContent =
          this.t(
            element.dataset.i18n
          );
      });

    document
      .querySelectorAll(
        "[data-i18n-aria]"
      )
      .forEach((element) => {
        element.setAttribute(
          "aria-label",
          this.t(
            element.dataset.i18nAria
          )
        );
      });

    document
      .querySelectorAll(
        ".language-option"
      )
      .forEach((button) => {
        const isActive =
          button.dataset.locale ===
          this.locale;

        button.classList.toggle(
          "is-active",
          isActive
        );
        button.setAttribute(
          "aria-pressed",
          String(isActive)
        );
      });
  }
}

const messages = {
  ar: {
    "meta.title": "الدوال الخطية في كرة القدم | Fundamatics",
    "meta.description": "نشاط تفاعلي لاستكشاف المستقيمات والميل والزاوية والظل من خلال تسديدة أرضية نحو المرمى.",
    "header.aria": "الدوال الخطية في كرة القدم من Fundamatics",
    "header.title": "الدوال الخطية في كرة القدم",
    "header.subtitle": "يمتد محور x عبر عرض الملعب، ويتجه محور y نحو المرمى، وتقاس الزاوية انطلاقًا من الاتجاه الموجب لمحور x.",
    "header.home": "العودة إلى Fundamatics",
    "language.label": "اختر اللغة",
    "simulation.title": "تسديدة أرضية نحو المرمى",
    "simulation.scale": "نصف ملعب بمقياس حقيقي: ⁦68 × 52.5⁩ مترًا.",
    "simulation.badge": "نموذج المستقيم",
    "simulation.aria": "نصف ملعب كرة قدم بأبعاد قياسية مع محاور إحداثيات وكرة ولاعب ومرمى ومسار تسديدة",
    "simulation.goal": "المرمى",
    "legend.ball": "موضع الكرة",
    "legend.target": "نقطة الهدف",
    "legend.path": "مسار التسديدة",
    "actions.kick": "⚽ سدّد الكرة",
    "actions.reset": "إعادة ضبط",
    "simulation.instructions": "اسحب الكرة ونقطة الهدف. تُحدَّث المعادلة والزاوية والميل والظل بعد كل تغيير.",
    "math.equationTitle": "معادلة مسار التسديدة",
    "math.verticalExplanation": "التسديدة المستقيمة إلى مركز المرمى تمثل مستقيمًا رأسيًا.",
    "math.slope": "الميل",
    "math.angle": "الزاوية θ",
    "math.tangent": "⁦tan(θ)⁩",
    "math.pathLength": "طول المسار",
    "math.identityTitle": "العلاقة بين الميل وظل الزاوية",
    "math.verticalIdentity": "في المستقيم الرأسي: ⁦Δx = 0⁩، لذلك الميل غير معرّف",
    "math.undefined": "غير معرّف",
    "math.positiveSlope": "الميل موجب.",
    "math.negativeSlope": "الميل سالب.",
    "controls.ballTitle": "موضع الكرة",
    "controls.distance": "المسافة من المرمى",
    "controls.side": "الموضع الأفقي",
    "controls.targetTitle": "نقطة الهدف داخل المرمى",
    "controls.target": "موضع الهدف",
    "unit.meters": "⁦{value}⁩ م",
    "footer": "Fundamatics | رياضيات للحياة"
},
  he: {
    "meta.title": "פונקציה לינארית בכדורגל — Fundamatics",
    "meta.description": "יישומון אינטראקטיבי להמחשת ישרים, שיפוע, זווית וטנגנס באמצעות בעיטה שטוחה לשער.",
    "header.aria": "פונקציה לינארית בכדורגל מבית Fundamatics",
    "header.title": "פונקציה לינארית בכדורגל",
    "header.subtitle": "ציר x לרוחב המגרש, ציר y לכיוון השער, והזווית נמדדת מציר x החיובי.",
    "header.home": "חזרה ל־Fundamatics",
    "language.label": "בחירת שפה",
    "simulation.title": "בעיטה שטוחה לשער",
    "simulation.scale": "חצי מגרש בקנה מידה אמיתי: 68 × 52.5 מטר.",
    "simulation.badge": "מודל של ישר",
    "simulation.aria": "חצי מגרש כדורגל תקני עם מערכת צירים, כדור, שחקן, שער ומסלול בעיטה",
    "simulation.goal": "השער",
    "legend.ball": "מיקום הכדור",
    "legend.target": "נקודת היעד",
    "legend.path": "מסלול הבעיטה",
    "actions.kick": "⚽ בעט בכדור",
    "actions.reset": "איפוס",
    "simulation.instructions": "גררו את הכדור ואת נקודת היעד. בכל שינוי יתעדכנו המשוואה, הזווית, השיפוע והטנגנס.",
    "math.equationTitle": "משוואת מסלול הבעיטה",
    "math.verticalExplanation": "בעיטה ישרה למרכז השער היא ישר אנכי.",
    "math.slope": "שיפוע",
    "math.angle": "זווית θ",
    "math.tangent": "tan(θ)",
    "math.pathLength": "אורך המסלול",
    "math.identityTitle": "הקשר בין שיפוע לטנגנס",
    "math.verticalIdentity": "בישר אנכי: Δx = 0 ולכן השיפוע אינו מוגדר",
    "math.undefined": "לא מוגדר",
    "math.positiveSlope": "השיפוע חיובי.",
    "math.negativeSlope": "השיפוע שלילי.",
    "controls.ballTitle": "מיקום הכדור",
    "controls.distance": "מרחק מהשער",
    "controls.side": "מיקום לרוחב",
    "controls.targetTitle": "נקודת היעד בשער",
    "controls.target": "מיקום היעד",
    "unit.meters": "{value} מ׳",
    "footer": "Fundamatics — Maths for life"
  },

  en: {
    "meta.title": "Linear Functions in Football — Fundamatics",
    "meta.description": "An interactive activity for exploring lines, slope, angle, and tangent through a ground-level shot on goal.",
    "header.aria": "Linear Functions in Football by Fundamatics",
    "header.title": "Linear Functions in Football",
    "header.subtitle": "The x-axis runs across the pitch, the y-axis points toward the goal, and the angle is measured from the positive x-axis.",
    "header.home": "Back to Fundamatics",
    "language.label": "Choose language",
    "simulation.title": "A ground-level shot on goal",
    "simulation.scale": "A real-scale half pitch: 68 × 52.5 metres.",
    "simulation.badge": "Straight-line model",
    "simulation.aria": "A regulation half football pitch with coordinate axes, a ball, a player, a goal, and a shot path",
    "simulation.goal": "Goal",
    "legend.ball": "Ball position",
    "legend.target": "Target point",
    "legend.path": "Shot path",
    "actions.kick": "⚽ Kick the ball",
    "actions.reset": "Reset",
    "simulation.instructions": "Drag the ball and the target point. The equation, angle, slope, and tangent update after every change.",
    "math.equationTitle": "Shot-path equation",
    "math.verticalExplanation": "A straight shot to the centre of the goal is a vertical line.",
    "math.slope": "Slope",
    "math.angle": "Angle θ",
    "math.tangent": "tan(θ)",
    "math.pathLength": "Path length",
    "math.identityTitle": "The relationship between slope and tangent",
    "math.verticalIdentity": "For a vertical line: Δx = 0, so the slope is undefined",
    "math.undefined": "Undefined",
    "math.positiveSlope": "The slope is positive.",
    "math.negativeSlope": "The slope is negative.",
    "controls.ballTitle": "Ball position",
    "controls.distance": "Distance from goal",
    "controls.side": "Horizontal position",
    "controls.targetTitle": "Target point in the goal",
    "controls.target": "Target position",
    "unit.meters": "{value} m",
    "footer": "Fundamatics — Maths for life"
  }
};

window.i18n =
  new I18n({
    messages
  });

i18n.translateDocument();
