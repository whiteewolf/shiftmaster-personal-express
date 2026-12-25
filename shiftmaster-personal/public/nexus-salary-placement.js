'use strict';
// Build 9: move the *existing* salary form and list, keeping original IDs,
// handlers and personal_salary backend data intact (no database change).
(()=>{
  const form=document.getElementById('smSalaryForm');
  const finance=document.getElementById('financePage');
  const salary=form?.closest('section.card');
  if(!form||!finance||!salary||salary.parentNode===finance)return;
  salary.id='nxSalaryHistoryCard';
  salary.classList.add('nx-salary-history');
  salary.querySelector('h2').textContent='Реално получена заплата · история и редакция';
  const headline=finance.querySelector('h2');
  if(headline)headline.insertAdjacentElement('afterend',salary);
  else finance.prepend(salary);
})();
