// =============================================
//   PawsHome - Pet Adoption Website Script 🐾
//   Enhanced with: Multi-step Adoption,
//   Stray Report Tracking, Detailed Pet Care
// =============================================

// ---- 1. PET DATA ----
var pets = [
  {
    id: 1,
    name: "Mochi",
    type: "Dog 🐶",
    breed: "Shih Tzu",
    age: "2 years",
    emoji: "🐶",
    status: "Available",
    gender: "Male",
    weight: "5 kg",
    vaccinated: true,
    neutered: true,
    personality: ["Playful", "Cuddly", "Kid-friendly"],
    story: "Mochi was found near a park and has been with us for 3 months. He loves belly rubs and nap time.",
    good_with: "Dogs, Kids, Seniors"
  },
  {
    id: 2,
    name: "Luna",
    type: "Cat 🐱",
    breed: "Persian",
    age: "1 year",
    emoji: "🐱",
    status: "Available",
    gender: "Female",
    weight: "3.5 kg",
    vaccinated: true,
    neutered: false,
    personality: ["Calm", "Independent", "Affectionate"],
    story: "Luna was rescued from an abandoned building. She's shy at first but warms up quickly.",
    good_with: "Cats, Adults, Quiet homes"
  },
  {
    id: 3,
    name: "Biscuit",
    type: "Dog 🐶",
    breed: "Beagle",
    age: "3 years",
    emoji: "🦮",
    status: "Available",
    gender: "Male",
    weight: "12 kg",
    vaccinated: true,
    neutered: true,
    personality: ["Energetic", "Curious", "Loyal"],
    story: "Biscuit was surrendered by a family who moved abroad. He's well-trained and loves outdoor walks.",
    good_with: "Dogs, Active families, Kids"
  },
  {
    id: 4,
    name: "Maple",
    type: "Cat 🐱",
    breed: "Tabby",
    age: "6 months",
    emoji: "🐈",
    status: "Available",
    gender: "Female",
    weight: "2 kg",
    vaccinated: false,
    neutered: false,
    personality: ["Playful", "Mischievous", "Social"],
    story: "Little Maple was found as a stray kitten. She loves chasing toys and climbing everything in sight!",
    good_with: "Cats, Dogs, Kids, Everyone"
  },
  {
    id: 5,
    name: "Pudding",
    type: "Dog 🐶",
    breed: "Pomeranian",
    age: "1.5 years",
    emoji: "🐕",
    status: "Available",
    gender: "Female",
    weight: "3 kg",
    vaccinated: true,
    neutered: true,
    personality: ["Cheerful", "Bold", "Velcro dog"],
    story: "Pudding was brought to us after her previous owner couldn't care for her. She's always full of energy and smiles.",
    good_with: "Small dogs, Adults, Apartment living"
  },
  {
    id: 6,
    name: "Coco",
    type: "Rabbit 🐰",
    breed: "Holland Lop",
    age: "8 months",
    emoji: "🐰",
    status: "Available",
    gender: "Male",
    weight: "1.8 kg",
    vaccinated: true,
    neutered: false,
    personality: ["Gentle", "Curious", "Quiet"],
    story: "Coco was rescued from a pet market. He's litter-trained and loves fresh veggies and gentle petting.",
    good_with: "Rabbits, Adults, Calm homes"
  }
];

// ---- 2. STATE ----
var myAdoptedPets = [];
var myReports = [];
var currentAdoptPet = null;
var currentAdoptStep = 1;

