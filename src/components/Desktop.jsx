import { useState } from 'react'
import MenuBar from './MenuBar'
import FolderWindow from './FolderWindow'
import './Desktop.css'

function Desktop() {
    const [windows, setWindows] = useState([
        {
            id: 1,
            type: 'folder',
            title: 'Empty Folder',
            position: { x: 150, y: 80 },
            size: { width: 400, height: 300 },
            zIndex: 1
        }
    ])
    const [maxZIndex, setMaxZIndex] = useState(1)

    const handleWindowFocus = (windowId) => {
        const newMaxZIndex = maxZIndex + 1
        setMaxZIndex(newMaxZIndex)
        setWindows(windows.map(w =>
            w.id === windowId ? { ...w, zIndex: newMaxZIndex } : w
        ))
    }

    const handleCloseWindow = (windowId) => {
        setWindows(windows.filter(w => w.id !== windowId))
    }

    return (
        <div className="desktop halftone-pattern">
            <MenuBar />

            <div className="desktop-content">
                {/* Render Windows */}
                {windows.map(window => {
                    if (window.type === 'folder') {
                        return (
                            <FolderWindow
                                key={window.id}
                                folderName={window.title}
                                itemCount={0}
                                initialPosition={window.position}
                                initialSize={window.size}
                                zIndex={window.zIndex}
                                onFocus={() => handleWindowFocus(window.id)}
                                onClose={() => handleCloseWindow(window.id)}
                            />
                        )
                    }
                    return null
                })}

                {/* Desktop Icons */}
                <div className="desktop-icons">
                    <div className="desktop-icon">
                        <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
                            {/* Trash Can Icon */}
                            <rect x="14" y="10" width="20" height="26" fill="white" stroke="black" strokeWidth="2" />
                            <rect x="12" y="8" width="24" height="4" fill="white" stroke="black" strokeWidth="2" />
                            <line x1="18" y1="16" x2="18" y2="30" stroke="black" strokeWidth="2" />
                            <line x1="24" y1="16" x2="24" y2="30" stroke="black" strokeWidth="2" />
                            <line x1="30" y1="16" x2="30" y2="30" stroke="black" strokeWidth="2" />
                            <rect x="20" y="36" width="8" height="4" fill="white" stroke="black" strokeWidth="2" />
                        </svg>
                        <div className="desktop-icon-label no-select">Trash</div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Desktop
