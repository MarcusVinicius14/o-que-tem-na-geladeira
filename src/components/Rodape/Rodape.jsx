import './Rodape.css';

export default function Rodape() {
  return (
    <footer className="rodape">
      <div className="container rodape__conteudo">
        <p>🧊 O que tem na geladeira? · MVP de Front-end Avançado · PUC-Rio</p>
        <p className="rodape__nota">Receitas e ingredientes carregados de arquivos JSON locais (API simulada).</p>
      </div>
    </footer>
  );
}
