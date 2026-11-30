
const menuButton=document.querySelector('.mobile-menu');const mobileNav=document.querySelector('.mobile-nav');const sideLinks=[...document.querySelectorAll('.side-link')];const mobileLinks=[...document.querySelectorAll('.mobile-nav a')];const sections=[...document.querySelectorAll('main section[id]')];const topButton=document.querySelector('.scroll-top');
const closeMenu=()=>{mobileNav?.classList.remove('open');menuButton?.setAttribute('aria-expanded','false');menuButton?.setAttribute('aria-label','Open navigation menu')};
menuButton?.addEventListener('click',()=>{const open=mobileNav.classList.toggle('open');menuButton.setAttribute('aria-expanded',String(open));menuButton.setAttribute('aria-label',open?'Close navigation menu':'Open navigation menu')});mobileLinks.forEach(link=>link.addEventListener('click',closeMenu));
const revealObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');revealObserver.unobserve(entry.target)}}),{threshold:.12});document.querySelectorAll('.reveal').forEach(element=>revealObserver.observe(element));
const allNavLinks=[...sideLinks,...mobileLinks];const sectionObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(!entry.isIntersecting)return;allNavLinks.forEach(link=>link.classList.toggle('active',link.getAttribute('href')===`#${entry.target.id}`))}),{rootMargin:'-38% 0px -55% 0px',threshold:0});sections.forEach(section=>sectionObserver.observe(section));
window.addEventListener('scroll',()=>topButton?.classList.toggle('visible',window.scrollY>520),{passive:true});topButton?.addEventListener('click',()=>window.scrollTo({top:0,behavior:'smooth'}));
const projects={clinic:{title:'Smart Web-Based Clinical Information and Medicine Inventory Management System',description:'A school clinic management system designed to manage student and teacher clinic records, medicine inventory, medicine releases, and clinic-related information.',tech:['HTML','CSS','JavaScript','PHP','MySQL','XAMPP']},arcade:{title:'Arduino Basketball Arcade',description:'An interactive basketball arcade project demonstrating basic electronics, hardware integration, and programming with Arduino.',tech:['Arduino','Electronics','C/C++']},scheduler:{title:'C# Scheduler System',description:'A scheduling application developed to organize and manage scheduling information using a database.',tech:['C#','MySQL','XAMPP']},rfid:{title:'RFID Student Grade Tracking System',description:'A student grade tracking prototype that allows assessment selection and score recording through a simulated RFID-based workflow.',tech:['HTML','CSS','JavaScript','RFID concept']}};
const modal = document.querySelector('#project-modal');
document.querySelectorAll('.project-detail').forEach(button => {
  button.addEventListener('click', () => {
    const project = projects[button.dataset.project];
    document.querySelector('#modal-title').textContent = project.title;
    document.querySelector('#modal-description').textContent = project.description;
    document.querySelector('#modal-tags').innerHTML = project.tech.map(item => `<span>${item}</span>`).join('');
    modal.showModal();
    document.body.classList.add('modal-open');
  });
});
document.querySelector('.modal-close')?.addEventListener('click', () => modal.close());
modal?.addEventListener('close', () => document.body.classList.remove('modal-open'));
modal?.addEventListener('click', event => {
  if (event.target === modal) modal.close();
});

