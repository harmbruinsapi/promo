#!/bin/bash

# Script to add screenshot section CSS to all workflow pages

PAGES=(
  "loan-approval.tsx"
  "claims-automation.tsx"
  "medical-documents.tsx"
  "contract-analysis.tsx"
  "tax-processing.tsx"
  "patient-integration.tsx"
  "review-moderation.tsx"
  "technical-docs.tsx"
)

CSS_TO_ADD='
        .screenshots-section { background: linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%); padding: 60px 40px; border-radius: 16px; }
        .screenshots-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap: 30px; }
        .screenshot-card { background: white; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 20px rgba(0,0,0,0.1); transition: transform 0.3s ease, box-shadow 0.3s ease; }
        .screenshot-card:hover { transform: translateY(-5px); box-shadow: 0 8px 30px rgba(0,0,0,0.15); }
        .screenshot-card img { width: 100%; height: 220px; object-fit: cover; border-bottom: 3px solid #0ea5e9; }
        .screenshot-card h3 { font-size: 1.2rem; margin: 20px 20px 10px; color: #0f172a; }
        .screenshot-card p { margin: 0 20px 20px; color: #475569; line-height: 1.6; }'

cd /home/ubuntu/synergytechhub-vscode/promo-frontend/src/pages

for page in "${PAGES[@]}"; do
  echo "Processing $page..."
  
  # Check if screenshots CSS already exists
  if grep -q ".screenshots-section" "$page"; then
    echo "  - Screenshots CSS already exists, skipping"
  else
    # Find the line with .solution-section and insert CSS before it
    sed -i '/\.solution-section {/i\'"$CSS_TO_ADD" "$page"
    echo "  - Added screenshots CSS"
  fi
  
  # Update existing CSS for better alignment
  sed -i 's/\.hero-stats { display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 20px; margin-top: 40px; }/\.hero-stats { display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 20px; margin-top: 40px; max-width: 600px; margin-left: auto; margin-right: auto; }/' "$page"
  
  sed -i 's/\.workflow-section h2 { font-size: 2\.5rem; margin-bottom: 40px; color: #0f172a; }/\.workflow-section h2 { font-size: 2\.5rem; margin-bottom: 40px; color: #0f172a; text-align: center; }/' "$page"
  
  sed -i 's/\.challenge-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 20px; }/\.challenge-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 20px; }/' "$page"
  
  sed -i 's/\.challenge-card { background: #f1f5f9; padding: 30px; border-radius: 12px; border-left: 4px solid #ef4444; }/\.challenge-card { background: #f1f5f9; padding: 30px; border-radius: 12px; border-left: 4px solid #ef4444; height: 100%; display: flex; flex-direction: column; }/' "$page"
  
  sed -i 's/\.challenge-card p { color: #475569; line-height: 1\.6; margin: 0; }/\.challenge-card p { color: #475569; line-height: 1\.6; margin: 0; flex-grow: 1; }/' "$page"
  
  sed -i 's/\.flow-step { background: white; padding: 20px; border-radius: 12px; text-align: center; min-width: 200px;/\.flow-step { background: white; padding: 20px; border-radius: 12px; text-align: center; flex: 1; min-width: 180px; max-width: 250px;/' "$page"
  
  sed -i 's/\.flow-step p { font-size: 0\.9rem; color: #475569; margin: 0; }/\.flow-step p { font-size: 0\.9rem; color: #475569; margin: 0; line-height: 1\.4; }/' "$page"
  
  sed -i 's/\.flow-arrow { font-size: 2rem; color:/\.flow-arrow { font-size: 2rem; font-weight: bold; color:/' "$page"
  
  sed -i 's/\.metrics-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 20px; }/\.metrics-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 25px; }/' "$page"
  
  sed -i 's/\.metric-card { background: white; padding: 30px; border-radius: 12px;/\.metric-card { background: white; padding: 30px; border-radius: 12px; display: flex; flex-direction: column;/' "$page"
  
  sed -i 's/\.metric-card h3 { font-size: 1\.2rem; margin-bottom: 20px; color: #0f172a; }/\.metric-card h3 { font-size: 1\.2rem; margin-bottom: 20px; color: #0f172a; text-align: center; }/' "$page"
  
  sed -i 's/\.metric-before-after { display: flex; align-items: center; gap: 15px; }/\.metric-before-after { display: flex; align-items: center; justify-content: space-between; gap: 15px; flex: 1; }/' "$page"
  
  sed -i 's/\.before, \.after { flex: 1; text-align: center; background: #f1f5f9; padding: 15px; border-radius: 8px; }/\.before, \.after { flex: 1; text-align: center; background: #f1f5f9; padding: 20px 15px; border-radius: 8px; min-height: 80px; display: flex; flex-direction: column; justify-content: center; }/' "$page"
  
  sed -i 's/\.label { display: block; font-size: 0\.9rem; color: #64748b; margin-bottom: 5px; }/\.label { display: block; font-size: 0\.9rem; color: #64748b; margin-bottom: 8px; font-weight: 500; text-transform: uppercase; }/' "$page"
  
  sed -i 's/\.value { display: block; font-size: 1\.3rem; font-weight: bold; color: #0f172a; }/\.value { display: block; font-size: 1\.4rem; font-weight: bold; color: #0f172a; }/' "$page"
  
  sed -i 's/\.arrow { color: .* font-size: 1\.5rem; }/\.arrow { font-size: 1\.8rem; font-weight: bold; flex-shrink: 0; }/' "$page"
  
  sed -i 's/\.roi-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 20px; }/\.roi-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 25px; align-items: start; }/' "$page"
  
  sed -i 's/\.roi-box { background: #f8fafc; padding: 25px; border-radius: 12px; border: 1px solid #e2e8f0; }/\.roi-box { background: #f8fafc; padding: 30px; border-radius: 12px; border: 1px solid #e2e8f0; height: 100%; }/' "$page"
  
  # Add responsive CSS for mobile
  if ! grep -q "transform: rotate(90deg)" "$page"; then
    sed -i 's/@media (max-width: 768px) { \.hero-workflow h1 { font-size: 2\.2rem; } \.workflow-section h2 { font-size: 1\.8rem; } \.solution-flow { flex-direction: column; } }/@media (max-width: 768px) { \.hero-workflow h1 { font-size: 2\.2rem; } \.workflow-section h2 { font-size: 1\.8rem; } \.solution-flow { flex-direction: column; } \.flow-arrow { transform: rotate(90deg); } \.challenge-grid, \.screenshots-grid, \.metrics-grid, \.roi-grid { grid-template-columns: 1fr; } }/' "$page"
  fi
  
  echo "  - Updated alignment CSS"
done

echo "Done! All pages updated."
