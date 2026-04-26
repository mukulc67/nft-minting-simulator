import { useState } from "react";
import Header from "./components/Header";
import StepIndicator from "./components/StepIndicator";
import Step0_Create from "./components/Step0_Create";
import Step1_Preview from "./components/Step1_Preview";
import Step2_Configure from "./components/Step2_Configure";
import Step3_Mint from "./components/Step3_Mint";
import Step4_Success from "./components/Step4_Success";
import ConceptCallouts from "./components/ConceptCallouts";
import { BLOCKCHAINS, CATEGORIES } from "./constants";
import { getRarity, generateWalletAddress, generateTransactionHash, generateTokenId } from "./utils";
import { PROGRESS_STEPS } from "./constants";

export default function App() {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({
    name: "",
    desc: "",
    category: CATEGORIES[0],
    royalty: 10,
  });
  const [blockchain, setBlockchain] = useState(BLOCKCHAINS[0]);
  const [artSeed, setArtSeed] = useState(Math.floor(Math.random() * 999));
  const [minting, setMinting] = useState(false);
  const [mintProgress, setMintProgress] = useState(0);
  const [nft, setNft] = useState(null);
  const [wallet, setWallet] = useState({
    connected: false,
    address: "",
    balance: 2.45,
  });
  const [collection, setCollection] = useState([]);
  const [errors, setErrors] = useState({});

  // Progress steps with dynamic completion status
  const progressSteps = PROGRESS_STEPS.map((ps) => ({
    ...ps,
    done: mintProgress >= ps.done,
  }));

  function connectWallet() {
    const addr = generateWalletAddress();
    setWallet({
      connected: true,
      address: addr.slice(0, 6) + "..." + addr.slice(-4),
      balance: +(1.2 + Math.random() * 3).toFixed(4),
    });
  }

  function validate() {
    const e = {};
    if (!form.name.trim()) e.name = "NFT name is required";
    if (!form.desc.trim()) e.desc = "Description is required";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function startMint() {
    if (!wallet.connected) {
      alert("Please connect your wallet first.");
      return;
    }

    setMinting(true);
    setMintProgress(0);

    const rarity = getRarity();
    const tokenId = generateTokenId();

    const interval = setInterval(() => {
      setMintProgress((p) => {
        if (p >= 100) {
          clearInterval(interval);
          setMinting(false);

          const newNft = {
            id: tokenId,
            name: form.name,
            desc: form.desc,
            category: form.category,
            royalty: form.royalty,
            blockchain: blockchain.name,
            symbol: blockchain.symbol,
            rarity,
            artSeed,
            fee: blockchain.fee,
            mintedAt: new Date().toLocaleString(),
            txHash: generateTransactionHash(),
          };

          setNft(newNft);
          setCollection((c) => [newNft, ...c]);
          setWallet((w) => ({
            ...w,
            balance: +(w.balance - blockchain.fee).toFixed(6),
          }));
          setStep(4);

          return 100;
        }
        return p + 2;
      });
    }, 60);
  }

  function resetMint() {
    setStep(0);
    setNft(null);
    setMintProgress(0);
    setForm({
      name: "",
      desc: "",
      category: CATEGORIES[0],
      royalty: 10,
    });
    setArtSeed(Math.floor(Math.random() * 9999));
  }

  const containerStyle = {
    fontFamily: "var(--font-sans)",
    color: "var(--color-text-primary)",
    maxWidth: 760,
    margin: "0 auto",
    padding: "1rem",
  };

  return (
    <div style={containerStyle}>
      <Header wallet={wallet} onConnect={connectWallet} />
      <StepIndicator currentStep={step} />

      {step === 0 && (
        <Step0_Create
          form={form}
          artSeed={artSeed}
          errors={errors}
          onFormChange={setForm}
          onArtSeedChange={setArtSeed}
          onNext={() => {
            if (validate()) setStep(1);
          }}
        />
      )}

      {step === 1 && (
        <Step1_Preview
          form={form}
          artSeed={artSeed}
          onBack={() => setStep(0)}
          onNext={() => setStep(2)}
        />
      )}

      {step === 2 && (
        <Step2_Configure
          form={form}
          blockchain={blockchain}
          wallet={wallet}
          onBlockchainChange={setBlockchain}
          onBack={() => setStep(1)}
          onNext={() => setStep(3)}
        />
      )}

      {step === 3 && (
        <Step3_Mint
          form={form}
          blockchain={blockchain}
          artSeed={artSeed}
          minting={minting}
          mintProgress={mintProgress}
          progressSteps={progressSteps}
          onBack={() => setStep(2)}
          onMint={startMint}
        />
      )}

      {step === 4 && (
        <Step4_Success
          nft={nft}
          collection={collection}
          wallet={wallet}
          blockchain={blockchain}
          onMintAnother={resetMint}
        />
      )}

      <ConceptCallouts />
    </div>
  );
}
