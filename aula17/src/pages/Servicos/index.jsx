import "./style.css";


export default function Servicos() {
    return (
        <section className="servicos">
            <h1>Serviços da Drogaria</h1>
            <p>Atendemos vocês com toda rapidez e cuidados necessários</p>


            <div className="grid cols-3">
                <div className="card">
                    <h3>Testes Rápidos de Saúde</h3>
                    <p>Realização de exames rápidos, como testes para Covid-19, dengue, colesterol, triglicerídeos, HIV, hepatites, entre outros.</p>
                </div>
                <div className="card">
                    <h3>Dispensação de Medicamentos</h3>
                    <p>Ato de fornecer medicamentos ao paciente com a devida orientação sobre o uso correto, horários, efeitos colaterais e possíveis interações.</p>
                </div>
                <div className="card">
                    <h3>Entrega Domiciliar</h3>
                    <p>Serviço de entrega de medicamentos e produtos de saúde na casa do cliente.</p>
                </div>
            </div>
        </section>
    );
}