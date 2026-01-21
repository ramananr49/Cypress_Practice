export const getGoToHomeButton = () => {
    return cy.get('button#home')
}

export const getColorButton = () => {
    return cy.get('button#color')
}

export const getDisabledButton = () => {
    return cy.get('button#isDisabled')
}

export const getClickHoldButton = () => {
    return cy.get("button[class*='is-primary'][id='isDisabled']")
}