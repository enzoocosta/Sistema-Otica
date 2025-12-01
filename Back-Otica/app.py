import os
from flask import Flask, jsonify, request, send_from_directory
from flask_sqlalchemy import SQLAlchemy
from flask_cors import CORS
from flask_jwt_extended import (
    create_access_token, 
    get_jwt_identity, 
    jwt_required, 
    JWTManager,
    current_user,
    get_jwt
)
from werkzeug.security import generate_password_hash, check_password_hash
from werkzeug.utils import secure_filename
from datetime import datetime

# --- Configuração da Aplicação ---
app = Flask(__name__)
CORS(app)
app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///otica_hideki.db'
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
app.config['JWT_SECRET_KEY'] = 'minha-chave-super-secreta-agora-vai-123' 
app.config['UPLOAD_FOLDER'] = 'uploads/receitas'
app.config['MAX_CONTENT_LENGTH'] = 16 * 1024 * 1024

db = SQLAlchemy(app)
jwt = JWTManager() # Deixamos o init_app para depois

# --- Modelos (Sem alteração) ---
class User(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    nome = db.Column(db.String(100), nullable=False)
    email = db.Column(db.String(100), unique=True, nullable=False)
    password_hash = db.Column(db.String(128), nullable=False)
    telefone = db.Column(db.String(20))
    cpf = db.Column(db.String(14), unique=True)
    cidade = db.Column(db.String(100))
    estado = db.Column(db.String(50))
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    prescriptions = db.relationship('Prescription', backref='user', lazy=True)
    
    def set_password(self, password):
        self.password_hash = generate_password_hash(password)
    
    def check_password(self, password):
        return check_password_hash(self.password_hash, password)
    
    def to_dict(self):
        return { 
            'id': self.id, 'nome': self.nome, 'email': self.email, 
            'telefone': self.telefone, 'cpf': self.cpf, 'cidade': self.cidade, 
            'estado': self.estado 
        }

class Admin(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    username = db.Column(db.String(80), unique=True, nullable=False)
    password_hash = db.Column(db.String(128), nullable=False)
    
    def set_password(self, password):
        self.password_hash = generate_password_hash(password)
    
    def check_password(self, password):
        return check_password_hash(self.password_hash, password)

class Prescription(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, db.ForeignKey('user.id'), nullable=False)
    filename = db.Column(db.String(255), nullable=False)
    filepath = db.Column(db.String(255), nullable=False)
    status = db.Column(db.String(50), default='Novo')
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    user_nome = db.Column(db.String(100))
    user_email = db.Column(db.String(100))
    user_telefone = db.Column(db.String(20))
    user_cpf = db.Column(db.String(14))
    user_cidade = db.Column(db.String(100))
    user_estado = db.Column(db.String(50))
    
    def to_dict(self):
        return { 
            'id': self.id, 'user_id': self.user_id, 'filename': self.filename, 
            'status': self.status, 'created_at': self.created_at.isoformat(), 
            'user_nome': self.user_nome, 'user_email': self.user_email, 
            'user_telefone': self.user_telefone, 'user_cpf': self.user_cpf, 
            'user_cidade': self.user_cidade, 'user_estado': self.user_estado 
        }

# --- (Fim dos Modelos) ---


# --- MUDANÇA: User Loader ---
@jwt.user_lookup_loader
def user_lookup_callback(_jwt_header, jwt_data):
    """
    Esta função é chamada pelo @jwt_required() automaticamente.
    Ela pega a 'identity' (o 'sub' do token) e retorna o objeto do usuário.
    """
    identity = jwt_data["sub"]
    
    if not isinstance(identity, dict):
        return None # Token inválido
    
    role = identity.get("role")
    user_id = identity.get("id")

    if role == "user":
        return User.query.get(user_id)
    if role == "admin":
        return Admin.query.get(user_id)
    
    return None # Se o role não for 'user' ou 'admin'

# --- FIM DA MUDANÇA ---



@app.route('/auth/register', methods=['POST'])
def register_user():
    data = request.get_json()
    if not data or not data.get('email') or not data.get('password') or not data.get('nome'):
        return jsonify({"msg": "Campos 'nome', 'email' e 'password' são obrigatórios"}), 400
    if User.query.filter_by(email=data['email']).first():
        return jsonify({"msg": "Email já cadastrado"}), 400
    if data.get('cpf') and User.query.filter_by(cpf=data['cpf']).first():
        return jsonify({"msg": "CPF já cadastrado"}), 400
    new_user = User(
        email=data['email'],
        nome=data['nome'],
        telefone=data.get('telefone'),
        cpf=data.get('cpf'),
        cidade=data.get('cidade'),
        estado=data.get('estado')
    )
    new_user.set_password(data['password'])
    db.session.add(new_user)
    db.session.commit()
    return jsonify({"msg": "Usuário registrado com sucesso"}), 201

@app.route('/auth/login', methods=['POST'])
def login_user():
    data = request.get_json()
    user = User.query.filter_by(email=data.get('email')).first()
    if not user or not user.check_password(data.get('password')):
        return jsonify({"msg": "Email ou senha inválidos"}), 401
    access_token = create_access_token(identity={'id': user.id, 'role': 'user'})
    return jsonify(access_token=access_token)


@app.route('/auth/me', methods=['GET'])
@jwt_required()
def get_me():
    """Puxa informações do usuário logado (Req 4)"""
    if not current_user or not isinstance(current_user, User):
        return jsonify({"msg": "Não autorizado"}), 403
    return jsonify(current_user.to_dict()), 200




@app.route('/prescription/submit', methods=['POST'])
@jwt_required()
def submit_prescription():
    return jsonify({"msg": "TESTE DE SUCESSO DO NOVO CÓDIGO"}), 200
    """Envia receita (Req 2 e 3)"""
    
    # 1. Autenticação: Garante que é um usuário logado
    if not current_user or not isinstance(current_user, User):
        return jsonify({"msg": "Apenas clientes podem enviar receitas"}), 403

    # 2. Validação do Arquivo
    if 'file' not in request.files:
        return jsonify({"msg": "Nenhum arquivo enviado"}), 400
    file = request.files['file']
    if file.filename == '':
        return jsonify({"msg": "Nenhum arquivo selecionado"}), 400

    # 3. (NOVO) Obter os dados manuais do formulário
    # O React está enviando isso via FormData
    data = request.form
    user_nome = data.get('nome')
    user_email = data.get('email')
    user_telefone = data.get('telefone')
    user_cpf = data.get('cpf')
    user_cidade = data.get('cidade')
    user_estado = data.get('estado')

    # Validação básica dos campos manuais
    if not all([user_nome, user_email, user_cpf]):
         return jsonify({"msg": "Nome, email e CPF são obrigatórios no formulário."}), 400

    # 4. Salvar o arquivo
    if file:
        # Usar o ID do usuário logado para o nome do arquivo
        filename = secure_filename(f"{current_user.id}_{datetime.utcnow().timestamp()}_{file.filename}")
        filepath = os.path.join(app.config['UPLOAD_FOLDER'], filename)
        file.save(filepath)

        # 5. (MODIFICADO) Criar a prescrição
        new_prescription = Prescription(
            # Associar ao usuário logado
            user_id=current_user.id, 
            
            # Info do arquivo
            filename=filename,
            filepath=filepath,
            status='Novo',
            
            # Usar os dados MANUAIS do formulário
            user_nome=user_nome,
            user_email=user_email,
            user_telefone=user_telefone,
            user_cpf=user_cpf,
            user_cidade=user_cidade,
            user_estado=user_estado
        )
        db.session.add(new_prescription)
        db.session.commit()

        return jsonify({"msg": "Receita enviada com sucesso!"}), 201
    
    # Fallback caso 'if file:' falhe (o que não deve acontecer)
    return jsonify({"msg": "Erro ao processar arquivo."}), 500



# --- Rotas de Admin (Login) ---
@app.route('/admin/login', methods=['POST'])
def login_admin():
    data = request.get_json()
    admin = Admin.query.filter_by(username=data.get('username')).first()
    if not admin or not admin.check_password(data.get('password')):
        return jsonify({"msg": "Usuário ou senha de admin inválidos"}), 401
    access_token = create_access_token(identity={'id': admin.id, 'role': 'admin'})
    return jsonify(access_token=access_token)


# --- MUDANÇA: Decorator admin_required ---
def admin_required():
    """Decorator para rotas de admin"""
    def wrapper(fn):
        @jwt_required()
        def decorator(*args, **kwargs):
            if not current_user or not isinstance(current_user, Admin):
                return jsonify({"msg": "Acesso restrito a administradores"}), 403
            return fn(*args, **kwargs)
        decorator.__name__ = fn.__name__
        return decorator
    return wrapper
# --- FIM DA MUDANÇA ---


# --- Rotas Admin (Dashboard, etc.) ---
@app.route('/admin/dashboard', methods=['GET'])
@admin_required()
def get_dashboard_data():
    query = Prescription.query
    if 'cpf' in request.args:
        query = query.filter(Prescription.user_cpf.ilike(f"%{request.args['cpf']}%"))
    if 'nome' in request.args:
        query = query.filter(Prescription.user_nome.ilike(f"%{request.args['nome']}%"))
    if 'estado' in request.args:
        query = query.filter(Prescription.user_estado.ilike(f"%{request.args['estado']}%"))
    if 'cidade' in request.args:
        query = query.filter(Prescription.user_cidade.ilike(f"%{request.args['cidade']}%"))
    if 'email' in request.args:
        query = query.filter(Prescription.user_email.ilike(f"%{request.args['email']}%"))
    if 'telefone' in request.args:
        query = query.filter(Prescription.user_telefone.ilike(f"%{request.args['telefone']}%"))
    
    sort_by = request.args.get('sort_by', 'mais_recente')
    if sort_by == 'mais_antigo':
        query = query.order_by(Prescription.created_at.asc())
    else:
        query = query.order_by(Prescription.created_at.desc())

    prescriptions = query.all()
    return jsonify([p.to_dict() for p in prescriptions]), 200

@app.route('/admin/prescription/<int:id>/status', methods=['PUT'])
@admin_required()
def update_prescription_status(id):
    prescription = Prescription.query.get_or_404(id)
    data = request.get_json()
    new_status = data.get('status')

    valid_statuses = ['Novo', 'Analisando', 'Cancelado', 'Concluído']
    if not new_status or new_status not in valid_statuses:
        return jsonify({"msg": f"Status inválido. Use um de: {', '.join(valid_statuses)}"}), 400

    if prescription.status == 'Novo' and new_status == 'Analisando':
        prescription.status = new_status
        db.session.commit()
        return jsonify(prescription.to_dict()), 200
    elif prescription.status == 'Analisando' and new_status == 'Novo':
        prescription.status = new_status
        db.session.commit()
        return jsonify(prescription.to_dict()), 200
    elif prescription.status != 'Novo' and new_status == 'Analisando':
        return jsonify({"msg": f"Não é possível alterar para 'Analisando'. Status atual: {prescription.status}"}), 409
    
    prescription.status = new_status
    db.session.commit()
    return jsonify(prescription.to_dict()), 200

@app.route('/uploads/receitas/<filename>')
@admin_required()
def get_uploaded_file(filename):
    return send_from_directory(app.config['UPLOAD_FOLDER'], filename)

def create_initial_admin():
    with app.app_context():
        if Admin.query.count() == 0:
            print("Criando admin padrão...")
            admin = Admin(username='admin')
            admin.set_password('admin123')
            db.session.add(admin)
            db.session.commit()
            print("Admin 'admin' com senha 'admin123' criado.")

# --- Execução da Aplicação (O Pulo do Gato) ---
if not os.path.exists(app.config['UPLOAD_FOLDER']):
    os.makedirs(app.config['UPLOAD_FOLDER'])

if __name__ == '__main__':
    with app.app_context():
        db.create_all()
    
    jwt.init_app(app) # Inicialize o JWT aqui
    print(f"!!! Chave JWT em uso: {app.config['JWT_SECRET_KEY']} !!!")
    
    create_initial_admin()
    app.run(debug=True, port=5000)
else:
    # Isso é o que o 'flask run' usa.
    jwt.init_app(app)
    print(f"!!! Chave JWT (PROD) em uso: {app.config['JWT_SECRET_KEY']} !!!")