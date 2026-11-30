# Herramientas geográficas

La primera herramienta es validate_registry.py. Usa exclusivamente la biblioteca estándar de Python y comprueba el registro nacional, las referencias a fuentes, la jerarquía territorial y las puertas del flujo de trabajo.

Desde la raíz del repositorio:

- python tools/geography/validate_registry.py
- python -m unittest discover -s tests -p "test_geography_registry.py" -v

La importación de geometrías y las auditorías espaciales automatizadas se añadirán cuando se seleccionen las fuentes, formatos y tolerancias adecuados.