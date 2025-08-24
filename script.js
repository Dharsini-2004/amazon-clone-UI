document.addEventListener('DOMContentLoaded', () => {

  const productDescriptions = {
    box1: "Personal Care: A wide range of products designed to keep you feeling fresh and healthy.",
    box2: "Personal Hygiene: Essential items to maintain cleanliness and hygiene every day.",
    box3: "Organizing: Smart and stylish organizers to keep your space clutter-free.",
    box4: "Gadgets: Latest tech gadgets to make your life easier and more fun.",
    box5: "Grooming: Quality grooming products for a polished and confident look.",
    box6: "Pet Care: Everything you need to care for your beloved pets.",
    box7: "Toys: Fun and educational toys suitable for all ages.",
    box8: "Decors: Beautiful decorative items to enhance your home ambiance.",
    box9: "Home Decor: Elegant and affordable items to decorate your living space.",
    box10: "MakeUp Products: Premium makeup products to highlight your natural beauty.",
    box11: "Bags: Stylish and durable bags for all occasions.",
    box12: "Fashion Sale: Trendy fashion items available at great discounts.",
    box13: "Juicer: High-performance juicers for fresh and healthy drinks.",
    box14: "Perfume: Exquisite perfumes to keep you smelling great all day.",
    box15: "Stationary: All your stationary needs for school, office, and art projects.",
    box16: "Planting: Gardening supplies to help your plants thrive."
  };

  const boxes = document.querySelectorAll('.box');

  boxes.forEach(box => {
    box.style.cursor = 'pointer';

    // Highlight on hover
    box.addEventListener('mouseenter', () => {
      box.style.backgroundColor = '#f0f0f0';
    });
    box.addEventListener('mouseleave', () => {
      box.style.backgroundColor = '';
    });

    box.addEventListener('click', () => {
      // Remove any existing details first
      document.querySelectorAll('.product-details').forEach(el => el.remove());

      // If details already shown for this box, just remove and return (toggle off)
      if (box.querySelector('.product-details')) {
        box.querySelector('.product-details').remove();
        return;
      }

      // Create description div
      const details = document.createElement('div');
      details.className = 'product-details';
      details.style.padding = '10px';
      details.style.backgroundColor = '#fff';
      details.style.borderTop = '1px solid #ddd';
      details.style.marginTop = '10px';
      details.style.fontSize = '0.9rem';
      details.style.color = '#333';

      // Get class like box1, box2 etc
      const boxClass = [...box.classList].find(c => c.startsWith('box'));

      const descriptionText = productDescriptions[boxClass] || "Description not available.";

      details.textContent = descriptionText;

      box.appendChild(details);
    });
  });

});
