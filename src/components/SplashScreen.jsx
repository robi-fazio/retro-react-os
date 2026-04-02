import './SplashScreen.css'

function SplashScreen({ onStart }) {
    return (
        <div className="splash-screen halftone-pattern">
            <div className="splash-content window-border">
                <div className="splash-icon">
                    <svg width="60" height="60" viewBox="0 0 60 60" fill="none">
                        {/* Classic Mac Icon - Simplified */}
                        <rect x="10" y="5" width="40" height="50" fill="white" stroke="black" strokeWidth="2" />
                        <rect x="10" y="5" width="40" height="8" fill="black" />
                        <rect x="15" y="18" width="8" height="8" fill="black" />
                        <rect x="27" y="18" width="8" height="8" fill="black" />
                        <rect x="39" y="18" width="8" height="8" fill="black" />
                        <rect x="18" y="32" width="24" height="2" fill="black" />
                        <circle cx="30" cy="45" r="3" fill="black" />
                    </svg>
                </div>
                <h1 className="splash-title no-select">Welcome to My Life's Dashboard! RetroOS</h1>
                <button className="splash-button" onClick={onStart}>
                    Start
                </button>
            </div>
        </div>
    )
}

export default SplashScreen
