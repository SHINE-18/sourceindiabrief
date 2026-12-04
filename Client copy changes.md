# Original website copy changes

## src/app/services/page.tsx

~~~diff
- label="Services"
- title="Engineering and sourcing capabilities."
- summary="We turn specifications into manufacturing briefs, qualify Indian suppliers and coordinate production. Procurement tracks cost and delivery, while quality assurance checks the finished parts against your requirements."
?
+ label="Capabilities"
+ title="From engineering intent to dependable industrial supply."
+ summary="We combine technical understanding, supplier access and procurement discipline to make complex sourcing simpler."
~~~

## src/app/industries/page.tsx

~~~diff
- title="Where the parts work."
- summary="We source industrial equipment and components for construction and the built environment. For energy and infrastructure projects, automotive and mobility programmes, or specialist requirements, share the application, duty and drawings with our team."
?
+ title="Industrial capability for demanding sectors."
+ summary="We support global businesses that value technical precision, dependable supply and long-term manufacturing relationships."
~~~

## src/app/how-we-work/page.tsx

~~~diff
- label="How we work"
- title="Drawing to dispatch."
- summary="Our process has five phases: discover, engineer, qualify, produce and improve. The workflow below shows the nine steps from drawing review to export release. We use inspection and delivery feedback to improve repeat orders."
?
+ label="Our process"
+ title="A disciplined path from requirement to reliable supply."
+ summary="We make international sourcing clear, structured and accountable."
~~~

## src/app/about/page.tsx

~~~diff
- title="Your manufacturing partner in India."
- summary="We connect international buyers with Indian manufacturing partners. Our engineers translate requirements into supplier briefs, and our procurement team follows each order from qualification through delivery and repeat supply."
?
+ title="Connecting global ambition with Indian manufacturing strength."
+ summary="We help global businesses source with confidence through engineering expertise, carefully selected manufacturing partners and disciplined procurement."
~~~

~~~diff
- Discuss a component package or supplier audit
?
+ India’s Strength. Your Advantage.
~~~

~~~diff
- Send drawings directly through our RFQ Desk or initiate a general enquiry.
?
+ Let’s build something stronger together.
~~~

## src/app/contact/page.tsx

~~~diff
- title="What do you need to build or source?"
- summary="Tell us about your application, quantities and timeline. We’ll help identify the next step. For a priced quotation, send your specification through the RFQ desk."
?
+ title="Let’s discuss what you need to build, source or manufacture."
+ summary="Tell us about your requirements, timelines and ambitions. We’ll help you identify the clearest path forward."
~~~

## src/app/page.tsx

~~~diff
- ["Discover", "Understand the application, budget, quantities and delivery requirements."],
- ["Engineer", "Review materials, tolerances and how the part will be made before suppliers quote."],
- ["Qualify", "Assess the shop’s equipment and process capability, then select a manufacturing partner."],
- ["Produce", "Coordinate production, quality checks and delivery against the order."],
- ["Improve", "Use inspection results and delivery feedback to improve the next order."],
?
+ ["Discover", "Understand your technical, commercial and operational requirements."],
+ ["Engineer", "Clarify specifications, materials, tolerances and manufacturability."],
+ ["Qualify", "Identify, assess and select the right manufacturing partners."],
+ ["Produce", "Coordinate production, quality control and delivery."],
+ ["Improve", "Build knowledge and continuously strengthen the supply relationship."],
~~~

~~~diff
- <p>We help international buyers source engineered parts and complete assemblies from India. Our team reviews your requirements, selects manufacturing partners and coordinates production and inspection.</p>
?
+ <p>We connect the world’s industrial ambitions with India’s manufacturing strength.</p>
~~~

~~~diff
- <p className="eyebrow">Services</p>
?
+ <p className="eyebrow">Capabilities</p>
~~~

~~~diff
- Behind the
?
+ From engineering intent
~~~

~~~diff
- purchase order.
?
+ to dependable industrial supply.
~~~

~~~diff
- All services
?
+ Explore our capabilities
~~~

~~~diff
- <h2 id="industries-title">Where the parts work.</h2>
?
+ <h2 id="industries-title">Industrial capability for demanding sectors.</h2>
~~~

~~~diff
- <p>Select an application to explore its equipment and component families.</p>
?
+ <p>We support global businesses that value technical precision, dependable supply and long-term manufacturing relationships.</p>
~~~

~~~diff
- From foundry
?
+ A Trusted Partner for
~~~

~~~diff
- to finishing shop.
?
+ Global Manufacturing
~~~

~~~diff
- <h2 id="process-title">Drawing to dispatch.</h2>
?
+ <h2 id="process-title">A disciplined path from requirement to reliable supply.</h2>
~~~

~~~diff
- See the detailed workflow
?
+ Explore our approach
~~~

## src/components/features/ContactForm.tsx

~~~diff
- <span>{isSubmitting ? "Sending..." : "Send Message"}</span>
?
+ <span>{isSubmitting ? "Sending..." : "Send enquiry"}</span>
~~~

Home

India’s strength.<br />Your advantage. → India’s Strength.<br />Your Advantage.

Home

India’s foundries, machine shops and fabricators give buyers several ways to make the
            same part. We use your drawing, volumes and inspection needs to identify which
            manufacturing route fits. → From engineered components to complete assemblies, we help international companies build reliable, competitive and scalable supply chains in India.
