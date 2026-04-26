# NFT Minting Simulator - Modular Architecture

This refactored version organizes the monolithic React component into a modular, scalable structure.

## Project Structure

```
src/
├── App.jsx                          # Main application component
├── index.js                         # React entry point
├── constants.js                     # All constants & configuration
├── utils.js                         # Utility functions & helpers
└── components/
    ├── Header.jsx                   # Top header with wallet connection
    ├── StepIndicator.jsx            # Progress steps indicator
    ├── GenerativeArt.jsx            # Canvas-based art generator
    ├── Step0_Create.jsx             # Step 0: Create NFT
    ├── Step1_Preview.jsx            # Step 1: Preview NFT
    ├── Step2_Configure.jsx          # Step 2: Choose blockchain
    ├── Step3_Mint.jsx               # Step 3: Minting progress
    ├── Step4_Success.jsx            # Step 4: Success & wallet
    └── ConceptCallouts.jsx          # Concepts display
```

## Key Features of Modular Design

### 1. **Separation of Concerns**
- **Constants** (`constants.js`): All static data (categories, blockchains, rarities, etc.)
- **Utils** (`utils.js`): Pure functions for business logic (getRarity, generateTokenId, etc.)
- **Components**: Each step has its own component
- **App.jsx**: State management and orchestration

### 2. **Reusable Components**
- `GenerativeArt`: Used in multiple steps (preview, mint, success)
- `Header`: Standalone wallet connection UI
- `StepIndicator`: Visual progress indicator
- Each step component is independent and testable

### 3. **Props-Based Communication**
- Components receive data via props
- Changes propagated via callback functions
- No tight coupling between components

### 4. **Constants Management**
All configuration is centralized:
- UI constants (CATEGORIES, BLOCKCHAINS, RARITIES)
- Art palettes and styling
- Progress steps

### 5. **Utility Functions**
Pure, testable functions:
- `getRarity()` - Generate NFT rarity
- `generateWalletAddress()` - Mock wallet creation
- `generateTransactionHash()` - Generate TX hash
- `calculateUSDCost()` - Convert gas fees to USD

## Component Hierarchy

```
App.jsx
├── Header
├── StepIndicator
├── Step0_Create (contains GenerativeArt)
├── Step1_Preview (contains GenerativeArt)
├── Step2_Configure
├── Step3_Mint (contains GenerativeArt)
├── Step4_Success (contains GenerativeArt)
└── ConceptCallouts
```

## Adding New Features

### Add a New Step:
1. Create `StepN_Name.jsx` in `components/`
2. Add to `STEPS` in `constants.js`
3. Import and render in `App.jsx`

### Add New Constants:
1. Update `constants.js`
2. Import where needed

### Add New Utilities:
1. Create function in `utils.js`
2. Import in components

## Benefits

✅ **Maintainability**: Easier to find and update code  
✅ **Testability**: Each component/function can be tested independently  
✅ **Scalability**: Easy to add new features without affecting existing code  
✅ **Readability**: Clear file organization and naming  
✅ **Reusability**: Components can be reused across different pages  
✅ **Performance**: Easier to optimize individual components  

## Next Steps

- Add unit tests for utils and components
- Extract styles into a separate `styles.js`
- Consider using Context API for global state
- Add error boundary components
- Implement backend API integration
