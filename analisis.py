import pandas as pd
import json
import numpy as np

# =========================
# LEER CSV
# =========================

df = pd.read_csv("datos.csv")

# =========================
# LIMPIAR DATOS
# =========================

df["peso"] = pd.to_numeric(df["peso"], errors="coerce")
df["altura"] = pd.to_numeric(df["altura"], errors="coerce")
df["velocidad"] = pd.to_numeric(df["velocidad"], errors="coerce")

df = df.dropna()

# =========================
# ESTADISTICAS BASICAS
# =========================

media = float(df["velocidad"].mean())
mediana = float(df["velocidad"].median())
moda = float(df["velocidad"].mode()[0])

# =========================
# FRECUENCIAS
# =========================

frecuencia_color = df["color"].value_counts()

frecuencia_relativa = df["color"].value_counts(normalize=True)

frecuencia_acumulada = df["color"].value_counts().cumsum()

# =========================
# FUNCION ESTADISTICAS
# =========================

def obtener_stats(columna):

    return {

        "min": float(columna.min()),
        "max": float(columna.max()),
        "mean": float(columna.mean()),
        "mediana": float(columna.median()),
        "std": float(columna.std()),
        "var": float(columna.var()),

        "percentiles": {
            "25": float(columna.quantile(0.25)),
            "50": float(columna.quantile(0.50)),
            "75": float(columna.quantile(0.75))
        }
    }

# =========================
# STATS GENERALES
# =========================

stats = {
    "peso": obtener_stats(df["peso"]),
    "altura": obtener_stats(df["altura"]),
    "velocidad": obtener_stats(df["velocidad"])
}

# =========================
# CORRELACION
# =========================

correlacion = {

    "peso_altura":
        float(df["peso"].corr(df["altura"])),

    "peso_velocidad":
        float(df["peso"].corr(df["velocidad"])),

    "altura_velocidad":
        float(df["altura"].corr(df["velocidad"]))
}

# =========================
# OUTLIERS
# =========================

Q1 = df["velocidad"].quantile(0.25)
Q3 = df["velocidad"].quantile(0.75)

IQR = Q3 - Q1

outliers = df[
    (df["velocidad"] < Q1 - 1.5 * IQR) |
    (df["velocidad"] > Q3 + 1.5 * IQR)
]

# =========================
# RANKING
# =========================

ranking_velocidad = df.sort_values(
    by="velocidad",
    ascending=False
).head(10)

# =========================
# INFORMACION GENERAL
# =========================

info_general = {

    "total_registros": int(len(df)),

    "total_colores":
        int(df["color"].nunique()),

    "color_mas_frecuente":
        str(df["color"].mode()[0]),

    "velocidad_maxima":
        float(df["velocidad"].max()),

    "velocidad_minima":
        float(df["velocidad"].min())
}

# =========================
# JSON FINAL
# =========================

resultados = {

    "media": round(media, 2),

    "mediana": round(mediana, 2),

    "moda": round(moda, 2),

    "frecuencia_color":
        {k: int(v)
         for k, v
         in frecuencia_color.to_dict().items()},

    "frecuencia_relativa":
        {k: float(v)
         for k, v
         in frecuencia_relativa.to_dict().items()},

    "frecuencia_acumulada":
        {k: int(v)
         for k, v
         in frecuencia_acumulada.to_dict().items()},

    "stats": stats,

    "correlacion": correlacion,

    "info_general": info_general,

    "outliers":
        outliers.to_dict(orient="records"),

    "ranking_velocidad":
        ranking_velocidad.to_dict(orient="records"),

    "datos":
        df.to_dict(orient="records")
}

# =========================
# GUARDAR JSON
# =========================

with open("resultados.json", "w") as f:

    json.dump(
        resultados,
        f,
        indent=4
    )

print("✅ JSON avanzado generado correctamente.")