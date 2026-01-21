 // Wishlist functionality
            let wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
            
            function updateWishlistButtons() {
                const wishlistButtons = document.querySelectorAll('.wishlist-btn');
                wishlistButtons.forEach(btn => {
                    const productId = btn.dataset.productId;
                    const isInWishlist = wishlist.some(item => item.id === productId);
                    
                    if (isInWishlist) {
                        btn.classList.add('active');
                        btn.innerHTML = '<i class="fas fa-heart"></i>';
                    } else {
                        btn.classList.remove('active');
                        btn.innerHTML = '<i class="far fa-heart"></i>';
                    }
                });
            }
            
            function toggleWishlist(productId, productName, price, image) {
                const existingIndex = wishlist.findIndex(item => item.id === productId);
                
                if (existingIndex > -1) {
                    // Remove from wishlist
                    wishlist.splice(existingIndex, 1);
                    showNotification('Removed from wishlist');
                } else {
                    // Add to wishlist
                    wishlist.push({
                        id: productId,
                        name: productName,
                        price: parseInt(price),
                        image: image
                    });
                    showNotification('Added to wishlist');
                }
                
                localStorage.setItem('wishlist', JSON.stringify(wishlist));
                updateWishlistButtons();
            }
            
            // Add event listeners to wishlist buttons
            document.addEventListener('click', function(e) {
                if (e.target.closest('.wishlist-btn')) {
                    const btn = e.target.closest('.wishlist-btn');
                    const productId = btn.dataset.productId;
                    const productName = btn.dataset.productName;
                    const price = btn.dataset.price;
                    const image = btn.dataset.image;
                    
                    toggleWishlist(productId, productName, price, image);
                }
            });
            
            // Initialize wishlist buttons on page load
            updateWishlistButtons();
            
            // Wishlist dropdown functionality
            const wishlistLink = document.getElementById('wishlistLink');
            if (wishlistLink) {
                wishlistLink.addEventListener('click', function(e) {
                    e.preventDefault();
                    showWishlistModal();
                });
            }
            
            function showWishlistModal() {
                const wishlistItems = JSON.parse(localStorage.getItem('wishlist')) || [];
                
                let modalHTML = `
                    <div class="wishlist-modal" id="wishlistModal">
                        <div class="wishlist-modal-content">
                            <div class="wishlist-modal-header">
                                <h3>My Wishlist (${wishlistItems.length} items)</h3>
                                <button class="wishlist-modal-close" onclick="closeWishlistModal()">
                                    <i class="fas fa-times"></i>
                                </button>
                            </div>
                            <div class="wishlist-items">
                `;
                
                if (wishlistItems.length === 0) {
                    modalHTML += `
                        <div class="empty-wishlist">
                            <i class="far fa-heart"></i>
                            <p>Your wishlist is empty</p>
                            <p>Add items you love to your wishlist</p>
                        </div>
                    `;
                } else {
                    wishlistItems.forEach(item => {
                        modalHTML += `
                            <div class="wishlist-item">
                                <img src="${item.image}" alt="${item.name}" class="wishlist-item-image">
                                <div class="wishlist-item-info">
                                    <h4>${item.name}</h4>
                                    <p>₹${item.price}</p>
                                </div>
                                <div class="wishlist-item-actions">
                                    <button class="wishlist-add-to-cart" onclick="addToCartFromWishlist('${item.id}', '${item.name}', '${item.price}', '${item.image}')">
                                        <i class="fas fa-shopping-cart"></i>
                                    </button>
                                    <button class="wishlist-remove" onclick="removeFromWishlist('${item.id}')">
                                        <i class="fas fa-times"></i>
                                    </button>
                                </div>
                            </div>
                        `;
                    });
                }
                
                modalHTML += `
                            </div>
                        </div>
                    </div>
                    <div class="wishlist-modal-backdrop" onclick="closeWishlistModal()"></div>
                `;
                
                document.body.insertAdjacentHTML('beforeend', modalHTML);
            }
            
            function closeWishlistModal() {
                const modal = document.getElementById('wishlistModal');
                const backdrop = document.querySelector('.wishlist-modal-backdrop');
                if (modal) modal.remove();
                if (backdrop) backdrop.remove();
            }
            
            function removeFromWishlist(itemId) {
                let wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
                wishlist = wishlist.filter(item => item.id !== itemId);
                localStorage.setItem('wishlist', JSON.stringify(wishlist));
                showWishlistModal(); // Refresh modal
                updateWishlistButtons(); // Update heart buttons
                showNotification('Removed from wishlist');
            }
            
            function addToCartFromWishlist(itemId, name, price, image) {
                addToCart(itemId, name, price, image);
                showNotification('Added to cart from wishlist');
            }