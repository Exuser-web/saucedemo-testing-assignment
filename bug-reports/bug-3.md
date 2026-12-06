Bug 3: Remove Button Text Lacks Visual Contrast and Hover Affordance

Title: [UI] Active 'Remove' button displays low-contrast text and inconsistent border styling on Inventory cards
Severity: Low
Priority: Low
Labels: bug, ui, accessibility

Steps to Reproduce:

Navigate to https://saucedemo.com and log in using performance_glitch_user / secret_sauce.
Click Add to cart on Sauce Labs Backpack and Sauce Labs Bike Light.
Inspect the updated button state (Remove) on both product cards and compare it to the Add to cart buttons on adjacent cards.

Expected Result:
The Remove button should feature high-contrast text and a clear, consistent visual indicator so users can easily distinguish added items from unadded items.

Actual Result:
The Remove button renders thin red/orange text on a plain white background with a faint border, creating low visual contrast and making it blend into the card background.