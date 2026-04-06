/**
 * BLOCK DIAGRAM FRAMEWORK - JavaScript
 * Interactive functionality for visual learning
 */

class DiagramFramework {
    constructor() {
        this.init();
    }

    init() {
        this.setupExpandableBlocks();
        this.setupBlockInteractions();
        this.setupAnimations();
        this.setupTooltips();
    }

    /**
     * Setup expandable/collapsible blocks
     */
    setupExpandableBlocks() {
        const expandableBlocks = document.querySelectorAll('.expandable-block');
        
        expandableBlocks.forEach(block => {
            const header = block.querySelector('.expandable-header');
            
            if (header) {
                header.addEventListener('click', () => {
                    block.classList.toggle('expanded');
                    
                    // Smooth scroll if needed
                    if (block.classList.contains('expanded')) {
                        setTimeout(() => {
                            block.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
                        }, 300);
                    }
                });
            }
        });
    }

    /**
     * Setup interactive block behaviors
     */
    setupBlockInteractions() {
        const blocks = document.querySelectorAll('.block');
        
        blocks.forEach(block => {
            // Add click to expand details if data-details attribute exists
            if (block.dataset.details) {
                block.addEventListener('click', () => {
                    this.showBlockDetails(block);
                });
            }

            // Add hover effects for connected blocks
            if (block.dataset.connects) {
                block.addEventListener('mouseenter', () => {
                    this.highlightConnections(block);
                });
                
                block.addEventListener('mouseleave', () => {
                    this.clearHighlights();
                });
            }
        });
    }

    /**
     * Show detailed information for a block
     */
    showBlockDetails(block) {
        const details = block.dataset.details;
        const modal = this.createModal(details);
        document.body.appendChild(modal);
        
        // Close on click outside
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.remove();
            }
        });
    }

    /**
     * Create a modal for displaying details
     */
    createModal(content) {
        const modal = document.createElement('div');
        modal.className = 'diagram-modal';
        modal.innerHTML = `
            <div class="diagram-modal-content">
                <button class="diagram-modal-close">&times;</button>
                <div class="diagram-modal-body">${content}</div>
            </div>
        `;
        
        const closeBtn = modal.querySelector('.diagram-modal-close');
        closeBtn.addEventListener('click', () => modal.remove());
        
        return modal;
    }

    /**
     * Highlight connected blocks
     */
    highlightConnections(block) {
        const connections = block.dataset.connects.split(',');
        
        connections.forEach(id => {
            const connectedBlock = document.getElementById(id.trim());
            if (connectedBlock) {
                connectedBlock.classList.add('highlighted');
            }
        });
    }

    /**
     * Clear all highlights
     */
    clearHighlights() {
        const highlighted = document.querySelectorAll('.highlighted');
        highlighted.forEach(el => el.classList.remove('highlighted'));
    }

    /**
     * Setup scroll-based animations
     */
    setupAnimations() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-in');
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        // Observe all diagram containers
        const diagrams = document.querySelectorAll('.diagram-container, .block, .process-step');
        diagrams.forEach(diagram => observer.observe(diagram));
    }

    /**
     * Setup tooltips for blocks
     */
    setupTooltips() {
        const blocksWithTooltips = document.querySelectorAll('[data-tooltip]');
        
        blocksWithTooltips.forEach(block => {
            const tooltip = document.createElement('div');
            tooltip.className = 'diagram-tooltip';
            tooltip.textContent = block.dataset.tooltip;
            tooltip.style.display = 'none';
            document.body.appendChild(tooltip);
            
            block.addEventListener('mouseenter', (e) => {
                tooltip.style.display = 'block';
                this.positionTooltip(tooltip, e);
            });
            
            block.addEventListener('mousemove', (e) => {
                this.positionTooltip(tooltip, e);
            });
            
            block.addEventListener('mouseleave', () => {
                tooltip.style.display = 'none';
            });
        });
    }

    /**
     * Position tooltip near cursor
     */
    positionTooltip(tooltip, event) {
        const offset = 10;
        tooltip.style.left = (event.pageX + offset) + 'px';
        tooltip.style.top = (event.pageY + offset) + 'px';
    }
}

/**
 * Diagram Builder - Helper functions for creating diagrams
 */
