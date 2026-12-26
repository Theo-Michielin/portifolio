import './RequestStates.css'

export function RequestStates() {
  return (
    <figure className="request-states">
      <div className="request-states__flow">
        <p className="request-states__state">
          <strong>Carregando</strong>
          Avisa que a busca começou
        </p>
        <div className="request-states__outcomes">
          <p className="request-states__state request-states__state--success">
            <strong>Sucesso</strong>
            Mostra as tarefas
          </p>
          <p className="request-states__state request-states__state--error">
            <strong>Erro</strong>
            Explica o que houve e oferece “Tentar novamente”, que volta ao início
          </p>
        </div>
      </div>
      <figcaption>Os três estados que o hook useTasks entrega para a tela.</figcaption>
    </figure>
  )
}
