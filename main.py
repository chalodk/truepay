import os
import sys
from flask import Flask, request, jsonify, send_from_directory
from flask_cors import CORS
from calculadora import CalculadoraAcuerdos

app = Flask(__name__, static_folder=os.path.join(os.path.dirname(__file__), 'static'))
app.config['SECRET_KEY'] = 'asdf#FGSgvasgf$5$WGT'

# Habilitar CORS para permitir requests desde el frontend
CORS(app)

# Instanciar la calculadora
calculadora = CalculadoraAcuerdos()

@app.route('/api/calcular', methods=['POST'])
def calcular_acuerdo():
    try:
        datos = request.get_json()
        
        if not datos:
            return jsonify({
                'success': False,
                'error': 'No se recibieron datos'
            }), 400
        
        # Calcular el acuerdo
        resultado = calculadora.calcular_acuerdo_completo(datos)
        
        return jsonify({
            'success': True,
            'data': resultado
        })
        
    except ValueError as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 400
    except Exception as e:
        return jsonify({
            'success': False,
            'error': f'Error interno del servidor: {str(e)}'
        }), 500

@app.route('/api/configuracion-defecto', methods=['GET'])
def configuracion_defecto():
    try:
        config_default = {
            'sueldo_base_vigente': 529000,
            'precio_trato': 400,
            'rendimiento_promedio': 80,
            'unidad_medida': 'Plantas',
            'colacion': 1000,
            'movilizacion': 0,
            'desgaste_herramientas': 0,
            'transporte': 4500,
            'epp': 148,
            'otros': 0,
            'relacion_mayor_mes': True
        }
        
        return jsonify({
            'success': True,
            'data': config_default
        })
        
    except Exception as e:
        return jsonify({
            'success': False,
            'error': f'Error interno del servidor: {str(e)}'
        }), 500

@app.route('/api/sensibilidad', methods=['POST'])
def analizar_sensibilidad():
    try:
        datos = request.get_json()
        
        if not datos or 'datos_base' not in datos or 'variable' not in datos:
            return jsonify({
                'success': False,
                'error': 'Datos incompletos para análisis de sensibilidad'
            }), 400
        
        datos_base = datos['datos_base']
        variable = datos['variable']
        porcentajes = datos.get('porcentajes', [-10, -5, 0, 5, 10])
        
        resultado = calculadora.analizar_sensibilidad(datos_base, variable, porcentajes)
        
        return jsonify({
            'success': True,
            'data': resultado
        })
        
    except Exception as e:
        return jsonify({
            'success': False,
            'error': f'Error en análisis de sensibilidad: {str(e)}'
        }), 500

@app.route('/', defaults={'path': ''})
@app.route('/<path:path>')
def serve(path):
    static_folder_path = app.static_folder
    if static_folder_path is None:
        return "Static folder not configured", 404

    if path != "" and os.path.exists(os.path.join(static_folder_path, path)):
        return send_from_directory(static_folder_path, path)
    else:
        index_path = os.path.join(static_folder_path, 'index.html')
        if os.path.exists(index_path):
            return send_from_directory(static_folder_path, 'index.html')
        else:
            return "index.html not found", 404

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=8000, debug=True)