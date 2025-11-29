
const Ranking = () => {
    return (
        <div>
            <h1 className="title">Ranking</h1>
            <div className="lista">

                <div className="top3">
                    <h1>Top 3</h1>
                    <div className="usuario">
                        <h3>Thalyson</h3>
                        <div className="listasClass" style={{ display: 'flex', alignItems: 'center' }}>
                            <div className="barra">
                                <div className={ 100 === 100 ? "progressoCom" :"progresso"} style={{ width: '100%' }}></div>
                            </div>
                            <p className="porcentagem">100%</p>
                        </div>
                    </div>
                    <div className="usuario">
                        <h3>Thalyson</h3>
                        <div className="listasClass" style={{ display: 'flex', alignItems: 'center' }}>
                            <div className="barra">
                                <div className={ 100 === 100 ? "progressoCom" :"progresso"} style={{ width: '100%' }}></div>
                            </div>
                            <p className="porcentagem">100%</p>
                        </div>
                    </div>
                    <div className="usuario">
                        <h3>Thalyson</h3>
                        <div className="listasClass" style={{ display: 'flex', alignItems: 'center' }}>
                            <div className="barra">
                                <div className={ 100 === 100 ? "progressoCom" :"progresso"} style={{ width: '100%' }}></div>
                            </div>
                            <p className="porcentagem">100%</p>
                        </div>
                    </div>

                </div>

                <div className="restantes">
                    <h1>Classificações</h1>

                    <div className="usuario">
                        <h3>Thalyson</h3>
                        <div className="listasClass" style={{ display: 'flex', alignItems: 'center' }}>
                            <div className="barra">
                                <div className="progresso" style={{ width: '70%' }}></div>
                            </div>
                            <p className="porcentagem">70%</p>
                        </div>
                    </div>
                    <div className="usuario">
                        <h3>Thalyson</h3>
                        <div className="listasClass" style={{ display: 'flex', alignItems: 'center' }}>
                            <div className="barra">
                                <div className="progresso" style={{ width: '64%' }}></div>
                            </div>
                            <p className="porcentagem">64%</p>
                        </div>
                    </div>
                    <div className="usuario">
                        <h3>Thalyson</h3>
                        <div className="listasClass" style={{ display: 'flex', alignItems: 'center' }}>
                            <div className="barra">
                                <div className="progresso" style={{ width: '36%' }}></div>
                            </div>
                            <p className="porcentagem">36%</p>
                        </div>
                    </div>
                    <div className="usuario">
                        <h3>Thalyson</h3>
                        <div className="listasClass" style={{ display: 'flex', alignItems: 'center' }}>
                            <div className="barra">
                                <div className="progresso" style={{ width: '34%' }}></div>
                            </div>
                            <p className="porcentagem">34%</p>
                        </div>
                    </div>
                    <div className="usuario">
                        <h3>Thalyson</h3>
                        <div className="listasClass" style={{ display: 'flex', alignItems: 'center' }}>
                            <div className="barra">
                                <div className="progresso" style={{ width: '20%' }}></div>
                            </div>
                            <p className="porcentagem">20%</p>
                        </div>
                    </div>

                </div>

            </div>
        </div>
    )
}

export default Ranking