import { useState, useRef, useEffect } from 'react'
import './Window.css'

function Window({
    title,
    initialPosition = { x: 100, y: 100 },
    initialSize = { width: 400, height: 300 },
    children,
    onClose,
    onFocus,
    zIndex = 1
}) {
    const [position, setPosition] = useState(initialPosition)
    const [size, setSize] = useState(initialSize)
    const [isDragging, setIsDragging] = useState(false)
    const [isResizing, setIsResizing] = useState(false)
    const [dragStart, setDragStart] = useState({ x: 0, y: 0 })
    const [resizeStart, setResizeStart] = useState({ x: 0, y: 0, width: 0, height: 0 })

    const windowRef = useRef(null)

    // Handle window dragging
    const handleMouseDownDrag = (e) => {
        if (e.target.closest('.window-close-btn') || e.target.closest('.window-resize-handle')) {
            return
        }

        setIsDragging(true)
        setDragStart({
            x: e.clientX - position.x,
            y: e.clientY - position.y
        })
        onFocus?.()
    }

    // Handle window resizing
    const handleMouseDownResize = (e) => {
        e.stopPropagation()
        setIsResizing(true)
        setResizeStart({
            x: e.clientX,
            y: e.clientY,
            width: size.width,
            height: size.height
        })
        onFocus?.()
    }

    // Handle mouse move
    useEffect(() => {
        const handleMouseMove = (e) => {
            if (isDragging) {
                setPosition({
                    x: e.clientX - dragStart.x,
                    y: Math.max(0, e.clientY - dragStart.y)
                })
            } else if (isResizing) {
                const newWidth = Math.max(200, resizeStart.width + (e.clientX - resizeStart.x))
                const newHeight = Math.max(150, resizeStart.height + (e.clientY - resizeStart.y))
                setSize({ width: newWidth, height: newHeight })
            }
        }

        const handleMouseUp = () => {
            setIsDragging(false)
            setIsResizing(false)
        }

        if (isDragging || isResizing) {
            document.addEventListener('mousemove', handleMouseMove)
            document.addEventListener('mouseup', handleMouseUp)

            return () => {
                document.removeEventListener('mousemove', handleMouseMove)
                document.removeEventListener('mouseup', handleMouseUp)
            }
        }
    }, [isDragging, isResizing, dragStart, resizeStart])

    // Handle window focus
    const handleWindowClick = () => {
        onFocus?.()
    }

    return (
        <div
            ref={windowRef}
            className="window window-border no-select"
            style={{
                left: `${position.x}px`,
                top: `${position.y}px`,
                width: `${size.width}px`,
                height: `${size.height}px`,
                zIndex: zIndex
            }}
            onClick={handleWindowClick}
        >
            {/* Title Bar */}
            <div
                className="window-title-bar title-bar-stripes"
                onMouseDown={handleMouseDownDrag}
            >
                {onClose && (
                    <button
                        className="window-close-btn"
                        onClick={onClose}
                        aria-label="Close"
                    >
                        <div className="close-box"></div>
                    </button>
                )}
                <div className="window-title">{title}</div>
            </div>

            {/* Window Content */}
            <div className="window-content">
                {children}
            </div>

            {/* Resize Handle */}
            <div
                className="window-resize-handle"
                onMouseDown={handleMouseDownResize}
            />
        </div>
    )
}

export default Window
