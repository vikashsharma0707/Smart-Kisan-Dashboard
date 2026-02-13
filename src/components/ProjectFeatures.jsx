import "./ProjectFeatures.css";

function ProjectFeatures() {

  const features = [
    {
      title: "Profit Calculator",
      eng: "Helps farmers estimate total cost, expected income, and net profit before starting cultivation.",
      hindi: "किसान खेती शुरू करने से पहले कुल लागत, संभावित आय और मुनाफा जान सकते हैं।"
    },
    {
      title: "Crop Planner",
      eng: "Recommends the best sowing time and season for different crops to improve productivity.",
      hindi: "अलग-अलग फसलों के लिए सही बुवाई का समय और मौसम बताता है जिससे उत्पादन बढ़ता है।"
    },
    {
      title: "Expense Tracker",
      eng: "Allows farmers to track daily farming expenses like seeds, labour, diesel, and fertilizers.",
      hindi: "बीज, मजदूरी, डीजल और खाद जैसे दैनिक खर्चों को ट्रैक करने में मदद करता है।"
    },
    {
      title: "Mandi Prices",
      eng: "Displays crop prices across mandis so farmers can sell their produce at the best rate.",
      hindi: "मंडी के भाव दिखाता है ताकि किसान अपनी फसल सही कीमत पर बेच सकें।"
    },
    {
      title: "Weather Forecast",
      eng: "Provides weather updates like rain, temperature, and wind to help farmers plan activities.",
      hindi: "बारिश, तापमान और हवा की जानकारी देकर किसानों को खेती की योजना बनाने में मदद करता है।"
    },
    {
      title: "Loan Calculator",
      eng: "Calculates EMI, total interest, and repayment amount for better financial planning.",
      hindi: "EMI, ब्याज और कुल भुगतान की गणना कर बेहतर वित्तीय योजना बनाने में मदद करता है।"
    },
    {
      title: "Fertilizer Guide",
      eng: "Suggests crop-specific fertilizers and promotes scientific farming practices.",
      hindi: "फसल के अनुसार खाद की जानकारी देता है और वैज्ञानिक खेती को बढ़ावा देता है।"
    },
    {
      title: "Seed Calculator",
      eng: "Estimates the exact seed requirement based on land size to prevent wastage.",
      hindi: "भूमि के आकार के अनुसार बीज की सही मात्रा बताकर बर्बादी रोकता है।"
    },
    {
      title: "Area Converter",
      eng: "Converts land units like Acre, Bigha, Hectare, and Decimal instantly.",
      hindi: "एकड़, बीघा, हेक्टेयर और डेसीमल जैसी भूमि इकाइयों को तुरंत बदलता है।"
    },
    {
      title: "Cost Estimator",
      eng: "Provides an overall farming budget so farmers can plan investments smartly.",
      hindi: "खेती का कुल बजट बताकर किसानों को समझदारी से निवेश करने में मदद करता है।"
    }
  ];

  return (
    <div className="features-page">

      <h1>🚜 Smart Kisan Dashboard</h1>
      <p className="subtitle">
        Empowering Farmers with Smart Digital Tools <br/>
        <span>स्मार्ट डिजिटल टूल्स के साथ किसानों को सशक्त बनाना</span>
      </p>

      <div className="features-grid">
        {features.map((feature, index) => (
          <div key={index} className="feature-card">

            <h2>{feature.title}</h2>

            <p className="eng">{feature.eng}</p>

            <p className="hindi">{feature.hindi}</p>

          </div>
        ))}
      </div>

    </div>
  );
}

export default ProjectFeatures;