const DiagramBuilder = {
    /**
     * Create a flow diagram
     */
    createFlow(containerId, blocks, options = {}) {
        const container = document.getElementById(containerId);
        if (!container) return;

        const direction = options.direction || 'horizontal';
        const flowClass = direction === 'horizontal' ? 'flow-horizontal' : 'flow-vertical';
        
        const flowDiv = document.createElement('div');
        flowDiv.className = flowClass;
        
        blocks.forEach((block, index) => {
            // Add block
            const blockEl = this.createBlock(block);
            flowDiv.appendChild(blockEl);
            
            // Add arrow between blocks (except after last block)
            if (index < blocks.length - 1) {
                const arrow = document.createElement('div');
                arrow.className = `arrow arrow-${direction === 'horizontal' ? 'right' : 'down'}`;
                if (options.animateArrows) {
                    arrow.classList.add('arrow-animated');
                }
                if (block.arrowLabel) {
                    const label = document.createElement('span');
                    label.className = 'arrow-label';
                    label.textContent = block.arrowLabel;
                    arrow.appendChild(label);
                }
                flowDiv.appendChild(arrow);
            }
        });
        
        container.appendChild(flowDiv);
    },

    /**
     * Create a single block element
     */
    createBlock(config) {
        const block = document.createElement('div');
        block.className = `block ${config.variant ? 'block-' + config.variant : 'block-primary'}`;
        
        if (config.id) block.id = config.id;
        if (config.tooltip) block.dataset.tooltip = config.tooltip;
        if (config.connects) block.dataset.connects = config.connects;
        
        const header = document.createElement('div');
        header.className = 'block-header';
        if (config.icon) {
            const icon = document.createElement('span');
            icon.className = 'block-icon';
            icon.textContent = config.icon;
            header.appendChild(icon);
        }
        const title = document.createElement('span');
        title.textContent = config.title;
        header.appendChild(title);
        
        const content = document.createElement('div');
        content.className = 'block-content';
        content.innerHTML = config.content;
        
        block.appendChild(header);
        block.appendChild(content);
        
        if (config.footer) {
            const footer = document.createElement('div');
            footer.className = 'block-footer';
            footer.innerHTML = config.footer;
            block.appendChild(footer);
        }
        
        return block;
    },

    /**
     * Create a process steps diagram
     */
    createProcessSteps(containerId, steps) {
        const container = document.getElementById(containerId);
        if (!container) return;

        const processDiv = document.createElement('div');
        processDiv.className = 'process-steps';
        
        steps.forEach((step, index) => {
            const stepDiv = document.createElement('div');
            stepDiv.className = 'process-step';
            
            const number = document.createElement('div');
            number.className = 'step-number';
            number.textContent = index + 1;
            
            const contentDiv = document.createElement('div');
            contentDiv.className = 'step-content';
            
            const title = document.createElement('div');
            title.className = 'step-title';
            title.textContent = step.title;
            
            const description = document.createElement('div');
            description.className = 'step-description';
            description.innerHTML = step.description;
            
            contentDiv.appendChild(title);
            contentDiv.appendChild(description);
            
            stepDiv.appendChild(number);
            stepDiv.appendChild(contentDiv);
            
            processDiv.appendChild(stepDiv);
        });
        
        container.appendChild(processDiv);
    },

    /**
     * Create a concept map
     */
    createConceptMap(containerId, central, branches) {
        const container = document.getElementById(containerId);
        if (!container) return;

        const mapDiv = document.createElement('div');
        mapDiv.className = 'concept-map';
        
        const centralDiv = document.createElement('div');
        centralDiv.className = 'concept-central';
        centralDiv.textContent = central;
        
        const branchesDiv = document.createElement('div');
        branchesDiv.className = 'concept-branches';
        
        branches.forEach(branch => {
            const branchDiv = document.createElement('div');
            branchDiv.className = 'concept-branch';
            
            const block = this.createBlock(branch);
            branchDiv.appendChild(block);
            
            branchesDiv.appendChild(branchDiv);
        });
        
        mapDiv.appendChild(centralDiv);
        mapDiv.appendChild(branchesDiv);
        
        container.appendChild(mapDiv);
    }
};

// Initialize on DOM ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        new DiagramFramework();
    });
} else {
    new DiagramFramework();
}

// Export for use in other scripts
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { DiagramFramework, DiagramBuilder };
}