import { Link } from 'react-router-dom';
import ContentPage from '../../components/ContentPage.jsx';

const questions = [
  ['Can I apply for a loan on this website?', 'Not yet. This website currently provides general information and contact details. It does not accept loan applications or check credit.'],
  ['Are the loan categories shown available now?', 'No. They are examples of finance needs the platform is being designed to explain. No lender, product, rate, fee or term has been confirmed for an application here.'],
  ['Does the calculator show my repayment?', 'No. It shows the selected amount divided evenly over the selected timeframe. It is a principal-only illustration and excludes interest, fees and charges. It is not a quote.'],
  ['Can you tell me if I’m eligible?', 'There are no confirmed eligibility rules on this website. Any future criteria will depend on the lender and product, and only the lender can make an approval decision.'],
  ['Does contacting Krotra submit an application?', 'No. Calling or emailing us is only a general enquiry. It does not create an application or trigger a credit check.'],
  ['Does the contact form send my message automatically?', 'Yes. When you submit the form, your enquiry is sent to Krotra and stored so the team can respond. Do not include passwords, identity documents, bank details or other sensitive information.'],
  ['What should I include in an email?', 'Please include only your general question and the best way to reply. Do not email identity documents, passwords, bank details or other sensitive information.'],
  ['Where can I get help?', 'Call +91-9888891465 or email suport@krotramicroservices.com.'],
];

export default function FAQPage() {
  return (
    <ContentPage eyebrow="Help and information" title="Frequently asked questions." intro="A few clear answers about what this website does today and what you can expect from Krotra.">
      <div className="faq-list">{questions.map(([question, answer], index) => <details className="faq-item" key={question}><summary><span className="faq-index">{String(index + 1).padStart(2, '0')}</span><span>{question}</span><span className="faq-plus" aria-hidden="true">+</span></summary><p>{answer}</p></details>)}</div>
      <div className="content-cta"><div><p className="eyebrow">Still have a question?</p><h2>Talk to our team.</h2></div><Link className="button button-primary" to="/contact">Contact Krotra <span aria-hidden="true">↗</span></Link></div>
    </ContentPage>
  );
}
