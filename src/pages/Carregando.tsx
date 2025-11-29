

const Carregando = () => {
    return (
        <div className="loader-container">
            <div className="loader">
                <div className="loader-circle"></div>
                <div className="loader-circle"></div>
                <div className="loader-circle"></div>
            </div>
            <div className="loading-text">CARREGANDO...</div>
            <div className="loading-subtext">Por favor, aguarde</div>
        </div>
    )
}

export default Carregando