// ---- 3. SHOW / HIDE SECTIONS ----
function showSection(sectionId) {
  var allSections = document.querySelectorAll('.section');
  allSections.forEach(function(sec) { sec.classList.remove('active'); });
  document.getElementById(sectionId).classList.add('active');

  if (sectionId === 'mypets') renderMyPets();
  if (sectionId === 'myreports') renderMyReports();
  if (sectionId === 'care') {
    document.getElementById('careGrid').style.display = 'grid';
    document.getElementById('careDetailPanel').style.display = 'none';
  }
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ---- 4. RENDER PET CARDS ----
function renderPets() {
  var grid = document.getElementById('petGrid');
  var html = '';
  for (var i = 0; i < pets.length; i++) {
    var pet = pets[i];
    var isAdopted = pet.status === 'Adopted';
    var statusClass = isAdopted ? 'status-adopted' : 'status-available';
    html += `
      <div class="pet-card" id="petCard${pet.id}">
        <span class="pet-emoji">${pet.emoji}</span>
        <h3>${pet.name}</h3>
        <p class="pet-info">🐾 ${pet.type}</p>
        <p class="pet-info">🧬 Breed: ${pet.breed}</p>
        <p class="pet-info">🎂 Age: ${pet.age}</p>
        <p class="pet-info">⚧ ${pet.gender} · ⚖️ ${pet.weight}</p>
        <span class="status-badge ${statusClass}">${pet.status}</span><br/>
        <button class="view-btn" onclick="openAdoptionModal(${pet.id})" ${isAdopted ? 'disabled' : ''}>
          ${isAdopted ? '✅ Adopted' : '💕 View & Adopt'}
        </button>
      </div>`;
  }
  grid.innerHTML = html;
}

// ============================================================
//   MULTI-STEP ADOPTION MODAL
// ============================================================

function openAdoptionModal(petId) {
  var pet = pets.find(function(p) { return p.id === petId; });
  if (!pet || pet.status === 'Adopted') return;

  currentAdoptPet = pet;
  currentAdoptStep = 1;

  document.getElementById('stepPetPreview').innerHTML = `<span style="font-size:5rem">${pet.emoji}</span>`;
  document.getElementById('stepPetName').textContent = pet.name;

  var tags = pet.personality.map(function(t) {
    return `<span class="trait-tag">${t}</span>`;
  }).join('');

  document.getElementById('petDetailGrid').innerHTML = `
    <div class="detail-item">🧬 <strong>Breed</strong><span>${pet.breed}</span></div>
    <div class="detail-item">🎂 <strong>Age</strong><span>${pet.age}</span></div>
    <div class="detail-item">⚧ <strong>Gender</strong><span>${pet.gender}</span></div>
    <div class="detail-item">⚖️ <strong>Weight</strong><span>${pet.weight}</span></div>
    <div class="detail-item">💉 <strong>Vaccinated</strong><span>${pet.vaccinated ? '✅ Yes' : '❌ No'}</span></div>
    <div class="detail-item">✂️ <strong>Neutered</strong><span>${pet.neutered ? '✅ Yes' : '❌ No'}</span></div>
    <div class="detail-item full-span">👨‍👩‍👧 <strong>Good With</strong><span>${pet.good_with}</span></div>
  `;

  document.getElementById('petPersonality').innerHTML = `
    <div class="story-box">
      <p class="story-text">📖 ${pet.story}</p>
      <div class="trait-tags">${tags}</div>
    </div>
  `;

  document.querySelectorAll('.form-pet-name').forEach(function(el) { el.textContent = pet.name; });

  goToStep(1);
  document.getElementById('adoptionModal').style.display = 'flex';
  document.body.style.overflow = 'hidden';
}

function closeAdoptionModal(event) {
  if (event && event.target !== document.getElementById('adoptionModal')) return;
  document.getElementById('adoptionModal').style.display = 'none';
  document.body.style.overflow = '';
}

function goToStep(stepNum) {
  if (stepNum === 3) {
    var name   = document.getElementById('adopter_name').value.trim();
    var email  = document.getElementById('adopter_email').value.trim();
    var phone  = document.getElementById('adopter_phone').value.trim();
    var home   = document.getElementById('adopter_home').value;
    var reason = document.getElementById('adopter_reason').value.trim();
    if (!name || !email || !phone || !home || !reason) {
      showFormError('Please fill in all required fields before continuing 🥺');
      return;
    }
    buildConfirmCard(name, email, phone, home, reason);
  }

  currentAdoptStep = stepNum;

  for (var i = 1; i <= 4; i++) {
    document.getElementById('adoptStep' + i).classList.remove('active-step');
    var dot = document.getElementById('dot' + i);
    if (dot) {
      dot.classList.remove('active', 'done');
      if (i < stepNum) dot.classList.add('done');
      if (i === stepNum) dot.classList.add('active');
    }
    if (i < 4) {
      var line = document.getElementById('line' + i);
      if (line) line.classList.toggle('done', i < stepNum);
    }
  }
  document.getElementById('adoptStep' + stepNum).classList.add('active-step');
}

function buildConfirmCard(name, email, phone, home, reason) {
  document.getElementById('confirmCard').innerHTML = `
    <div class="confirm-row"><span>🐾 Pet</span><strong>${currentAdoptPet.name} (${currentAdoptPet.breed})</strong></div>
    <div class="confirm-row"><span>👤 Name</span><strong>${name}</strong></div>
    <div class="confirm-row"><span>📧 Email</span><strong>${email}</strong></div>
    <div class="confirm-row"><span>📞 Phone</span><strong>${phone}</strong></div>
    <div class="confirm-row"><span>🏠 Home</span><strong>${home}</strong></div>
    <div class="confirm-row"><span>💬 Reason</span><strong>${reason}</strong></div>
  `;
}

function showFormError(msg) {
  var existing = document.querySelector('.form-error');
  if (existing) existing.remove();
  var err = document.createElement('p');
  err.className = 'form-error';
  err.textContent = msg;
  document.getElementById('adoptStep2').querySelector('.step-nav').before(err);
  setTimeout(function() { err.remove(); }, 3000);
}

function finaliseAdoption() {
  if (!document.getElementById('termsCheck').checked) {
    alert('Please agree to the terms to proceed 🥺');
    return;
  }
  var pet = currentAdoptPet;
  pet.status = 'Adopted';
  myAdoptedPets.push(pet);
  document.getElementById('successMsg').textContent =
    'You\'ve successfully adopted ' + pet.name + '! 🎊 They can\'t wait to meet you. Check "My Pets" to see your new family member!';
  goToStep(4);
  renderPets();
}

// ============================================================
//   STRAY REPORT SYSTEM
// ============================================================

function reportStray() {
  var location  = document.getElementById('strayLocation').value.trim();
  var type      = document.getElementById('strayType').value;
  var condition = document.getElementById('strayCondition').value;
  var desc      = document.getElementById('strayDesc').value.trim();
  var contact   = document.getElementById('strayContact').value.trim();

  if (!location || !type || !condition || !desc) {
    alert('Please fill in all required fields before submitting 🥺');
    return;
  }

  var report = {
    id: myReports.length + 1,
    location: location,
    animalType: type,
    condition: condition,
    description: desc,
    contact: contact || 'Not provided',
    date: new Date().toLocaleDateString('en-IN', { day:'2-digit', month:'short', year:'numeric' }),
    status: 'Submitted',
    updates: [
      { time: 'Just now', msg: 'Your report has been received. Our team will review it shortly. 📬' }
    ]
  };

  myReports.push(report);

  setTimeout(function() {
    report.status = 'In Progress';
    report.updates.push({ time: '~2 hrs later', msg: 'A rescue volunteer has been assigned to your location. 🚗' });
    renderMyReports();
  }, 8000);

  setTimeout(function() {
    report.status = 'Resolved';
    report.updates.push({ time: '~5 hrs later', msg: 'The animal has been safely rescued and is now in our care. Thank you! 🐾' });
    renderMyReports();
  }, 20000);

  // Clear form
  document.getElementById('strayLocation').value  = '';
  document.getElementById('strayType').value       = '';
  document.getElementById('strayCondition').value  = '';
  document.getElementById('strayDesc').value       = '';
  document.getElementById('strayContact').value    = '';

  showSection('myreports');
}

function renderMyReports() {
  var container = document.getElementById('reportsList');
  if (!container) return;

  if (myReports.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <div class="empty-icon">🔭</div>
        <p>No reports submitted yet.</p>
        <p style="font-size:0.9rem;margin-top:8px;">Spot a stray? <a href="#" onclick="showSection('report')" style="color:var(--blush);font-weight:700;">Report one here!</a></p>
      </div>`;
    return;
  }

  var html = '';
  for (var i = myReports.length - 1; i >= 0; i--) {
    var r = myReports[i];
    var statusClass = 'report-' + r.status.toLowerCase().replace(' ', '-');
    var statusEmoji = r.status === 'Submitted' ? '📬' : r.status === 'In Progress' ? '🔄' : '✅';

    var timeline = r.updates.map(function(u, idx) {
      var isLast = idx === r.updates.length - 1;
      return `
        <div class="timeline-item ${isLast ? 'timeline-last' : ''}">
          <div class="timeline-dot ${isLast ? 'dot-active' : ''}"></div>
          <div class="timeline-content">
            <span class="update-time">${u.time}</span>
            <p>${u.msg}</p>
          </div>
        </div>`;
    }).join('');

    html += `
      <div class="report-card">
        <div class="report-header">
          <div>
            <h4>Report #${r.id} — ${r.animalType} 🐾</h4>
            <p class="report-meta">📍 ${r.location} &nbsp;·&nbsp; 📅 ${r.date}</p>
          </div>
          <span class="report-status ${statusClass}">${statusEmoji} ${r.status}</span>
        </div>
        <p class="report-desc">Condition: <strong>${r.condition}</strong> &nbsp;·&nbsp; ${r.description}</p>
        <div class="updates-section">
          <p class="updates-title">📋 Live Updates & Responses</p>
          <div class="timeline">${timeline}</div>
        </div>
        <p class="report-contact">📞 Contact provided: ${r.contact}</p>
      </div>`;
  }
  container.innerHTML = html;
}

// ============================================================
//   DETAILED PET CARE SECTION
// ============================================================

var careData = {
  feeding: {
    title: '🍽️ Feeding Guide',
    sections: [
      {
        heading: 'Dog Feeding Schedule',
        content: `
          <table class="care-table">
            <tr><th>Age</th><th>Meals/Day</th><th>Portion Size</th></tr>
            <tr><td>Puppy (2–6 mo)</td><td>3–4 times</td><td>¼ cup each</td></tr>
            <tr><td>Puppy (6–12 mo)</td><td>2–3 times</td><td>½ cup each</td></tr>
            <tr><td>Adult Dog</td><td>2 times</td><td>1–1.5 cups</td></tr>
            <tr><td>Senior Dog</td><td>2 times</td><td>¾–1 cup each</td></tr>
          </table>`
      },
      {
        heading: 'Cat Feeding Schedule',
        content: `
          <table class="care-table">
            <tr><th>Age</th><th>Meals/Day</th><th>Notes</th></tr>
            <tr><td>Kitten (&lt;6 mo)</td><td>3–4 times</td><td>Kitten-specific wet/dry food</td></tr>
            <tr><td>Adult Cat</td><td>2 times</td><td>Balanced dry + occasional wet</td></tr>
            <tr><td>Senior Cat</td><td>2–3 times</td><td>Senior formula, easy to chew</td></tr>
          </table>`
      },
      {
        heading: '🚫 Foods to NEVER Give',
        content: `
          <div class="danger-grid">
            <div class="danger-item">🍫 Chocolate</div>
            <div class="danger-item">🧅 Onions & Garlic</div>
            <div class="danger-item">🍇 Grapes & Raisins</div>
            <div class="danger-item">☕ Caffeine</div>
            <div class="danger-item">🥑 Avocado</div>
            <div class="danger-item">🍬 Xylitol (sweetener)</div>
            <div class="danger-item">🥛 Cow Milk</div>
            <div class="danger-item">🦴 Cooked Bones</div>
          </div>`
      },
      {
        heading: '✅ Safe Treat Foods',
        content: `
          <div class="safe-grid">
            <div class="safe-item">🥕 Carrots</div>
            <div class="safe-item">🍎 Apple (no seeds)</div>
            <div class="safe-item">🫐 Blueberries</div>
            <div class="safe-item">🥦 Broccoli (small)</div>
            <div class="safe-item">🍗 Plain Chicken</div>
            <div class="safe-item">🍚 Plain Rice</div>
          </div>`
      }
    ]
  },

  medical: {
    title: '💉 Medical Care & Health Tracking',
    sections: [
      {
        heading: '🐶 Dog Vaccination Schedule',
        content: `
          <table class="care-table">
            <tr><th>Vaccine</th><th>Due At</th><th>Booster</th><th>Status</th></tr>
            <tr><td>Distemper (DA2PP)</td><td>6–8 weeks</td><td>Every 3 years</td><td><span class="vax-done">✅ Core</span></td></tr>
            <tr><td>Parvovirus</td><td>6–8 weeks</td><td>Every 3 years</td><td><span class="vax-done">✅ Core</span></td></tr>
            <tr><td>Rabies</td><td>12–16 weeks</td><td>Every 1–3 years</td><td><span class="vax-done">✅ Core</span></td></tr>
            <tr><td>Leptospirosis</td><td>12 weeks</td><td>Annually</td><td><span class="vax-pending">⏳ Recommended</span></td></tr>
            <tr><td>Bordetella</td><td>8 weeks</td><td>Annually</td><td><span class="vax-pending">⏳ Optional</span></td></tr>
          </table>`
      },
      {
        heading: '🐱 Cat Vaccination Schedule',
        content: `
          <table class="care-table">
            <tr><th>Vaccine</th><th>Due At</th><th>Booster</th><th>Status</th></tr>
            <tr><td>FVRCP</td><td>6–8 weeks</td><td>Every 3 years</td><td><span class="vax-done">✅ Core</span></td></tr>
            <tr><td>Rabies</td><td>12 weeks</td><td>Every 1–3 years</td><td><span class="vax-done">✅ Core</span></td></tr>
            <tr><td>FeLV (Leukemia)</td><td>8–12 weeks</td><td>Annually</td><td><span class="vax-pending">⏳ Recommended</span></td></tr>
          </table>`
      },
      {
        heading: '🩺 Health Tracking Checklist',
        content: `
          <div class="health-checklist">
            <label class="check-item"><input type="checkbox"/> Annual vet wellness exam</label>
            <label class="check-item"><input type="checkbox"/> Monthly flea & tick prevention</label>
            <label class="check-item"><input type="checkbox"/> Heartworm prevention (dogs)</label>
            <label class="check-item"><input type="checkbox"/> Dental check every 6 months</label>
            <label class="check-item"><input type="checkbox"/> Weight monitored monthly</label>
            <label class="check-item"><input type="checkbox"/> Deworming every 3 months</label>
            <label class="check-item"><input type="checkbox"/> Eye & ear check monthly</label>
          </div>`
      },
      {
        heading: '⚠️ Warning Signs — Visit Vet Immediately',
        content: `
          <div class="warning-list">
            <div class="warning-item">🌡️ Fever (above 39.5°C)</div>
            <div class="warning-item">🤢 Repeated vomiting or diarrhoea</div>
            <div class="warning-item">😮‍💨 Difficulty breathing</div>
            <div class="warning-item">🚫 Not eating for 24+ hours</div>
            <div class="warning-item">💧 Excessive thirst or urination</div>
            <div class="warning-item">🩸 Blood in stool or urine</div>
            <div class="warning-item">😵 Sudden lethargy or collapse</div>
          </div>`
      }
    ]
  },

  grooming: {
    title: '🛁 Grooming & Hygiene',
    sections: [
      {
        heading: '🐕 Dog Grooming Schedule',
        content: `
          <table class="care-table">
            <tr><th>Task</th><th>Frequency</th><th>Tips</th></tr>
            <tr><td>Brushing</td><td>2–3x/week (daily for long hair)</td><td>Use slicker brush for tangles</td></tr>
            <tr><td>Bathing</td><td>Once a month</td><td>Use dog-specific shampoo only</td></tr>
            <tr><td>Nail Trimming</td><td>Every 3–4 weeks</td><td>Avoid cutting the quick (pink part)</td></tr>
            <tr><td>Ear Cleaning</td><td>Weekly</td><td>Use vet-approved ear cleaner</td></tr>
            <tr><td>Teeth Brushing</td><td>2–3x/week</td><td>Use pet-safe toothpaste only</td></tr>
          </table>`
      },
      {
        heading: '🐈 Cat Grooming Schedule',
        content: `
          <table class="care-table">
            <tr><th>Task</th><th>Frequency</th><th>Tips</th></tr>
            <tr><td>Brushing</td><td>2x/week (daily for long hair)</td><td>Reduces hairballs significantly</td></tr>
            <tr><td>Bathing</td><td>Only when necessary</td><td>Cats self-groom; bathe when dirty/flea-treated</td></tr>
            <tr><td>Nail Trimming</td><td>Every 2–3 weeks</td><td>Trim just the clear tip</td></tr>
            <tr><td>Ear Check</td><td>Weekly</td><td>Dark wax = vet visit needed</td></tr>
          </table>`
      },
      {
        heading: '🦷 Dental Hygiene Tips',
        content: `
          <div class="tip-list">
            <div class="tip-item">🪥 Introduce toothbrushing slowly — use finger brush first</div>
            <div class="tip-item">🍗 Chicken-flavoured pet toothpaste makes it easier!</div>
            <div class="tip-item">🦴 Dental chews and toys help reduce plaque between brushings</div>
            <div class="tip-item">🩺 Professional dental cleaning once a year at the vet</div>
            <div class="tip-item">⚠️ Bad breath, yellow teeth, or bleeding gums = vet visit</div>
          </div>`
      }
    ]
  },

  exercise: {
    title: '🎾 Exercise & Play',
    sections: [
      {
        heading: '🐕 Dog Exercise Requirements',
        content: `
          <table class="care-table">
            <tr><th>Breed Type</th><th>Daily Exercise</th><th>Best Activities</th></tr>
            <tr><td>Small breeds (Shih Tzu, Pom)</td><td>30 min</td><td>Short walks, indoor play</td></tr>
            <tr><td>Medium breeds (Beagle)</td><td>1 hour</td><td>Walks, fetch, nose games</td></tr>
            <tr><td>Large / Active breeds</td><td>2+ hours</td><td>Running, hiking, agility</td></tr>
            <tr><td>Senior dogs</td><td>20–30 min</td><td>Gentle strolls, light play</td></tr>
          </table>`
      },
      {
        heading: '🧶 Best Toys by Pet Type',
        content: `
          <div class="toy-grid">
            <div class="toy-card">🐶 Dogs<ul><li>🎾 Tennis / fetch balls</li><li>🦴 Chew toys</li><li>🧩 Puzzle feeders</li><li>🪢 Tug ropes</li></ul></div>
            <div class="toy-card">🐱 Cats<ul><li>🪶 Feather wands</li><li>🔴 Laser pointers</li><li>🎀 Crinkle balls</li><li>🏠 Cat trees/tunnels</li></ul></div>
            <div class="toy-card">🐰 Rabbits<ul><li>📦 Cardboard boxes</li><li>🌿 Willow balls</li><li>🎲 Stacking cups</li><li>🪜 Small ramps</li></ul></div>
          </div>`
      },
      {
        heading: '🧠 Mental Enrichment Activities',
        content: `
          <div class="tip-list">
            <div class="tip-item">🖐️ Scatter feeding — hide kibble around the room for sniffing games</div>
            <div class="tip-item">📦 New cardboard box = hours of exploration fun</div>
            <div class="tip-item">🎵 Calm music when you're away reduces anxiety</div>
            <div class="tip-item">🧊 Frozen treat toys (stuff a Kong with peanut butter & freeze!)</div>
            <div class="tip-item">🐾 Socialization walks — new smells are mentally tiring (good!)</div>
          </div>`
      }
    ]
  },

  behaviour: {
    title: '🧠 Behaviour & Training',
    sections: [
      {
        heading: '📚 Basic Commands (Dogs)',
        content: `
          <table class="care-table">
            <tr><th>Command</th><th>How to Teach</th><th>Avg. Time</th></tr>
            <tr><td>Sit</td><td>Hold treat above head, lure into sit, reward immediately</td><td>1–3 days</td></tr>
            <tr><td>Stay</td><td>Ask to sit, back away slowly, return & reward</td><td>1–2 weeks</td></tr>
            <tr><td>Come</td><td>Crouch down, say "come!" enthusiastically, reward</td><td>1 week</td></tr>
            <tr><td>Leave It</td><td>Show treat in closed fist, when nose pulls away — reward</td><td>3–5 days</td></tr>
            <tr><td>Down</td><td>From sit, lure treat to ground, reward when lying</td><td>1 week</td></tr>
          </table>`
      },
      {
        heading: '🚫 Common Behaviour Problems & Solutions',
        content: `
          <div class="behaviour-list">
            <div class="behaviour-item"><strong>🔊 Excessive Barking</strong><p>Don't yell — it reinforces barking. Teach "quiet" command with treats. Address underlying anxiety.</p></div>
            <div class="behaviour-item"><strong>🪑 Chewing Furniture</strong><p>Provide appropriate chew toys. Use bitter spray deterrent on furniture. More exercise reduces chewing.</p></div>
            <div class="behaviour-item"><strong>😾 Cat Scratching</strong><p>Provide multiple scratching posts near their favourite spots. Use catnip to attract them to it.</p></div>
            <div class="behaviour-item"><strong>💩 Inappropriate Elimination</strong><p>Rule out medical issues first. Clean accidents with enzyme cleaner. Maintain consistent litter box hygiene.</p></div>
          </div>`
      },
      {
        heading: '💛 Positive Reinforcement Tips',
        content: `
          <div class="tip-list">
            <div class="tip-item">⏱️ Reward within 2 seconds of the desired behaviour</div>
            <div class="tip-item">🎯 Train in short sessions — 5–10 minutes max for best focus</div>
            <div class="tip-item">🙅 Never punish or hit — it breaks trust and increases anxiety</div>
            <div class="tip-item">🏆 Use high-value treats for new or difficult behaviours</div>
            <div class="tip-item">📅 Consistency is key — same commands, same rules, every day</div>
          </div>`
      }
    ]
  },

  emergency: {
    title: '🚨 Emergency & First Aid Guide',
    sections: [
      {
        heading: '☎️ When to Call the Vet Immediately',
        content: `
          <div class="warning-list">
            <div class="warning-item">🩸 Uncontrolled bleeding</div>
            <div class="warning-item">😮‍💨 Difficulty breathing / blue gums</div>
            <div class="warning-item">🤕 Suspected broken bone</div>
            <div class="warning-item">🐍 Snake or insect bite</div>
            <div class="warning-item">☠️ Suspected poisoning</div>
            <div class="warning-item">🌡️ Heatstroke (excessive panting, drooling)</div>
            <div class="warning-item">💫 Seizures or unconsciousness</div>
            <div class="warning-item">🔴 Eye injury or sudden blindness</div>
          </div>`
      },
      {
        heading: '🩹 Basic First Aid Steps',
        content: `
          <div class="firstaid-list">
            <div class="firstaid-item"><strong>🩸 Minor Cut / Wound</strong><p>Rinse gently with clean water. Apply gentle pressure with clean cloth. Apply pet-safe antiseptic. Cover loosely. Visit vet if deep.</p></div>
            <div class="firstaid-item"><strong>🌡️ Heatstroke</strong><p>Move to cool area immediately. Apply cool (not cold) wet towels. Offer small sips of water. Rush to vet. Never use ice.</p></div>
            <div class="firstaid-item"><strong>☠️ Suspected Poisoning</strong><p>Do NOT induce vomiting unless vet says so. Note what was ingested. Call vet or poison hotline immediately.</p></div>
            <div class="firstaid-item"><strong>🤕 Suspected Fracture</strong><p>Keep pet as still as possible. Do NOT try to set the bone. Gently secure on flat surface. Transport carefully to vet.</p></div>
          </div>`
      },
      {
        heading: '🎒 Pet First Aid Kit Essentials',
        content: `
          <div class="kit-grid">
            <div class="kit-item">🩹 Sterile gauze & bandages</div>
            <div class="kit-item">✂️ Blunt-tip scissors</div>
            <div class="kit-item">🔦 Small flashlight</div>
            <div class="kit-item">🧤 Latex gloves</div>
            <div class="kit-item">💊 Pet-safe antiseptic</div>
            <div class="kit-item">🌡️ Digital thermometer</div>
            <div class="kit-item">💉 Syringe (for liquids)</div>
            <div class="kit-item">📄 Vet contact & records</div>
          </div>`
      }
    ]
  }
};

function openCareDetail(category) {
  var data = careData[category];
  if (!data) return;

  var html = `<h2 class="care-detail-title">${data.title}</h2>`;
  data.sections.forEach(function(sec) {
    html += `
      <div class="care-section-block">
        <h4 class="care-section-heading">${sec.heading}</h4>
        <div class="care-section-content">${sec.content}</div>
      </div>`;
  });

  document.getElementById('careDetailContent').innerHTML = html;
  document.getElementById('careGrid').style.display = 'none';
  document.getElementById('careDetailPanel').style.display = 'block';
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function closeCareDetail() {
  document.getElementById('careGrid').style.display = 'grid';
  document.getElementById('careDetailPanel').style.display = 'none';
}

// ---- MY PETS RENDER ----
function renderMyPets() {
  var grid = document.getElementById('myPetGrid');
  if (myAdoptedPets.length === 0) {
    grid.innerHTML = '<p class="empty-msg">You haven\'t adopted anyone yet 🥺<br/>Go check out our pets!</p>';
    return;
  }
  var html = '';
  myAdoptedPets.forEach(function(pet) {
    html += `
      <div class="pet-card">
        <span class="pet-emoji">${pet.emoji}</span>
        <h3>${pet.name} 💕</h3>
        <p class="pet-info">🐾 ${pet.type}</p>
        <p class="pet-info">🧬 Breed: ${pet.breed}</p>
        <p class="pet-info">🎂 Age: ${pet.age}</p>
        <span class="status-badge status-adopted">Your Pet 🏡</span>
      </div>`;
  });
  grid.innerHTML = html;
}

// ---- INITIALIZE ----
renderPets();
showSection('home');
renderMyReports();
