const PLANILHA_PUB_CSV = "https://docs.google.com/spreadsheets/d/e/2PACX-1vTmnJ1EOGHVC8fH0Umt6o3CqPQiXAV6wYlRp5aoLwnfCfOaHK6f9Z5mMoyoZZstDJye9vitA5KhFQE-/pub?output=csv"; 
function normalizar(ch) { 
 if(!ch) return ""; 
 return String(ch) 
 .normalize('NFD') 
 .replace(/[\u0300-\u036f]/g, '') 
 .replace(/\s+/g, ' ') 
 .trim()
 .toLowerCase(); 
} 
const CAMPOS_ESPERADOS = { 
 'titulo': 'Título', 
 'título': 'Título', 
 'autor': 'Autor', 
 'editora': 'Editora', 
 'ano de publicacao': 'Ano de Publicação', 
 'ano de publicação': 'Ano de Publicação', 
 'ano': 'Ano de Publicação', 
 'origem': 'Origem', 
 'autorizacao': 'Autorização', 
 'autorização': 'Autorização' 
}; 
function mapearLinhaComCampos(row) { 
 const result = { 
 'Título': '', 'Autor': '', 'Editora': '', 
 'Ano de Publicação': '', 'Origem': '', 'Autorização': '' 
 }; 
 Object.keys(row).forEach(rawKey => { 
 const nk = normalizar(rawKey); 
 const valor = row[rawKey]; 
 if(CAMPOS_ESPERADOS[nk]) { 
 result[CAMPOS_ESPERADOS[nk]] = valor; 
 } 
 }); 
 return result; 
} 
function mostrarErro(msg) { 
 const corpo = document.getElementById('corpo-tabela'); 
 corpo.innerHTML = `<tr><td colspan="6" style="color:red">${msg}</td></tr>`; } 
function renderizar(lista) { 
 const corpo = document.getElementById('corpo-tabela'); 
 corpo.innerHTML = ''; 
 lista.forEach(item => { 
 const tr = document.createElement('tr'); 
 tr.innerHTML = ` 
 <td>${item['Título']}</td> 
 <td>${item['Autor']}</td> 
 <td>${item['Editora']}</td> 
 <td>${item['Ano de Publicação']}</td> 
 <td>${item['Origem']}</td> 
 <td>${item['Autorização']}</td> 
 `; 
 corpo.appendChild(tr);
 }); 
} 
async function carregarAcervo() { 
 if(PLANILHA_PUB_CSV.includes('COLE_AQUI')) { 
 mostrarErro('Adicione o link da planilha no script.js!'); 
 return; 
 } 
 try { 
 const resp = await fetch(PLANILHA_PUB_CSV); 
 const csvText = await resp.text(); 
 const parsed = Papa.parse(csvText, { header: true, skipEmptyLines: true });  const lista = parsed.data.map(row => mapearLinhaComCampos(row));  renderizar(lista); 
 document.getElementById('filtro').addEventListener('input', e => {  const termo = e.target.value.toLowerCase(); 
 const filtrado = lista.filter(l => 
 Object.values(l).join(' ').toLowerCase().includes(termo) 
 ); 
 renderizar(filtrado); 
 }); 
 } catch(e) { 
 mostrarErro('Erro ao carregar planilha. Confira o link.'); 
 } 
} 
carregarAcervo(); 
