// Tab switching functionality
document.addEventListener('DOMContentLoaded', function() {
    // Get all tab buttons
    var tabButtons = document.querySelectorAll('.tab-button');
    
    // Add click event listener to each button
    tabButtons.forEach(function(button) {
        button.addEventListener('click', function() {
            // Get the tab name from data attribute
            var tabName = this.getAttribute('data-tab');
            
            // Remove active class from all buttons
            tabButtons.forEach(function(btn) {
                btn.classList.remove('active');
            });
            
            // Add active class to clicked button
            this.classList.add('active');
            
            // Hide all tab contents
            var tabContents = document.querySelectorAll('.tab-content');
            tabContents.forEach(function(content) {
                content.classList.remove('active');
            });
            
            // Show the selected tab content
            var selectedTab = document.getElementById(tabName + '-tab');
            if (selectedTab) {
                selectedTab.classList.add('active');
            }
        });
    });
});

