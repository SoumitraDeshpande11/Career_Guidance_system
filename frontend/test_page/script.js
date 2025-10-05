const steps=[...document.querySelectorAll('.step')];
const form=document.getElementById('quizForm');
const errorEl=document.getElementById('error');
const progressBar=document.getElementById('progressBar');
const progressText=document.getElementById('progressText');

console.log(`📊 Initialized: ${steps.length} steps found`);

let currentStep = 0;
const totalSteps = 10;

function showStep(n){
  steps.forEach((s,i)=>s.classList.toggle('active',i===n));
  currentStep = n;
  updateProgress();
  window.scrollTo(0, 0);
}

function updateProgress() {
  const progress = ((currentStep + 1) / totalSteps) * 100;
  progressBar.style.width = progress + '%';
  progressText.textContent = `Question ${currentStep + 1} of ${totalSteps}`;
}

function getChecked(name){return [...document.querySelectorAll(`input[name="${name}"]:checked`)].map(el=>el.value)}
function getRadio(name){const el=document.querySelector(`input[name="${name}"]:checked`);return el?el.value:null}

// Navigation buttons
for(let i=1;i<=10;i++){
  const nextBtn=document.getElementById(`next${i}`);
  const backBtn=document.getElementById(`back${i}`);
  
  if(nextBtn){
    console.log(`✅ Found next button: next${i}`);
    nextBtn.addEventListener('click',()=>{
      console.log(`Clicked next${i}, validating step ${i-1}`);
      if(validateStep(i-1)){
        console.log(`Validation passed, moving to step ${i}`);
        showStep(i);
      } else {
        console.log(`Validation failed for step ${i-1}`);
      }
    });
  } else {
    console.log(`❌ Missing next button: next${i}`);
  }
  
  if(backBtn){
    backBtn.addEventListener('click',()=>{
      console.log(`Going back to step ${i-2}`);
      showStep(i-2);
    });
  }
}

function validateStep(stepIndex) {
  const step = steps[stepIndex];
  if (!step) return true;
  
  const checkboxes = step.querySelectorAll('input[type="checkbox"]');
  const radios = step.querySelectorAll('input[type="radio"]');
  const textarea = step.querySelector('textarea');
  
  // For checkbox questions, require at least 1 selection
  if (checkboxes.length > 0) {
    const checked = [...checkboxes].filter(cb => cb.checked);
    if (checked.length === 0) {
      alert('Please select at least one option before continuing');
      return false;
    }
  }
  
  // For radio questions, require selection
  if (radios.length > 0) {
    const name = radios[0].name;
    const selected = document.querySelector(`input[name="${name}"]:checked`);
    if (!selected) {
      alert('Please select an option before continuing');
      return false;
    }
  }
  
  // For textarea (skills question), don't validate here
  // Will validate on final submit
  
  return true;
}

form.addEventListener('submit',async (e)=>{
  e.preventDefault();
  errorEl.hidden=true; errorEl.textContent='';
  
  // Collect all 10 questions
  const aptitudes=getChecked('aptitudes');
  const interests=getChecked('interests');
  const workEnvironment=getChecked('workEnvironment');
  const education=getRadio('education');
  const workStyle=getRadio('workStyle');
  const salary=getRadio('salary');
  const futureDemand=getRadio('futureDemand');
  const problemSolving=getRadio('problemSolving');
  const skills=document.getElementById('skillsInput').value.split(',').map(s=>s.trim()).filter(Boolean);
  const experience=getRadio('experience');
  
  // Validation
  if(aptitudes.length===0||interests.length===0||skills.length===0){
    errorEl.textContent='Please complete all required fields.';
    errorEl.hidden=false; return;
  }
  try{
    // Load Firebase and recommendation engine
    const { initializeApp } = await import('https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js');
    const { getFirestore, collection, getDocs, doc, setDoc } = await import('https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js');
    const { getRecommendations } = await import('../lib/recommendation-engine.js');
    const { firebaseConfig } = await import('../firebase-config.js');
    
    // Initialize Firebase
    const app = initializeApp(firebaseConfig);
    const db = getFirestore(app);
    
    // Load careers from Firestore
    console.log('📥 Loading careers from Firestore...');
    const careersSnap = await getDocs(collection(db, 'careers'));
    const careersData = careersSnap.docs.map(d => ({ id: d.id, ...d.data() }));
    console.log(`✅ Loaded ${careersData.length} careers from Firestore`);
    
    // Fallback to local JSON if Firestore is empty
    if (!careersData.length) {
      console.log('⚠️ No careers in Firestore, using local JSON');
      const careersResp = await fetch('/lib/careers-full.json');
      careersData = await careersResp.json();
    }
    
    // Run recommendations client-side
    const recommendations = getRecommendations({ aptitudes, interests, skills }, careersData, 5);
    
    // Generate result ID
    const rid = 'result-' + Date.now() + '-' + Math.random().toString(36).substr(2, 9);
    
    // Save to Firestore with all 10 questions
    console.log('💾 Saving results to Firestore...');
    await setDoc(doc(db, 'results', rid), {
      recommendations,
      userInput: { 
        aptitudes, 
        interests, 
        skills,
        workEnvironment,
        education,
        workStyle,
        salary,
        futureDemand,
        problemSolving,
        experience
      },
      timestamp: new Date().toISOString(),
      createdAt: new Date()
    });
    console.log('✅ Results saved to Firestore');
    
    // Navigate to results page
    window.location.href = `/results?rid=${encodeURIComponent(rid)}`;
  }catch(err){
    console.error('❌ Error:', err);
    errorEl.textContent='Sorry, something went wrong. Please try again.';
    errorEl.hidden=false;
  }
});
