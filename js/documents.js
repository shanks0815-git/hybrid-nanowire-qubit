/* documents.js -- the derivation of the hybrid nanowire

   title, file, about      what it is
   key                     the most important formulas (LaTeX)
   typed                   pictures in the folder  tex/NAME/ ,  the LaTeX source is  tex/NAME.tex.txt */
"use strict";

const documents = {
  cw_cpr: {
    title: "The CPR from the two materials",
    file: "cw_cpr.tex",
    about: "Superconductor with a normal metal layer: from the Usadel equations to the CPR, then into the N-wire Hamiltonian. All steps, figures, assumptions and checks.",
    key: "Phase per length \\(q=\\Phi/L\\), then solve for \\(\\Theta(y)\\) and \\(\\Delta\\), and add up the current: \\[J(q)=\\frac{2\\pi k_BT}{e}\\,q\\int_0^{d_S+d_N}\\frac{1}{\\rho(y)}\\sum_{n\\ge0}\\sin^2\\Theta_n(y)\\,dy\\] \\[\\Phi_c=\\frac{\\varphi_0}{\\sqrt3}\\,\\frac{q_c}{q_{c,S}},\\qquad I_c=\\frac{2I_0}{3\\sqrt3}\\,\\frac{J_c}{J_{c,S}},\\qquad \\frac{I}{I_0}=\\sum_{i=1}^{N}\\frac{I_c}{I_0}\\,F\\Big(\\frac{\\varphi+a_i+c_i}{\\Phi_c}\\Big)\\]",
    typed: ["p-01.jpg", "p-02.jpg", "p-03.jpg", "p-04.jpg", "p-05.jpg", "p-06.jpg", "p-07.jpg", "p-08.jpg", "p-09.jpg", "p-10.jpg", "p-11.jpg"]
  }
};
