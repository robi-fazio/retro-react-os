import './MenuBar.css'

function MenuBar() {
    return (
        <div className="menu-bar no-select">
            <div className="menu-item apple-menu">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="white">
                    {/* Apple Logo Simplified */}
                    <path d="M11 2C11 2 10 1 9 2C8 3 8 4 8 4C8 4 7 4 6 3C5 2 4 2 4 2C4 2 2 3 2 6C2 9 4 14 6 14C7 14 7 13 8 13C9 13 9 14 10 14C12 14 14 9 14 6C14 3 12 2 11 2Z" />
                    <ellipse cx="10" cy="1" rx="1.5" ry="1" />
                </svg>
            </div>
            <div className="menu-item">File</div>
            <div className="menu-item">Edit</div>
            <div className="menu-item">View</div>
            <div className="menu-item">Special</div>
        </div>
    )
}

export default MenuBar
