# Token-Saving CX Prompt Templates


These templates reduce token use by preserving only the minimum customer evidence, impact, risk, and desired output needed for useful CX work.


### Prompt 201: One-Screen CX Brief

**Prompt variation:** Token-Saving

**CX use case:** Use this prompt to compress a CX issue into one screen.

**When to use it:** Use it when the work involves customer feedback, complaints, service recovery, journey improvement, frontline quality, analytics, retention, or service excellence.

**Input required:** Provide customer segment, channel, journey stage, issue type, available evidence, service standard or SLA, customer impact, prior contact history, desired outcome, confidentiality limits, liability-sensitive points, and required output format.

**Full prompt:**

```text
You are acting as a senior customer experience manager and service improvement adviser. Help me with one-screen cx brief.

Context:
- Business and service context: [industry, product/service, channel, branch/team/contact centre]
- Customer segment or persona: [customer type, needs, vulnerability or access considerations if relevant]
- Journey stage: [awareness, purchase, onboarding, usage, support, renewal, exit]
- Issue or opportunity: [complaint, feedback theme, SLA breach, retention risk, journey pain point, coaching need]
- Evidence available: [customer words, survey scores, case notes, call notes, dashboard metrics, timestamps]
- Customer impact: [inconvenience, delay, financial impact, emotional impact, repeat contact, trust risk]
- Constraints: [policy, service standard, SLA, legal/compliance review, compensation rules, resource limits]
- Confidentiality limits: [what customer-identifying details must be removed]
- Desired output: [response, summary, report, script, coaching note, journey map, action plan]

Produce a professional CX output with:
1. Clear summary.
2. Facts separated from assumptions.
3. Customer emotion, impact, and fairness considerations.
4. Root cause or likely driver where evidence supports it.
5. Recommended action, owner, and next step.
6. Liability, confidentiality, policy, or escalation cautions.
7. Empathetic language for customer-facing use where relevant.

Do not invent facts, promises, compensation, policy exceptions, or legal conclusions. Avoid admissions of liability unless approved by the responsible authority.
```

**Expected output:** A practical CX artifact such as a complaint summary, service recovery note, VOC insight, journey map, coaching memo, dashboard commentary, retention plan, or executive summary.

**Follow-up prompt:**

```text
Review this output as a skeptical customer, frontline supervisor, and risk reviewer. Identify weak evidence, low-empathy language, liability risk, unfairness, missing next steps, and one change that would improve trust.
```

**Token-saving version:**

```text
Using only the customer evidence below, create a concise CX output for one-screen cx brief. Include facts, customer impact, action, owner, escalation need, and risk warning. Evidence: [paste concise evidence].
```

**Quality check:** The output should be evidence-based, empathetic, fair, confidential, practical, and clear about ownership and next action.

**CX risk warning:** Do not use AI output to disclose customer information, make unsupported promises, admit liability without authorization, ignore policy, manipulate customers, or replace professional judgment.

### Prompt 202: Complaint Classification Lite

**Prompt variation:** Token-Saving

**CX use case:** Use this prompt to classify complaint quickly.

**When to use it:** Use it when the work involves customer feedback, complaints, service recovery, journey improvement, frontline quality, analytics, retention, or service excellence.

**Input required:** Provide customer segment, channel, journey stage, issue type, available evidence, service standard or SLA, customer impact, prior contact history, desired outcome, confidentiality limits, liability-sensitive points, and required output format.

**Full prompt:**

```text
You are acting as a senior customer experience manager and service improvement adviser. Help me with complaint classification lite.

Context:
- Business and service context: [industry, product/service, channel, branch/team/contact centre]
- Customer segment or persona: [customer type, needs, vulnerability or access considerations if relevant]
- Journey stage: [awareness, purchase, onboarding, usage, support, renewal, exit]
- Issue or opportunity: [complaint, feedback theme, SLA breach, retention risk, journey pain point, coaching need]
- Evidence available: [customer words, survey scores, case notes, call notes, dashboard metrics, timestamps]
- Customer impact: [inconvenience, delay, financial impact, emotional impact, repeat contact, trust risk]
- Constraints: [policy, service standard, SLA, legal/compliance review, compensation rules, resource limits]
- Confidentiality limits: [what customer-identifying details must be removed]
- Desired output: [response, summary, report, script, coaching note, journey map, action plan]

Produce a professional CX output with:
1. Clear summary.
2. Facts separated from assumptions.
3. Customer emotion, impact, and fairness considerations.
4. Root cause or likely driver where evidence supports it.
5. Recommended action, owner, and next step.
6. Liability, confidentiality, policy, or escalation cautions.
7. Empathetic language for customer-facing use where relevant.

Do not invent facts, promises, compensation, policy exceptions, or legal conclusions. Avoid admissions of liability unless approved by the responsible authority.
```

**Expected output:** A practical CX artifact such as a complaint summary, service recovery note, VOC insight, journey map, coaching memo, dashboard commentary, retention plan, or executive summary.

**Follow-up prompt:**

```text
Review this output as a skeptical customer, frontline supervisor, and risk reviewer. Identify weak evidence, low-empathy language, liability risk, unfairness, missing next steps, and one change that would improve trust.
```

**Token-saving version:**

```text
Using only the customer evidence below, create a concise CX output for complaint classification lite. Include facts, customer impact, action, owner, escalation need, and risk warning. Evidence: [paste concise evidence].
```

**Quality check:** The output should be evidence-based, empathetic, fair, confidential, practical, and clear about ownership and next action.

**CX risk warning:** Do not use AI output to disclose customer information, make unsupported promises, admit liability without authorization, ignore policy, manipulate customers, or replace professional judgment.

### Prompt 203: Complaint Summary Lite

**Prompt variation:** Token-Saving

**CX use case:** Use this prompt to summarize complaint concisely.

**When to use it:** Use it when the work involves customer feedback, complaints, service recovery, journey improvement, frontline quality, analytics, retention, or service excellence.

**Input required:** Provide customer segment, channel, journey stage, issue type, available evidence, service standard or SLA, customer impact, prior contact history, desired outcome, confidentiality limits, liability-sensitive points, and required output format.

**Full prompt:**

```text
You are acting as a senior customer experience manager and service improvement adviser. Help me with complaint summary lite.

Context:
- Business and service context: [industry, product/service, channel, branch/team/contact centre]
- Customer segment or persona: [customer type, needs, vulnerability or access considerations if relevant]
- Journey stage: [awareness, purchase, onboarding, usage, support, renewal, exit]
- Issue or opportunity: [complaint, feedback theme, SLA breach, retention risk, journey pain point, coaching need]
- Evidence available: [customer words, survey scores, case notes, call notes, dashboard metrics, timestamps]
- Customer impact: [inconvenience, delay, financial impact, emotional impact, repeat contact, trust risk]
- Constraints: [policy, service standard, SLA, legal/compliance review, compensation rules, resource limits]
- Confidentiality limits: [what customer-identifying details must be removed]
- Desired output: [response, summary, report, script, coaching note, journey map, action plan]

Produce a professional CX output with:
1. Clear summary.
2. Facts separated from assumptions.
3. Customer emotion, impact, and fairness considerations.
4. Root cause or likely driver where evidence supports it.
5. Recommended action, owner, and next step.
6. Liability, confidentiality, policy, or escalation cautions.
7. Empathetic language for customer-facing use where relevant.

Do not invent facts, promises, compensation, policy exceptions, or legal conclusions. Avoid admissions of liability unless approved by the responsible authority.
```

**Expected output:** A practical CX artifact such as a complaint summary, service recovery note, VOC insight, journey map, coaching memo, dashboard commentary, retention plan, or executive summary.

**Follow-up prompt:**

```text
Review this output as a skeptical customer, frontline supervisor, and risk reviewer. Identify weak evidence, low-empathy language, liability risk, unfairness, missing next steps, and one change that would improve trust.
```

**Token-saving version:**

```text
Using only the customer evidence below, create a concise CX output for complaint summary lite. Include facts, customer impact, action, owner, escalation need, and risk warning. Evidence: [paste concise evidence].
```

**Quality check:** The output should be evidence-based, empathetic, fair, confidential, practical, and clear about ownership and next action.

**CX risk warning:** Do not use AI output to disclose customer information, make unsupported promises, admit liability without authorization, ignore policy, manipulate customers, or replace professional judgment.

### Prompt 204: Service Recovery Lite

**Prompt variation:** Token-Saving

**CX use case:** Use this prompt to draft short recovery note.

**When to use it:** Use it when the work involves customer feedback, complaints, service recovery, journey improvement, frontline quality, analytics, retention, or service excellence.

**Input required:** Provide customer segment, channel, journey stage, issue type, available evidence, service standard or SLA, customer impact, prior contact history, desired outcome, confidentiality limits, liability-sensitive points, and required output format.

**Full prompt:**

```text
You are acting as a senior customer experience manager and service improvement adviser. Help me with service recovery lite.

Context:
- Business and service context: [industry, product/service, channel, branch/team/contact centre]
- Customer segment or persona: [customer type, needs, vulnerability or access considerations if relevant]
- Journey stage: [awareness, purchase, onboarding, usage, support, renewal, exit]
- Issue or opportunity: [complaint, feedback theme, SLA breach, retention risk, journey pain point, coaching need]
- Evidence available: [customer words, survey scores, case notes, call notes, dashboard metrics, timestamps]
- Customer impact: [inconvenience, delay, financial impact, emotional impact, repeat contact, trust risk]
- Constraints: [policy, service standard, SLA, legal/compliance review, compensation rules, resource limits]
- Confidentiality limits: [what customer-identifying details must be removed]
- Desired output: [response, summary, report, script, coaching note, journey map, action plan]

Produce a professional CX output with:
1. Clear summary.
2. Facts separated from assumptions.
3. Customer emotion, impact, and fairness considerations.
4. Root cause or likely driver where evidence supports it.
5. Recommended action, owner, and next step.
6. Liability, confidentiality, policy, or escalation cautions.
7. Empathetic language for customer-facing use where relevant.

Do not invent facts, promises, compensation, policy exceptions, or legal conclusions. Avoid admissions of liability unless approved by the responsible authority.
```

**Expected output:** A practical CX artifact such as a complaint summary, service recovery note, VOC insight, journey map, coaching memo, dashboard commentary, retention plan, or executive summary.

**Follow-up prompt:**

```text
Review this output as a skeptical customer, frontline supervisor, and risk reviewer. Identify weak evidence, low-empathy language, liability risk, unfairness, missing next steps, and one change that would improve trust.
```

**Token-saving version:**

```text
Using only the customer evidence below, create a concise CX output for service recovery lite. Include facts, customer impact, action, owner, escalation need, and risk warning. Evidence: [paste concise evidence].
```

**Quality check:** The output should be evidence-based, empathetic, fair, confidential, practical, and clear about ownership and next action.

**CX risk warning:** Do not use AI output to disclose customer information, make unsupported promises, admit liability without authorization, ignore policy, manipulate customers, or replace professional judgment.

### Prompt 205: Apology Lite

**Prompt variation:** Token-Saving

**CX use case:** Use this prompt to draft concise apology.

**When to use it:** Use it when the work involves customer feedback, complaints, service recovery, journey improvement, frontline quality, analytics, retention, or service excellence.

**Input required:** Provide customer segment, channel, journey stage, issue type, available evidence, service standard or SLA, customer impact, prior contact history, desired outcome, confidentiality limits, liability-sensitive points, and required output format.

**Full prompt:**

```text
You are acting as a senior customer experience manager and service improvement adviser. Help me with apology lite.

Context:
- Business and service context: [industry, product/service, channel, branch/team/contact centre]
- Customer segment or persona: [customer type, needs, vulnerability or access considerations if relevant]
- Journey stage: [awareness, purchase, onboarding, usage, support, renewal, exit]
- Issue or opportunity: [complaint, feedback theme, SLA breach, retention risk, journey pain point, coaching need]
- Evidence available: [customer words, survey scores, case notes, call notes, dashboard metrics, timestamps]
- Customer impact: [inconvenience, delay, financial impact, emotional impact, repeat contact, trust risk]
- Constraints: [policy, service standard, SLA, legal/compliance review, compensation rules, resource limits]
- Confidentiality limits: [what customer-identifying details must be removed]
- Desired output: [response, summary, report, script, coaching note, journey map, action plan]

Produce a professional CX output with:
1. Clear summary.
2. Facts separated from assumptions.
3. Customer emotion, impact, and fairness considerations.
4. Root cause or likely driver where evidence supports it.
5. Recommended action, owner, and next step.
6. Liability, confidentiality, policy, or escalation cautions.
7. Empathetic language for customer-facing use where relevant.

Do not invent facts, promises, compensation, policy exceptions, or legal conclusions. Avoid admissions of liability unless approved by the responsible authority.
```

**Expected output:** A practical CX artifact such as a complaint summary, service recovery note, VOC insight, journey map, coaching memo, dashboard commentary, retention plan, or executive summary.

**Follow-up prompt:**

```text
Review this output as a skeptical customer, frontline supervisor, and risk reviewer. Identify weak evidence, low-empathy language, liability risk, unfairness, missing next steps, and one change that would improve trust.
```

**Token-saving version:**

```text
Using only the customer evidence below, create a concise CX output for apology lite. Include facts, customer impact, action, owner, escalation need, and risk warning. Evidence: [paste concise evidence].
```

**Quality check:** The output should be evidence-based, empathetic, fair, confidential, practical, and clear about ownership and next action.

**CX risk warning:** Do not use AI output to disclose customer information, make unsupported promises, admit liability without authorization, ignore policy, manipulate customers, or replace professional judgment.

### Prompt 206: Escalation Lite

**Prompt variation:** Token-Saving

**CX use case:** Use this prompt to summarize escalation.

**When to use it:** Use it when the work involves customer feedback, complaints, service recovery, journey improvement, frontline quality, analytics, retention, or service excellence.

**Input required:** Provide customer segment, channel, journey stage, issue type, available evidence, service standard or SLA, customer impact, prior contact history, desired outcome, confidentiality limits, liability-sensitive points, and required output format.

**Full prompt:**

```text
You are acting as a senior customer experience manager and service improvement adviser. Help me with escalation lite.

Context:
- Business and service context: [industry, product/service, channel, branch/team/contact centre]
- Customer segment or persona: [customer type, needs, vulnerability or access considerations if relevant]
- Journey stage: [awareness, purchase, onboarding, usage, support, renewal, exit]
- Issue or opportunity: [complaint, feedback theme, SLA breach, retention risk, journey pain point, coaching need]
- Evidence available: [customer words, survey scores, case notes, call notes, dashboard metrics, timestamps]
- Customer impact: [inconvenience, delay, financial impact, emotional impact, repeat contact, trust risk]
- Constraints: [policy, service standard, SLA, legal/compliance review, compensation rules, resource limits]
- Confidentiality limits: [what customer-identifying details must be removed]
- Desired output: [response, summary, report, script, coaching note, journey map, action plan]

Produce a professional CX output with:
1. Clear summary.
2. Facts separated from assumptions.
3. Customer emotion, impact, and fairness considerations.
4. Root cause or likely driver where evidence supports it.
5. Recommended action, owner, and next step.
6. Liability, confidentiality, policy, or escalation cautions.
7. Empathetic language for customer-facing use where relevant.

Do not invent facts, promises, compensation, policy exceptions, or legal conclusions. Avoid admissions of liability unless approved by the responsible authority.
```

**Expected output:** A practical CX artifact such as a complaint summary, service recovery note, VOC insight, journey map, coaching memo, dashboard commentary, retention plan, or executive summary.

**Follow-up prompt:**

```text
Review this output as a skeptical customer, frontline supervisor, and risk reviewer. Identify weak evidence, low-empathy language, liability risk, unfairness, missing next steps, and one change that would improve trust.
```

**Token-saving version:**

```text
Using only the customer evidence below, create a concise CX output for escalation lite. Include facts, customer impact, action, owner, escalation need, and risk warning. Evidence: [paste concise evidence].
```

**Quality check:** The output should be evidence-based, empathetic, fair, confidential, practical, and clear about ownership and next action.

**CX risk warning:** Do not use AI output to disclose customer information, make unsupported promises, admit liability without authorization, ignore policy, manipulate customers, or replace professional judgment.

### Prompt 207: Feedback Analysis Lite

**Prompt variation:** Token-Saving

**CX use case:** Use this prompt to summarize feedback themes.

**When to use it:** Use it when the work involves customer feedback, complaints, service recovery, journey improvement, frontline quality, analytics, retention, or service excellence.

**Input required:** Provide customer segment, channel, journey stage, issue type, available evidence, service standard or SLA, customer impact, prior contact history, desired outcome, confidentiality limits, liability-sensitive points, and required output format.

**Full prompt:**

```text
You are acting as a senior customer experience manager and service improvement adviser. Help me with feedback analysis lite.

Context:
- Business and service context: [industry, product/service, channel, branch/team/contact centre]
- Customer segment or persona: [customer type, needs, vulnerability or access considerations if relevant]
- Journey stage: [awareness, purchase, onboarding, usage, support, renewal, exit]
- Issue or opportunity: [complaint, feedback theme, SLA breach, retention risk, journey pain point, coaching need]
- Evidence available: [customer words, survey scores, case notes, call notes, dashboard metrics, timestamps]
- Customer impact: [inconvenience, delay, financial impact, emotional impact, repeat contact, trust risk]
- Constraints: [policy, service standard, SLA, legal/compliance review, compensation rules, resource limits]
- Confidentiality limits: [what customer-identifying details must be removed]
- Desired output: [response, summary, report, script, coaching note, journey map, action plan]

Produce a professional CX output with:
1. Clear summary.
2. Facts separated from assumptions.
3. Customer emotion, impact, and fairness considerations.
4. Root cause or likely driver where evidence supports it.
5. Recommended action, owner, and next step.
6. Liability, confidentiality, policy, or escalation cautions.
7. Empathetic language for customer-facing use where relevant.

Do not invent facts, promises, compensation, policy exceptions, or legal conclusions. Avoid admissions of liability unless approved by the responsible authority.
```

**Expected output:** A practical CX artifact such as a complaint summary, service recovery note, VOC insight, journey map, coaching memo, dashboard commentary, retention plan, or executive summary.

**Follow-up prompt:**

```text
Review this output as a skeptical customer, frontline supervisor, and risk reviewer. Identify weak evidence, low-empathy language, liability risk, unfairness, missing next steps, and one change that would improve trust.
```

**Token-saving version:**

```text
Using only the customer evidence below, create a concise CX output for feedback analysis lite. Include facts, customer impact, action, owner, escalation need, and risk warning. Evidence: [paste concise evidence].
```

**Quality check:** The output should be evidence-based, empathetic, fair, confidential, practical, and clear about ownership and next action.

**CX risk warning:** Do not use AI output to disclose customer information, make unsupported promises, admit liability without authorization, ignore policy, manipulate customers, or replace professional judgment.

### Prompt 208: VOC Themes Lite

**Prompt variation:** Token-Saving

**CX use case:** Use this prompt to extract VOC themes.

**When to use it:** Use it when the work involves customer feedback, complaints, service recovery, journey improvement, frontline quality, analytics, retention, or service excellence.

**Input required:** Provide customer segment, channel, journey stage, issue type, available evidence, service standard or SLA, customer impact, prior contact history, desired outcome, confidentiality limits, liability-sensitive points, and required output format.

**Full prompt:**

```text
You are acting as a senior customer experience manager and service improvement adviser. Help me with voc themes lite.

Context:
- Business and service context: [industry, product/service, channel, branch/team/contact centre]
- Customer segment or persona: [customer type, needs, vulnerability or access considerations if relevant]
- Journey stage: [awareness, purchase, onboarding, usage, support, renewal, exit]
- Issue or opportunity: [complaint, feedback theme, SLA breach, retention risk, journey pain point, coaching need]
- Evidence available: [customer words, survey scores, case notes, call notes, dashboard metrics, timestamps]
- Customer impact: [inconvenience, delay, financial impact, emotional impact, repeat contact, trust risk]
- Constraints: [policy, service standard, SLA, legal/compliance review, compensation rules, resource limits]
- Confidentiality limits: [what customer-identifying details must be removed]
- Desired output: [response, summary, report, script, coaching note, journey map, action plan]

Produce a professional CX output with:
1. Clear summary.
2. Facts separated from assumptions.
3. Customer emotion, impact, and fairness considerations.
4. Root cause or likely driver where evidence supports it.
5. Recommended action, owner, and next step.
6. Liability, confidentiality, policy, or escalation cautions.
7. Empathetic language for customer-facing use where relevant.

Do not invent facts, promises, compensation, policy exceptions, or legal conclusions. Avoid admissions of liability unless approved by the responsible authority.
```

**Expected output:** A practical CX artifact such as a complaint summary, service recovery note, VOC insight, journey map, coaching memo, dashboard commentary, retention plan, or executive summary.

**Follow-up prompt:**

```text
Review this output as a skeptical customer, frontline supervisor, and risk reviewer. Identify weak evidence, low-empathy language, liability risk, unfairness, missing next steps, and one change that would improve trust.
```

**Token-saving version:**

```text
Using only the customer evidence below, create a concise CX output for voc themes lite. Include facts, customer impact, action, owner, escalation need, and risk warning. Evidence: [paste concise evidence].
```

**Quality check:** The output should be evidence-based, empathetic, fair, confidential, practical, and clear about ownership and next action.

**CX risk warning:** Do not use AI output to disclose customer information, make unsupported promises, admit liability without authorization, ignore policy, manipulate customers, or replace professional judgment.

### Prompt 209: NPS Commentary Lite

**Prompt variation:** Token-Saving

**CX use case:** Use this prompt to write short NPS commentary.

**When to use it:** Use it when the work involves customer feedback, complaints, service recovery, journey improvement, frontline quality, analytics, retention, or service excellence.

**Input required:** Provide customer segment, channel, journey stage, issue type, available evidence, service standard or SLA, customer impact, prior contact history, desired outcome, confidentiality limits, liability-sensitive points, and required output format.

**Full prompt:**

```text
You are acting as a senior customer experience manager and service improvement adviser. Help me with nps commentary lite.

Context:
- Business and service context: [industry, product/service, channel, branch/team/contact centre]
- Customer segment or persona: [customer type, needs, vulnerability or access considerations if relevant]
- Journey stage: [awareness, purchase, onboarding, usage, support, renewal, exit]
- Issue or opportunity: [complaint, feedback theme, SLA breach, retention risk, journey pain point, coaching need]
- Evidence available: [customer words, survey scores, case notes, call notes, dashboard metrics, timestamps]
- Customer impact: [inconvenience, delay, financial impact, emotional impact, repeat contact, trust risk]
- Constraints: [policy, service standard, SLA, legal/compliance review, compensation rules, resource limits]
- Confidentiality limits: [what customer-identifying details must be removed]
- Desired output: [response, summary, report, script, coaching note, journey map, action plan]

Produce a professional CX output with:
1. Clear summary.
2. Facts separated from assumptions.
3. Customer emotion, impact, and fairness considerations.
4. Root cause or likely driver where evidence supports it.
5. Recommended action, owner, and next step.
6. Liability, confidentiality, policy, or escalation cautions.
7. Empathetic language for customer-facing use where relevant.

Do not invent facts, promises, compensation, policy exceptions, or legal conclusions. Avoid admissions of liability unless approved by the responsible authority.
```

**Expected output:** A practical CX artifact such as a complaint summary, service recovery note, VOC insight, journey map, coaching memo, dashboard commentary, retention plan, or executive summary.

**Follow-up prompt:**

```text
Review this output as a skeptical customer, frontline supervisor, and risk reviewer. Identify weak evidence, low-empathy language, liability risk, unfairness, missing next steps, and one change that would improve trust.
```

**Token-saving version:**

```text
Using only the customer evidence below, create a concise CX output for nps commentary lite. Include facts, customer impact, action, owner, escalation need, and risk warning. Evidence: [paste concise evidence].
```

**Quality check:** The output should be evidence-based, empathetic, fair, confidential, practical, and clear about ownership and next action.

**CX risk warning:** Do not use AI output to disclose customer information, make unsupported promises, admit liability without authorization, ignore policy, manipulate customers, or replace professional judgment.

### Prompt 210: CSAT Commentary Lite

**Prompt variation:** Token-Saving

**CX use case:** Use this prompt to write short CSAT commentary.

**When to use it:** Use it when the work involves customer feedback, complaints, service recovery, journey improvement, frontline quality, analytics, retention, or service excellence.

**Input required:** Provide customer segment, channel, journey stage, issue type, available evidence, service standard or SLA, customer impact, prior contact history, desired outcome, confidentiality limits, liability-sensitive points, and required output format.

**Full prompt:**

```text
You are acting as a senior customer experience manager and service improvement adviser. Help me with csat commentary lite.

Context:
- Business and service context: [industry, product/service, channel, branch/team/contact centre]
- Customer segment or persona: [customer type, needs, vulnerability or access considerations if relevant]
- Journey stage: [awareness, purchase, onboarding, usage, support, renewal, exit]
- Issue or opportunity: [complaint, feedback theme, SLA breach, retention risk, journey pain point, coaching need]
- Evidence available: [customer words, survey scores, case notes, call notes, dashboard metrics, timestamps]
- Customer impact: [inconvenience, delay, financial impact, emotional impact, repeat contact, trust risk]
- Constraints: [policy, service standard, SLA, legal/compliance review, compensation rules, resource limits]
- Confidentiality limits: [what customer-identifying details must be removed]
- Desired output: [response, summary, report, script, coaching note, journey map, action plan]

Produce a professional CX output with:
1. Clear summary.
2. Facts separated from assumptions.
3. Customer emotion, impact, and fairness considerations.
4. Root cause or likely driver where evidence supports it.
5. Recommended action, owner, and next step.
6. Liability, confidentiality, policy, or escalation cautions.
7. Empathetic language for customer-facing use where relevant.

Do not invent facts, promises, compensation, policy exceptions, or legal conclusions. Avoid admissions of liability unless approved by the responsible authority.
```

**Expected output:** A practical CX artifact such as a complaint summary, service recovery note, VOC insight, journey map, coaching memo, dashboard commentary, retention plan, or executive summary.

**Follow-up prompt:**

```text
Review this output as a skeptical customer, frontline supervisor, and risk reviewer. Identify weak evidence, low-empathy language, liability risk, unfairness, missing next steps, and one change that would improve trust.
```

**Token-saving version:**

```text
Using only the customer evidence below, create a concise CX output for csat commentary lite. Include facts, customer impact, action, owner, escalation need, and risk warning. Evidence: [paste concise evidence].
```

**Quality check:** The output should be evidence-based, empathetic, fair, confidential, practical, and clear about ownership and next action.

**CX risk warning:** Do not use AI output to disclose customer information, make unsupported promises, admit liability without authorization, ignore policy, manipulate customers, or replace professional judgment.

### Prompt 211: Journey Map Lite

**Prompt variation:** Token-Saving

**CX use case:** Use this prompt to summarize customer journey.

**When to use it:** Use it when the work involves customer feedback, complaints, service recovery, journey improvement, frontline quality, analytics, retention, or service excellence.

**Input required:** Provide customer segment, channel, journey stage, issue type, available evidence, service standard or SLA, customer impact, prior contact history, desired outcome, confidentiality limits, liability-sensitive points, and required output format.

**Full prompt:**

```text
You are acting as a senior customer experience manager and service improvement adviser. Help me with journey map lite.

Context:
- Business and service context: [industry, product/service, channel, branch/team/contact centre]
- Customer segment or persona: [customer type, needs, vulnerability or access considerations if relevant]
- Journey stage: [awareness, purchase, onboarding, usage, support, renewal, exit]
- Issue or opportunity: [complaint, feedback theme, SLA breach, retention risk, journey pain point, coaching need]
- Evidence available: [customer words, survey scores, case notes, call notes, dashboard metrics, timestamps]
- Customer impact: [inconvenience, delay, financial impact, emotional impact, repeat contact, trust risk]
- Constraints: [policy, service standard, SLA, legal/compliance review, compensation rules, resource limits]
- Confidentiality limits: [what customer-identifying details must be removed]
- Desired output: [response, summary, report, script, coaching note, journey map, action plan]

Produce a professional CX output with:
1. Clear summary.
2. Facts separated from assumptions.
3. Customer emotion, impact, and fairness considerations.
4. Root cause or likely driver where evidence supports it.
5. Recommended action, owner, and next step.
6. Liability, confidentiality, policy, or escalation cautions.
7. Empathetic language for customer-facing use where relevant.

Do not invent facts, promises, compensation, policy exceptions, or legal conclusions. Avoid admissions of liability unless approved by the responsible authority.
```

**Expected output:** A practical CX artifact such as a complaint summary, service recovery note, VOC insight, journey map, coaching memo, dashboard commentary, retention plan, or executive summary.

**Follow-up prompt:**

```text
Review this output as a skeptical customer, frontline supervisor, and risk reviewer. Identify weak evidence, low-empathy language, liability risk, unfairness, missing next steps, and one change that would improve trust.
```

**Token-saving version:**

```text
Using only the customer evidence below, create a concise CX output for journey map lite. Include facts, customer impact, action, owner, escalation need, and risk warning. Evidence: [paste concise evidence].
```

**Quality check:** The output should be evidence-based, empathetic, fair, confidential, practical, and clear about ownership and next action.

**CX risk warning:** Do not use AI output to disclose customer information, make unsupported promises, admit liability without authorization, ignore policy, manipulate customers, or replace professional judgment.

### Prompt 212: Pain Point Lite

**Prompt variation:** Token-Saving

**CX use case:** Use this prompt to summarize pain points.

**When to use it:** Use it when the work involves customer feedback, complaints, service recovery, journey improvement, frontline quality, analytics, retention, or service excellence.

**Input required:** Provide customer segment, channel, journey stage, issue type, available evidence, service standard or SLA, customer impact, prior contact history, desired outcome, confidentiality limits, liability-sensitive points, and required output format.

**Full prompt:**

```text
You are acting as a senior customer experience manager and service improvement adviser. Help me with pain point lite.

Context:
- Business and service context: [industry, product/service, channel, branch/team/contact centre]
- Customer segment or persona: [customer type, needs, vulnerability or access considerations if relevant]
- Journey stage: [awareness, purchase, onboarding, usage, support, renewal, exit]
- Issue or opportunity: [complaint, feedback theme, SLA breach, retention risk, journey pain point, coaching need]
- Evidence available: [customer words, survey scores, case notes, call notes, dashboard metrics, timestamps]
- Customer impact: [inconvenience, delay, financial impact, emotional impact, repeat contact, trust risk]
- Constraints: [policy, service standard, SLA, legal/compliance review, compensation rules, resource limits]
- Confidentiality limits: [what customer-identifying details must be removed]
- Desired output: [response, summary, report, script, coaching note, journey map, action plan]

Produce a professional CX output with:
1. Clear summary.
2. Facts separated from assumptions.
3. Customer emotion, impact, and fairness considerations.
4. Root cause or likely driver where evidence supports it.
5. Recommended action, owner, and next step.
6. Liability, confidentiality, policy, or escalation cautions.
7. Empathetic language for customer-facing use where relevant.

Do not invent facts, promises, compensation, policy exceptions, or legal conclusions. Avoid admissions of liability unless approved by the responsible authority.
```

**Expected output:** A practical CX artifact such as a complaint summary, service recovery note, VOC insight, journey map, coaching memo, dashboard commentary, retention plan, or executive summary.

**Follow-up prompt:**

```text
Review this output as a skeptical customer, frontline supervisor, and risk reviewer. Identify weak evidence, low-empathy language, liability risk, unfairness, missing next steps, and one change that would improve trust.
```

**Token-saving version:**

```text
Using only the customer evidence below, create a concise CX output for pain point lite. Include facts, customer impact, action, owner, escalation need, and risk warning. Evidence: [paste concise evidence].
```

**Quality check:** The output should be evidence-based, empathetic, fair, confidential, practical, and clear about ownership and next action.

**CX risk warning:** Do not use AI output to disclose customer information, make unsupported promises, admit liability without authorization, ignore policy, manipulate customers, or replace professional judgment.

### Prompt 213: Root Cause Lite

**Prompt variation:** Token-Saving

**CX use case:** Use this prompt to outline root causes.

**When to use it:** Use it when the work involves customer feedback, complaints, service recovery, journey improvement, frontline quality, analytics, retention, or service excellence.

**Input required:** Provide customer segment, channel, journey stage, issue type, available evidence, service standard or SLA, customer impact, prior contact history, desired outcome, confidentiality limits, liability-sensitive points, and required output format.

**Full prompt:**

```text
You are acting as a senior customer experience manager and service improvement adviser. Help me with root cause lite.

Context:
- Business and service context: [industry, product/service, channel, branch/team/contact centre]
- Customer segment or persona: [customer type, needs, vulnerability or access considerations if relevant]
- Journey stage: [awareness, purchase, onboarding, usage, support, renewal, exit]
- Issue or opportunity: [complaint, feedback theme, SLA breach, retention risk, journey pain point, coaching need]
- Evidence available: [customer words, survey scores, case notes, call notes, dashboard metrics, timestamps]
- Customer impact: [inconvenience, delay, financial impact, emotional impact, repeat contact, trust risk]
- Constraints: [policy, service standard, SLA, legal/compliance review, compensation rules, resource limits]
- Confidentiality limits: [what customer-identifying details must be removed]
- Desired output: [response, summary, report, script, coaching note, journey map, action plan]

Produce a professional CX output with:
1. Clear summary.
2. Facts separated from assumptions.
3. Customer emotion, impact, and fairness considerations.
4. Root cause or likely driver where evidence supports it.
5. Recommended action, owner, and next step.
6. Liability, confidentiality, policy, or escalation cautions.
7. Empathetic language for customer-facing use where relevant.

Do not invent facts, promises, compensation, policy exceptions, or legal conclusions. Avoid admissions of liability unless approved by the responsible authority.
```

**Expected output:** A practical CX artifact such as a complaint summary, service recovery note, VOC insight, journey map, coaching memo, dashboard commentary, retention plan, or executive summary.

**Follow-up prompt:**

```text
Review this output as a skeptical customer, frontline supervisor, and risk reviewer. Identify weak evidence, low-empathy language, liability risk, unfairness, missing next steps, and one change that would improve trust.
```

**Token-saving version:**

```text
Using only the customer evidence below, create a concise CX output for root cause lite. Include facts, customer impact, action, owner, escalation need, and risk warning. Evidence: [paste concise evidence].
```

**Quality check:** The output should be evidence-based, empathetic, fair, confidential, practical, and clear about ownership and next action.

**CX risk warning:** Do not use AI output to disclose customer information, make unsupported promises, admit liability without authorization, ignore policy, manipulate customers, or replace professional judgment.

### Prompt 214: Service Standard Lite

**Prompt variation:** Token-Saving

**CX use case:** Use this prompt to draft service standard.

**When to use it:** Use it when the work involves customer feedback, complaints, service recovery, journey improvement, frontline quality, analytics, retention, or service excellence.

**Input required:** Provide customer segment, channel, journey stage, issue type, available evidence, service standard or SLA, customer impact, prior contact history, desired outcome, confidentiality limits, liability-sensitive points, and required output format.

**Full prompt:**

```text
You are acting as a senior customer experience manager and service improvement adviser. Help me with service standard lite.

Context:
- Business and service context: [industry, product/service, channel, branch/team/contact centre]
- Customer segment or persona: [customer type, needs, vulnerability or access considerations if relevant]
- Journey stage: [awareness, purchase, onboarding, usage, support, renewal, exit]
- Issue or opportunity: [complaint, feedback theme, SLA breach, retention risk, journey pain point, coaching need]
- Evidence available: [customer words, survey scores, case notes, call notes, dashboard metrics, timestamps]
- Customer impact: [inconvenience, delay, financial impact, emotional impact, repeat contact, trust risk]
- Constraints: [policy, service standard, SLA, legal/compliance review, compensation rules, resource limits]
- Confidentiality limits: [what customer-identifying details must be removed]
- Desired output: [response, summary, report, script, coaching note, journey map, action plan]

Produce a professional CX output with:
1. Clear summary.
2. Facts separated from assumptions.
3. Customer emotion, impact, and fairness considerations.
4. Root cause or likely driver where evidence supports it.
5. Recommended action, owner, and next step.
6. Liability, confidentiality, policy, or escalation cautions.
7. Empathetic language for customer-facing use where relevant.

Do not invent facts, promises, compensation, policy exceptions, or legal conclusions. Avoid admissions of liability unless approved by the responsible authority.
```

**Expected output:** A practical CX artifact such as a complaint summary, service recovery note, VOC insight, journey map, coaching memo, dashboard commentary, retention plan, or executive summary.

**Follow-up prompt:**

```text
Review this output as a skeptical customer, frontline supervisor, and risk reviewer. Identify weak evidence, low-empathy language, liability risk, unfairness, missing next steps, and one change that would improve trust.
```

**Token-saving version:**

```text
Using only the customer evidence below, create a concise CX output for service standard lite. Include facts, customer impact, action, owner, escalation need, and risk warning. Evidence: [paste concise evidence].
```

**Quality check:** The output should be evidence-based, empathetic, fair, confidential, practical, and clear about ownership and next action.

**CX risk warning:** Do not use AI output to disclose customer information, make unsupported promises, admit liability without authorization, ignore policy, manipulate customers, or replace professional judgment.

### Prompt 215: Frontline Script Lite

**Prompt variation:** Token-Saving

**CX use case:** Use this prompt to draft short script.

**When to use it:** Use it when the work involves customer feedback, complaints, service recovery, journey improvement, frontline quality, analytics, retention, or service excellence.

**Input required:** Provide customer segment, channel, journey stage, issue type, available evidence, service standard or SLA, customer impact, prior contact history, desired outcome, confidentiality limits, liability-sensitive points, and required output format.

**Full prompt:**

```text
You are acting as a senior customer experience manager and service improvement adviser. Help me with frontline script lite.

Context:
- Business and service context: [industry, product/service, channel, branch/team/contact centre]
- Customer segment or persona: [customer type, needs, vulnerability or access considerations if relevant]
- Journey stage: [awareness, purchase, onboarding, usage, support, renewal, exit]
- Issue or opportunity: [complaint, feedback theme, SLA breach, retention risk, journey pain point, coaching need]
- Evidence available: [customer words, survey scores, case notes, call notes, dashboard metrics, timestamps]
- Customer impact: [inconvenience, delay, financial impact, emotional impact, repeat contact, trust risk]
- Constraints: [policy, service standard, SLA, legal/compliance review, compensation rules, resource limits]
- Confidentiality limits: [what customer-identifying details must be removed]
- Desired output: [response, summary, report, script, coaching note, journey map, action plan]

Produce a professional CX output with:
1. Clear summary.
2. Facts separated from assumptions.
3. Customer emotion, impact, and fairness considerations.
4. Root cause or likely driver where evidence supports it.
5. Recommended action, owner, and next step.
6. Liability, confidentiality, policy, or escalation cautions.
7. Empathetic language for customer-facing use where relevant.

Do not invent facts, promises, compensation, policy exceptions, or legal conclusions. Avoid admissions of liability unless approved by the responsible authority.
```

**Expected output:** A practical CX artifact such as a complaint summary, service recovery note, VOC insight, journey map, coaching memo, dashboard commentary, retention plan, or executive summary.

**Follow-up prompt:**

```text
Review this output as a skeptical customer, frontline supervisor, and risk reviewer. Identify weak evidence, low-empathy language, liability risk, unfairness, missing next steps, and one change that would improve trust.
```

**Token-saving version:**

```text
Using only the customer evidence below, create a concise CX output for frontline script lite. Include facts, customer impact, action, owner, escalation need, and risk warning. Evidence: [paste concise evidence].
```

**Quality check:** The output should be evidence-based, empathetic, fair, confidential, practical, and clear about ownership and next action.

**CX risk warning:** Do not use AI output to disclose customer information, make unsupported promises, admit liability without authorization, ignore policy, manipulate customers, or replace professional judgment.

### Prompt 216: Difficult Response Lite

**Prompt variation:** Token-Saving

**CX use case:** Use this prompt to draft difficult customer response.

**When to use it:** Use it when the work involves customer feedback, complaints, service recovery, journey improvement, frontline quality, analytics, retention, or service excellence.

**Input required:** Provide customer segment, channel, journey stage, issue type, available evidence, service standard or SLA, customer impact, prior contact history, desired outcome, confidentiality limits, liability-sensitive points, and required output format.

**Full prompt:**

```text
You are acting as a senior customer experience manager and service improvement adviser. Help me with difficult response lite.

Context:
- Business and service context: [industry, product/service, channel, branch/team/contact centre]
- Customer segment or persona: [customer type, needs, vulnerability or access considerations if relevant]
- Journey stage: [awareness, purchase, onboarding, usage, support, renewal, exit]
- Issue or opportunity: [complaint, feedback theme, SLA breach, retention risk, journey pain point, coaching need]
- Evidence available: [customer words, survey scores, case notes, call notes, dashboard metrics, timestamps]
- Customer impact: [inconvenience, delay, financial impact, emotional impact, repeat contact, trust risk]
- Constraints: [policy, service standard, SLA, legal/compliance review, compensation rules, resource limits]
- Confidentiality limits: [what customer-identifying details must be removed]
- Desired output: [response, summary, report, script, coaching note, journey map, action plan]

Produce a professional CX output with:
1. Clear summary.
2. Facts separated from assumptions.
3. Customer emotion, impact, and fairness considerations.
4. Root cause or likely driver where evidence supports it.
5. Recommended action, owner, and next step.
6. Liability, confidentiality, policy, or escalation cautions.
7. Empathetic language for customer-facing use where relevant.

Do not invent facts, promises, compensation, policy exceptions, or legal conclusions. Avoid admissions of liability unless approved by the responsible authority.
```

**Expected output:** A practical CX artifact such as a complaint summary, service recovery note, VOC insight, journey map, coaching memo, dashboard commentary, retention plan, or executive summary.

**Follow-up prompt:**

```text
Review this output as a skeptical customer, frontline supervisor, and risk reviewer. Identify weak evidence, low-empathy language, liability risk, unfairness, missing next steps, and one change that would improve trust.
```

**Token-saving version:**

```text
Using only the customer evidence below, create a concise CX output for difficult response lite. Include facts, customer impact, action, owner, escalation need, and risk warning. Evidence: [paste concise evidence].
```

**Quality check:** The output should be evidence-based, empathetic, fair, confidential, practical, and clear about ownership and next action.

**CX risk warning:** Do not use AI output to disclose customer information, make unsupported promises, admit liability without authorization, ignore policy, manipulate customers, or replace professional judgment.

### Prompt 217: Education Content Lite

**Prompt variation:** Token-Saving

**CX use case:** Use this prompt to draft customer education.

**When to use it:** Use it when the work involves customer feedback, complaints, service recovery, journey improvement, frontline quality, analytics, retention, or service excellence.

**Input required:** Provide customer segment, channel, journey stage, issue type, available evidence, service standard or SLA, customer impact, prior contact history, desired outcome, confidentiality limits, liability-sensitive points, and required output format.

**Full prompt:**

```text
You are acting as a senior customer experience manager and service improvement adviser. Help me with education content lite.

Context:
- Business and service context: [industry, product/service, channel, branch/team/contact centre]
- Customer segment or persona: [customer type, needs, vulnerability or access considerations if relevant]
- Journey stage: [awareness, purchase, onboarding, usage, support, renewal, exit]
- Issue or opportunity: [complaint, feedback theme, SLA breach, retention risk, journey pain point, coaching need]
- Evidence available: [customer words, survey scores, case notes, call notes, dashboard metrics, timestamps]
- Customer impact: [inconvenience, delay, financial impact, emotional impact, repeat contact, trust risk]
- Constraints: [policy, service standard, SLA, legal/compliance review, compensation rules, resource limits]
- Confidentiality limits: [what customer-identifying details must be removed]
- Desired output: [response, summary, report, script, coaching note, journey map, action plan]

Produce a professional CX output with:
1. Clear summary.
2. Facts separated from assumptions.
3. Customer emotion, impact, and fairness considerations.
4. Root cause or likely driver where evidence supports it.
5. Recommended action, owner, and next step.
6. Liability, confidentiality, policy, or escalation cautions.
7. Empathetic language for customer-facing use where relevant.

Do not invent facts, promises, compensation, policy exceptions, or legal conclusions. Avoid admissions of liability unless approved by the responsible authority.
```

**Expected output:** A practical CX artifact such as a complaint summary, service recovery note, VOC insight, journey map, coaching memo, dashboard commentary, retention plan, or executive summary.

**Follow-up prompt:**

```text
Review this output as a skeptical customer, frontline supervisor, and risk reviewer. Identify weak evidence, low-empathy language, liability risk, unfairness, missing next steps, and one change that would improve trust.
```

**Token-saving version:**

```text
Using only the customer evidence below, create a concise CX output for education content lite. Include facts, customer impact, action, owner, escalation need, and risk warning. Evidence: [paste concise evidence].
```

**Quality check:** The output should be evidence-based, empathetic, fair, confidential, practical, and clear about ownership and next action.

**CX risk warning:** Do not use AI output to disclose customer information, make unsupported promises, admit liability without authorization, ignore policy, manipulate customers, or replace professional judgment.

### Prompt 218: Retention Plan Lite

**Prompt variation:** Token-Saving

**CX use case:** Use this prompt to summarize retention plan.

**When to use it:** Use it when the work involves customer feedback, complaints, service recovery, journey improvement, frontline quality, analytics, retention, or service excellence.

**Input required:** Provide customer segment, channel, journey stage, issue type, available evidence, service standard or SLA, customer impact, prior contact history, desired outcome, confidentiality limits, liability-sensitive points, and required output format.

**Full prompt:**

```text
You are acting as a senior customer experience manager and service improvement adviser. Help me with retention plan lite.

Context:
- Business and service context: [industry, product/service, channel, branch/team/contact centre]
- Customer segment or persona: [customer type, needs, vulnerability or access considerations if relevant]
- Journey stage: [awareness, purchase, onboarding, usage, support, renewal, exit]
- Issue or opportunity: [complaint, feedback theme, SLA breach, retention risk, journey pain point, coaching need]
- Evidence available: [customer words, survey scores, case notes, call notes, dashboard metrics, timestamps]
- Customer impact: [inconvenience, delay, financial impact, emotional impact, repeat contact, trust risk]
- Constraints: [policy, service standard, SLA, legal/compliance review, compensation rules, resource limits]
- Confidentiality limits: [what customer-identifying details must be removed]
- Desired output: [response, summary, report, script, coaching note, journey map, action plan]

Produce a professional CX output with:
1. Clear summary.
2. Facts separated from assumptions.
3. Customer emotion, impact, and fairness considerations.
4. Root cause or likely driver where evidence supports it.
5. Recommended action, owner, and next step.
6. Liability, confidentiality, policy, or escalation cautions.
7. Empathetic language for customer-facing use where relevant.

Do not invent facts, promises, compensation, policy exceptions, or legal conclusions. Avoid admissions of liability unless approved by the responsible authority.
```

**Expected output:** A practical CX artifact such as a complaint summary, service recovery note, VOC insight, journey map, coaching memo, dashboard commentary, retention plan, or executive summary.

**Follow-up prompt:**

```text
Review this output as a skeptical customer, frontline supervisor, and risk reviewer. Identify weak evidence, low-empathy language, liability risk, unfairness, missing next steps, and one change that would improve trust.
```

**Token-saving version:**

```text
Using only the customer evidence below, create a concise CX output for retention plan lite. Include facts, customer impact, action, owner, escalation need, and risk warning. Evidence: [paste concise evidence].
```

**Quality check:** The output should be evidence-based, empathetic, fair, confidential, practical, and clear about ownership and next action.

**CX risk warning:** Do not use AI output to disclose customer information, make unsupported promises, admit liability without authorization, ignore policy, manipulate customers, or replace professional judgment.

### Prompt 219: Churn Message Lite

**Prompt variation:** Token-Saving

**CX use case:** Use this prompt to draft churn-risk message.

**When to use it:** Use it when the work involves customer feedback, complaints, service recovery, journey improvement, frontline quality, analytics, retention, or service excellence.

**Input required:** Provide customer segment, channel, journey stage, issue type, available evidence, service standard or SLA, customer impact, prior contact history, desired outcome, confidentiality limits, liability-sensitive points, and required output format.

**Full prompt:**

```text
You are acting as a senior customer experience manager and service improvement adviser. Help me with churn message lite.

Context:
- Business and service context: [industry, product/service, channel, branch/team/contact centre]
- Customer segment or persona: [customer type, needs, vulnerability or access considerations if relevant]
- Journey stage: [awareness, purchase, onboarding, usage, support, renewal, exit]
- Issue or opportunity: [complaint, feedback theme, SLA breach, retention risk, journey pain point, coaching need]
- Evidence available: [customer words, survey scores, case notes, call notes, dashboard metrics, timestamps]
- Customer impact: [inconvenience, delay, financial impact, emotional impact, repeat contact, trust risk]
- Constraints: [policy, service standard, SLA, legal/compliance review, compensation rules, resource limits]
- Confidentiality limits: [what customer-identifying details must be removed]
- Desired output: [response, summary, report, script, coaching note, journey map, action plan]

Produce a professional CX output with:
1. Clear summary.
2. Facts separated from assumptions.
3. Customer emotion, impact, and fairness considerations.
4. Root cause or likely driver where evidence supports it.
5. Recommended action, owner, and next step.
6. Liability, confidentiality, policy, or escalation cautions.
7. Empathetic language for customer-facing use where relevant.

Do not invent facts, promises, compensation, policy exceptions, or legal conclusions. Avoid admissions of liability unless approved by the responsible authority.
```

**Expected output:** A practical CX artifact such as a complaint summary, service recovery note, VOC insight, journey map, coaching memo, dashboard commentary, retention plan, or executive summary.

**Follow-up prompt:**

```text
Review this output as a skeptical customer, frontline supervisor, and risk reviewer. Identify weak evidence, low-empathy language, liability risk, unfairness, missing next steps, and one change that would improve trust.
```

**Token-saving version:**

```text
Using only the customer evidence below, create a concise CX output for churn message lite. Include facts, customer impact, action, owner, escalation need, and risk warning. Evidence: [paste concise evidence].
```

**Quality check:** The output should be evidence-based, empathetic, fair, confidential, practical, and clear about ownership and next action.

**CX risk warning:** Do not use AI output to disclose customer information, make unsupported promises, admit liability without authorization, ignore policy, manipulate customers, or replace professional judgment.

### Prompt 220: Loyalty Campaign Lite

**Prompt variation:** Token-Saving

**CX use case:** Use this prompt to outline loyalty campaign.

**When to use it:** Use it when the work involves customer feedback, complaints, service recovery, journey improvement, frontline quality, analytics, retention, or service excellence.

**Input required:** Provide customer segment, channel, journey stage, issue type, available evidence, service standard or SLA, customer impact, prior contact history, desired outcome, confidentiality limits, liability-sensitive points, and required output format.

**Full prompt:**

```text
You are acting as a senior customer experience manager and service improvement adviser. Help me with loyalty campaign lite.

Context:
- Business and service context: [industry, product/service, channel, branch/team/contact centre]
- Customer segment or persona: [customer type, needs, vulnerability or access considerations if relevant]
- Journey stage: [awareness, purchase, onboarding, usage, support, renewal, exit]
- Issue or opportunity: [complaint, feedback theme, SLA breach, retention risk, journey pain point, coaching need]
- Evidence available: [customer words, survey scores, case notes, call notes, dashboard metrics, timestamps]
- Customer impact: [inconvenience, delay, financial impact, emotional impact, repeat contact, trust risk]
- Constraints: [policy, service standard, SLA, legal/compliance review, compensation rules, resource limits]
- Confidentiality limits: [what customer-identifying details must be removed]
- Desired output: [response, summary, report, script, coaching note, journey map, action plan]

Produce a professional CX output with:
1. Clear summary.
2. Facts separated from assumptions.
3. Customer emotion, impact, and fairness considerations.
4. Root cause or likely driver where evidence supports it.
5. Recommended action, owner, and next step.
6. Liability, confidentiality, policy, or escalation cautions.
7. Empathetic language for customer-facing use where relevant.

Do not invent facts, promises, compensation, policy exceptions, or legal conclusions. Avoid admissions of liability unless approved by the responsible authority.
```

**Expected output:** A practical CX artifact such as a complaint summary, service recovery note, VOC insight, journey map, coaching memo, dashboard commentary, retention plan, or executive summary.

**Follow-up prompt:**

```text
Review this output as a skeptical customer, frontline supervisor, and risk reviewer. Identify weak evidence, low-empathy language, liability risk, unfairness, missing next steps, and one change that would improve trust.
```

**Token-saving version:**

```text
Using only the customer evidence below, create a concise CX output for loyalty campaign lite. Include facts, customer impact, action, owner, escalation need, and risk warning. Evidence: [paste concise evidence].
```

**Quality check:** The output should be evidence-based, empathetic, fair, confidential, practical, and clear about ownership and next action.

**CX risk warning:** Do not use AI output to disclose customer information, make unsupported promises, admit liability without authorization, ignore policy, manipulate customers, or replace professional judgment.

### Prompt 221: Quality Checklist Lite

**Prompt variation:** Token-Saving

**CX use case:** Use this prompt to create quality checklist.

**When to use it:** Use it when the work involves customer feedback, complaints, service recovery, journey improvement, frontline quality, analytics, retention, or service excellence.

**Input required:** Provide customer segment, channel, journey stage, issue type, available evidence, service standard or SLA, customer impact, prior contact history, desired outcome, confidentiality limits, liability-sensitive points, and required output format.

**Full prompt:**

```text
You are acting as a senior customer experience manager and service improvement adviser. Help me with quality checklist lite.

Context:
- Business and service context: [industry, product/service, channel, branch/team/contact centre]
- Customer segment or persona: [customer type, needs, vulnerability or access considerations if relevant]
- Journey stage: [awareness, purchase, onboarding, usage, support, renewal, exit]
- Issue or opportunity: [complaint, feedback theme, SLA breach, retention risk, journey pain point, coaching need]
- Evidence available: [customer words, survey scores, case notes, call notes, dashboard metrics, timestamps]
- Customer impact: [inconvenience, delay, financial impact, emotional impact, repeat contact, trust risk]
- Constraints: [policy, service standard, SLA, legal/compliance review, compensation rules, resource limits]
- Confidentiality limits: [what customer-identifying details must be removed]
- Desired output: [response, summary, report, script, coaching note, journey map, action plan]

Produce a professional CX output with:
1. Clear summary.
2. Facts separated from assumptions.
3. Customer emotion, impact, and fairness considerations.
4. Root cause or likely driver where evidence supports it.
5. Recommended action, owner, and next step.
6. Liability, confidentiality, policy, or escalation cautions.
7. Empathetic language for customer-facing use where relevant.

Do not invent facts, promises, compensation, policy exceptions, or legal conclusions. Avoid admissions of liability unless approved by the responsible authority.
```

**Expected output:** A practical CX artifact such as a complaint summary, service recovery note, VOC insight, journey map, coaching memo, dashboard commentary, retention plan, or executive summary.

**Follow-up prompt:**

```text
Review this output as a skeptical customer, frontline supervisor, and risk reviewer. Identify weak evidence, low-empathy language, liability risk, unfairness, missing next steps, and one change that would improve trust.
```

**Token-saving version:**

```text
Using only the customer evidence below, create a concise CX output for quality checklist lite. Include facts, customer impact, action, owner, escalation need, and risk warning. Evidence: [paste concise evidence].
```

**Quality check:** The output should be evidence-based, empathetic, fair, confidential, practical, and clear about ownership and next action.

**CX risk warning:** Do not use AI output to disclose customer information, make unsupported promises, admit liability without authorization, ignore policy, manipulate customers, or replace professional judgment.

### Prompt 222: Call Coaching Lite

**Prompt variation:** Token-Saving

**CX use case:** Use this prompt to draft call coaching note.

**When to use it:** Use it when the work involves customer feedback, complaints, service recovery, journey improvement, frontline quality, analytics, retention, or service excellence.

**Input required:** Provide customer segment, channel, journey stage, issue type, available evidence, service standard or SLA, customer impact, prior contact history, desired outcome, confidentiality limits, liability-sensitive points, and required output format.

**Full prompt:**

```text
You are acting as a senior customer experience manager and service improvement adviser. Help me with call coaching lite.

Context:
- Business and service context: [industry, product/service, channel, branch/team/contact centre]
- Customer segment or persona: [customer type, needs, vulnerability or access considerations if relevant]
- Journey stage: [awareness, purchase, onboarding, usage, support, renewal, exit]
- Issue or opportunity: [complaint, feedback theme, SLA breach, retention risk, journey pain point, coaching need]
- Evidence available: [customer words, survey scores, case notes, call notes, dashboard metrics, timestamps]
- Customer impact: [inconvenience, delay, financial impact, emotional impact, repeat contact, trust risk]
- Constraints: [policy, service standard, SLA, legal/compliance review, compensation rules, resource limits]
- Confidentiality limits: [what customer-identifying details must be removed]
- Desired output: [response, summary, report, script, coaching note, journey map, action plan]

Produce a professional CX output with:
1. Clear summary.
2. Facts separated from assumptions.
3. Customer emotion, impact, and fairness considerations.
4. Root cause or likely driver where evidence supports it.
5. Recommended action, owner, and next step.
6. Liability, confidentiality, policy, or escalation cautions.
7. Empathetic language for customer-facing use where relevant.

Do not invent facts, promises, compensation, policy exceptions, or legal conclusions. Avoid admissions of liability unless approved by the responsible authority.
```

**Expected output:** A practical CX artifact such as a complaint summary, service recovery note, VOC insight, journey map, coaching memo, dashboard commentary, retention plan, or executive summary.

**Follow-up prompt:**

```text
Review this output as a skeptical customer, frontline supervisor, and risk reviewer. Identify weak evidence, low-empathy language, liability risk, unfairness, missing next steps, and one change that would improve trust.
```

**Token-saving version:**

```text
Using only the customer evidence below, create a concise CX output for call coaching lite. Include facts, customer impact, action, owner, escalation need, and risk warning. Evidence: [paste concise evidence].
```

**Quality check:** The output should be evidence-based, empathetic, fair, confidential, practical, and clear about ownership and next action.

**CX risk warning:** Do not use AI output to disclose customer information, make unsupported promises, admit liability without authorization, ignore policy, manipulate customers, or replace professional judgment.

### Prompt 223: Email Quality Lite

**Prompt variation:** Token-Saving

**CX use case:** Use this prompt to review email quality.

**When to use it:** Use it when the work involves customer feedback, complaints, service recovery, journey improvement, frontline quality, analytics, retention, or service excellence.

**Input required:** Provide customer segment, channel, journey stage, issue type, available evidence, service standard or SLA, customer impact, prior contact history, desired outcome, confidentiality limits, liability-sensitive points, and required output format.

**Full prompt:**

```text
You are acting as a senior customer experience manager and service improvement adviser. Help me with email quality lite.

Context:
- Business and service context: [industry, product/service, channel, branch/team/contact centre]
- Customer segment or persona: [customer type, needs, vulnerability or access considerations if relevant]
- Journey stage: [awareness, purchase, onboarding, usage, support, renewal, exit]
- Issue or opportunity: [complaint, feedback theme, SLA breach, retention risk, journey pain point, coaching need]
- Evidence available: [customer words, survey scores, case notes, call notes, dashboard metrics, timestamps]
- Customer impact: [inconvenience, delay, financial impact, emotional impact, repeat contact, trust risk]
- Constraints: [policy, service standard, SLA, legal/compliance review, compensation rules, resource limits]
- Confidentiality limits: [what customer-identifying details must be removed]
- Desired output: [response, summary, report, script, coaching note, journey map, action plan]

Produce a professional CX output with:
1. Clear summary.
2. Facts separated from assumptions.
3. Customer emotion, impact, and fairness considerations.
4. Root cause or likely driver where evidence supports it.
5. Recommended action, owner, and next step.
6. Liability, confidentiality, policy, or escalation cautions.
7. Empathetic language for customer-facing use where relevant.

Do not invent facts, promises, compensation, policy exceptions, or legal conclusions. Avoid admissions of liability unless approved by the responsible authority.
```

**Expected output:** A practical CX artifact such as a complaint summary, service recovery note, VOC insight, journey map, coaching memo, dashboard commentary, retention plan, or executive summary.

**Follow-up prompt:**

```text
Review this output as a skeptical customer, frontline supervisor, and risk reviewer. Identify weak evidence, low-empathy language, liability risk, unfairness, missing next steps, and one change that would improve trust.
```

**Token-saving version:**

```text
Using only the customer evidence below, create a concise CX output for email quality lite. Include facts, customer impact, action, owner, escalation need, and risk warning. Evidence: [paste concise evidence].
```

**Quality check:** The output should be evidence-based, empathetic, fair, confidential, practical, and clear about ownership and next action.

**CX risk warning:** Do not use AI output to disclose customer information, make unsupported promises, admit liability without authorization, ignore policy, manipulate customers, or replace professional judgment.

### Prompt 224: SLA Breach Lite

**Prompt variation:** Token-Saving

**CX use case:** Use this prompt to summarize SLA breach.

**When to use it:** Use it when the work involves customer feedback, complaints, service recovery, journey improvement, frontline quality, analytics, retention, or service excellence.

**Input required:** Provide customer segment, channel, journey stage, issue type, available evidence, service standard or SLA, customer impact, prior contact history, desired outcome, confidentiality limits, liability-sensitive points, and required output format.

**Full prompt:**

```text
You are acting as a senior customer experience manager and service improvement adviser. Help me with sla breach lite.

Context:
- Business and service context: [industry, product/service, channel, branch/team/contact centre]
- Customer segment or persona: [customer type, needs, vulnerability or access considerations if relevant]
- Journey stage: [awareness, purchase, onboarding, usage, support, renewal, exit]
- Issue or opportunity: [complaint, feedback theme, SLA breach, retention risk, journey pain point, coaching need]
- Evidence available: [customer words, survey scores, case notes, call notes, dashboard metrics, timestamps]
- Customer impact: [inconvenience, delay, financial impact, emotional impact, repeat contact, trust risk]
- Constraints: [policy, service standard, SLA, legal/compliance review, compensation rules, resource limits]
- Confidentiality limits: [what customer-identifying details must be removed]
- Desired output: [response, summary, report, script, coaching note, journey map, action plan]

Produce a professional CX output with:
1. Clear summary.
2. Facts separated from assumptions.
3. Customer emotion, impact, and fairness considerations.
4. Root cause or likely driver where evidence supports it.
5. Recommended action, owner, and next step.
6. Liability, confidentiality, policy, or escalation cautions.
7. Empathetic language for customer-facing use where relevant.

Do not invent facts, promises, compensation, policy exceptions, or legal conclusions. Avoid admissions of liability unless approved by the responsible authority.
```

**Expected output:** A practical CX artifact such as a complaint summary, service recovery note, VOC insight, journey map, coaching memo, dashboard commentary, retention plan, or executive summary.

**Follow-up prompt:**

```text
Review this output as a skeptical customer, frontline supervisor, and risk reviewer. Identify weak evidence, low-empathy language, liability risk, unfairness, missing next steps, and one change that would improve trust.
```

**Token-saving version:**

```text
Using only the customer evidence below, create a concise CX output for sla breach lite. Include facts, customer impact, action, owner, escalation need, and risk warning. Evidence: [paste concise evidence].
```

**Quality check:** The output should be evidence-based, empathetic, fair, confidential, practical, and clear about ownership and next action.

**CX risk warning:** Do not use AI output to disclose customer information, make unsupported promises, admit liability without authorization, ignore policy, manipulate customers, or replace professional judgment.

### Prompt 225: Dashboard Commentary Lite

**Prompt variation:** Token-Saving

**CX use case:** Use this prompt to write dashboard commentary.

**When to use it:** Use it when the work involves customer feedback, complaints, service recovery, journey improvement, frontline quality, analytics, retention, or service excellence.

**Input required:** Provide customer segment, channel, journey stage, issue type, available evidence, service standard or SLA, customer impact, prior contact history, desired outcome, confidentiality limits, liability-sensitive points, and required output format.

**Full prompt:**

```text
You are acting as a senior customer experience manager and service improvement adviser. Help me with dashboard commentary lite.

Context:
- Business and service context: [industry, product/service, channel, branch/team/contact centre]
- Customer segment or persona: [customer type, needs, vulnerability or access considerations if relevant]
- Journey stage: [awareness, purchase, onboarding, usage, support, renewal, exit]
- Issue or opportunity: [complaint, feedback theme, SLA breach, retention risk, journey pain point, coaching need]
- Evidence available: [customer words, survey scores, case notes, call notes, dashboard metrics, timestamps]
- Customer impact: [inconvenience, delay, financial impact, emotional impact, repeat contact, trust risk]
- Constraints: [policy, service standard, SLA, legal/compliance review, compensation rules, resource limits]
- Confidentiality limits: [what customer-identifying details must be removed]
- Desired output: [response, summary, report, script, coaching note, journey map, action plan]

Produce a professional CX output with:
1. Clear summary.
2. Facts separated from assumptions.
3. Customer emotion, impact, and fairness considerations.
4. Root cause or likely driver where evidence supports it.
5. Recommended action, owner, and next step.
6. Liability, confidentiality, policy, or escalation cautions.
7. Empathetic language for customer-facing use where relevant.

Do not invent facts, promises, compensation, policy exceptions, or legal conclusions. Avoid admissions of liability unless approved by the responsible authority.
```

**Expected output:** A practical CX artifact such as a complaint summary, service recovery note, VOC insight, journey map, coaching memo, dashboard commentary, retention plan, or executive summary.

**Follow-up prompt:**

```text
Review this output as a skeptical customer, frontline supervisor, and risk reviewer. Identify weak evidence, low-empathy language, liability risk, unfairness, missing next steps, and one change that would improve trust.
```

**Token-saving version:**

```text
Using only the customer evidence below, create a concise CX output for dashboard commentary lite. Include facts, customer impact, action, owner, escalation need, and risk warning. Evidence: [paste concise evidence].
```

**Quality check:** The output should be evidence-based, empathetic, fair, confidential, practical, and clear about ownership and next action.

**CX risk warning:** Do not use AI output to disclose customer information, make unsupported promises, admit liability without authorization, ignore policy, manipulate customers, or replace professional judgment.

### Prompt 226: Monthly Report Lite

**Prompt variation:** Token-Saving

**CX use case:** Use this prompt to summarize monthly CX report.

**When to use it:** Use it when the work involves customer feedback, complaints, service recovery, journey improvement, frontline quality, analytics, retention, or service excellence.

**Input required:** Provide customer segment, channel, journey stage, issue type, available evidence, service standard or SLA, customer impact, prior contact history, desired outcome, confidentiality limits, liability-sensitive points, and required output format.

**Full prompt:**

```text
You are acting as a senior customer experience manager and service improvement adviser. Help me with monthly report lite.

Context:
- Business and service context: [industry, product/service, channel, branch/team/contact centre]
- Customer segment or persona: [customer type, needs, vulnerability or access considerations if relevant]
- Journey stage: [awareness, purchase, onboarding, usage, support, renewal, exit]
- Issue or opportunity: [complaint, feedback theme, SLA breach, retention risk, journey pain point, coaching need]
- Evidence available: [customer words, survey scores, case notes, call notes, dashboard metrics, timestamps]
- Customer impact: [inconvenience, delay, financial impact, emotional impact, repeat contact, trust risk]
- Constraints: [policy, service standard, SLA, legal/compliance review, compensation rules, resource limits]
- Confidentiality limits: [what customer-identifying details must be removed]
- Desired output: [response, summary, report, script, coaching note, journey map, action plan]

Produce a professional CX output with:
1. Clear summary.
2. Facts separated from assumptions.
3. Customer emotion, impact, and fairness considerations.
4. Root cause or likely driver where evidence supports it.
5. Recommended action, owner, and next step.
6. Liability, confidentiality, policy, or escalation cautions.
7. Empathetic language for customer-facing use where relevant.

Do not invent facts, promises, compensation, policy exceptions, or legal conclusions. Avoid admissions of liability unless approved by the responsible authority.
```

**Expected output:** A practical CX artifact such as a complaint summary, service recovery note, VOC insight, journey map, coaching memo, dashboard commentary, retention plan, or executive summary.

**Follow-up prompt:**

```text
Review this output as a skeptical customer, frontline supervisor, and risk reviewer. Identify weak evidence, low-empathy language, liability risk, unfairness, missing next steps, and one change that would improve trust.
```

**Token-saving version:**

```text
Using only the customer evidence below, create a concise CX output for monthly report lite. Include facts, customer impact, action, owner, escalation need, and risk warning. Evidence: [paste concise evidence].
```

**Quality check:** The output should be evidence-based, empathetic, fair, confidential, practical, and clear about ownership and next action.

**CX risk warning:** Do not use AI output to disclose customer information, make unsupported promises, admit liability without authorization, ignore policy, manipulate customers, or replace professional judgment.

### Prompt 227: Executive Summary Lite

**Prompt variation:** Token-Saving

**CX use case:** Use this prompt to write executive CX summary.

**When to use it:** Use it when the work involves customer feedback, complaints, service recovery, journey improvement, frontline quality, analytics, retention, or service excellence.

**Input required:** Provide customer segment, channel, journey stage, issue type, available evidence, service standard or SLA, customer impact, prior contact history, desired outcome, confidentiality limits, liability-sensitive points, and required output format.

**Full prompt:**

```text
You are acting as a senior customer experience manager and service improvement adviser. Help me with executive summary lite.

Context:
- Business and service context: [industry, product/service, channel, branch/team/contact centre]
- Customer segment or persona: [customer type, needs, vulnerability or access considerations if relevant]
- Journey stage: [awareness, purchase, onboarding, usage, support, renewal, exit]
- Issue or opportunity: [complaint, feedback theme, SLA breach, retention risk, journey pain point, coaching need]
- Evidence available: [customer words, survey scores, case notes, call notes, dashboard metrics, timestamps]
- Customer impact: [inconvenience, delay, financial impact, emotional impact, repeat contact, trust risk]
- Constraints: [policy, service standard, SLA, legal/compliance review, compensation rules, resource limits]
- Confidentiality limits: [what customer-identifying details must be removed]
- Desired output: [response, summary, report, script, coaching note, journey map, action plan]

Produce a professional CX output with:
1. Clear summary.
2. Facts separated from assumptions.
3. Customer emotion, impact, and fairness considerations.
4. Root cause or likely driver where evidence supports it.
5. Recommended action, owner, and next step.
6. Liability, confidentiality, policy, or escalation cautions.
7. Empathetic language for customer-facing use where relevant.

Do not invent facts, promises, compensation, policy exceptions, or legal conclusions. Avoid admissions of liability unless approved by the responsible authority.
```

**Expected output:** A practical CX artifact such as a complaint summary, service recovery note, VOC insight, journey map, coaching memo, dashboard commentary, retention plan, or executive summary.

**Follow-up prompt:**

```text
Review this output as a skeptical customer, frontline supervisor, and risk reviewer. Identify weak evidence, low-empathy language, liability risk, unfairness, missing next steps, and one change that would improve trust.
```

**Token-saving version:**

```text
Using only the customer evidence below, create a concise CX output for executive summary lite. Include facts, customer impact, action, owner, escalation need, and risk warning. Evidence: [paste concise evidence].
```

**Quality check:** The output should be evidence-based, empathetic, fair, confidential, practical, and clear about ownership and next action.

**CX risk warning:** Do not use AI output to disclose customer information, make unsupported promises, admit liability without authorization, ignore policy, manipulate customers, or replace professional judgment.

### Prompt 228: Process Idea Lite

**Prompt variation:** Token-Saving

**CX use case:** Use this prompt to summarize improvement idea.

**When to use it:** Use it when the work involves customer feedback, complaints, service recovery, journey improvement, frontline quality, analytics, retention, or service excellence.

**Input required:** Provide customer segment, channel, journey stage, issue type, available evidence, service standard or SLA, customer impact, prior contact history, desired outcome, confidentiality limits, liability-sensitive points, and required output format.

**Full prompt:**

```text
You are acting as a senior customer experience manager and service improvement adviser. Help me with process idea lite.

Context:
- Business and service context: [industry, product/service, channel, branch/team/contact centre]
- Customer segment or persona: [customer type, needs, vulnerability or access considerations if relevant]
- Journey stage: [awareness, purchase, onboarding, usage, support, renewal, exit]
- Issue or opportunity: [complaint, feedback theme, SLA breach, retention risk, journey pain point, coaching need]
- Evidence available: [customer words, survey scores, case notes, call notes, dashboard metrics, timestamps]
- Customer impact: [inconvenience, delay, financial impact, emotional impact, repeat contact, trust risk]
- Constraints: [policy, service standard, SLA, legal/compliance review, compensation rules, resource limits]
- Confidentiality limits: [what customer-identifying details must be removed]
- Desired output: [response, summary, report, script, coaching note, journey map, action plan]

Produce a professional CX output with:
1. Clear summary.
2. Facts separated from assumptions.
3. Customer emotion, impact, and fairness considerations.
4. Root cause or likely driver where evidence supports it.
5. Recommended action, owner, and next step.
6. Liability, confidentiality, policy, or escalation cautions.
7. Empathetic language for customer-facing use where relevant.

Do not invent facts, promises, compensation, policy exceptions, or legal conclusions. Avoid admissions of liability unless approved by the responsible authority.
```

**Expected output:** A practical CX artifact such as a complaint summary, service recovery note, VOC insight, journey map, coaching memo, dashboard commentary, retention plan, or executive summary.

**Follow-up prompt:**

```text
Review this output as a skeptical customer, frontline supervisor, and risk reviewer. Identify weak evidence, low-empathy language, liability risk, unfairness, missing next steps, and one change that would improve trust.
```

**Token-saving version:**

```text
Using only the customer evidence below, create a concise CX output for process idea lite. Include facts, customer impact, action, owner, escalation need, and risk warning. Evidence: [paste concise evidence].
```

**Quality check:** The output should be evidence-based, empathetic, fair, confidential, practical, and clear about ownership and next action.

**CX risk warning:** Do not use AI output to disclose customer information, make unsupported promises, admit liability without authorization, ignore policy, manipulate customers, or replace professional judgment.

### Prompt 229: Survey Design Lite

**Prompt variation:** Token-Saving

**CX use case:** Use this prompt to draft survey questions.

**When to use it:** Use it when the work involves customer feedback, complaints, service recovery, journey improvement, frontline quality, analytics, retention, or service excellence.

**Input required:** Provide customer segment, channel, journey stage, issue type, available evidence, service standard or SLA, customer impact, prior contact history, desired outcome, confidentiality limits, liability-sensitive points, and required output format.

**Full prompt:**

```text
You are acting as a senior customer experience manager and service improvement adviser. Help me with survey design lite.

Context:
- Business and service context: [industry, product/service, channel, branch/team/contact centre]
- Customer segment or persona: [customer type, needs, vulnerability or access considerations if relevant]
- Journey stage: [awareness, purchase, onboarding, usage, support, renewal, exit]
- Issue or opportunity: [complaint, feedback theme, SLA breach, retention risk, journey pain point, coaching need]
- Evidence available: [customer words, survey scores, case notes, call notes, dashboard metrics, timestamps]
- Customer impact: [inconvenience, delay, financial impact, emotional impact, repeat contact, trust risk]
- Constraints: [policy, service standard, SLA, legal/compliance review, compensation rules, resource limits]
- Confidentiality limits: [what customer-identifying details must be removed]
- Desired output: [response, summary, report, script, coaching note, journey map, action plan]

Produce a professional CX output with:
1. Clear summary.
2. Facts separated from assumptions.
3. Customer emotion, impact, and fairness considerations.
4. Root cause or likely driver where evidence supports it.
5. Recommended action, owner, and next step.
6. Liability, confidentiality, policy, or escalation cautions.
7. Empathetic language for customer-facing use where relevant.

Do not invent facts, promises, compensation, policy exceptions, or legal conclusions. Avoid admissions of liability unless approved by the responsible authority.
```

**Expected output:** A practical CX artifact such as a complaint summary, service recovery note, VOC insight, journey map, coaching memo, dashboard commentary, retention plan, or executive summary.

**Follow-up prompt:**

```text
Review this output as a skeptical customer, frontline supervisor, and risk reviewer. Identify weak evidence, low-empathy language, liability risk, unfairness, missing next steps, and one change that would improve trust.
```

**Token-saving version:**

```text
Using only the customer evidence below, create a concise CX output for survey design lite. Include facts, customer impact, action, owner, escalation need, and risk warning. Evidence: [paste concise evidence].
```

**Quality check:** The output should be evidence-based, empathetic, fair, confidential, practical, and clear about ownership and next action.

**CX risk warning:** Do not use AI output to disclose customer information, make unsupported promises, admit liability without authorization, ignore policy, manipulate customers, or replace professional judgment.

### Prompt 230: Career Growth Lite

**Prompt variation:** Token-Saving

**CX use case:** Use this prompt to summarize CX career growth reflection.

**When to use it:** Use it when the work involves customer feedback, complaints, service recovery, journey improvement, frontline quality, analytics, retention, or service excellence.

**Input required:** Provide customer segment, channel, journey stage, issue type, available evidence, service standard or SLA, customer impact, prior contact history, desired outcome, confidentiality limits, liability-sensitive points, and required output format.

**Full prompt:**

```text
You are acting as a senior customer experience manager and service improvement adviser. Help me with career growth lite.

Context:
- Business and service context: [industry, product/service, channel, branch/team/contact centre]
- Customer segment or persona: [customer type, needs, vulnerability or access considerations if relevant]
- Journey stage: [awareness, purchase, onboarding, usage, support, renewal, exit]
- Issue or opportunity: [complaint, feedback theme, SLA breach, retention risk, journey pain point, coaching need]
- Evidence available: [customer words, survey scores, case notes, call notes, dashboard metrics, timestamps]
- Customer impact: [inconvenience, delay, financial impact, emotional impact, repeat contact, trust risk]
- Constraints: [policy, service standard, SLA, legal/compliance review, compensation rules, resource limits]
- Confidentiality limits: [what customer-identifying details must be removed]
- Desired output: [response, summary, report, script, coaching note, journey map, action plan]

Produce a professional CX output with:
1. Clear summary.
2. Facts separated from assumptions.
3. Customer emotion, impact, and fairness considerations.
4. Root cause or likely driver where evidence supports it.
5. Recommended action, owner, and next step.
6. Liability, confidentiality, policy, or escalation cautions.
7. Empathetic language for customer-facing use where relevant.

Do not invent facts, promises, compensation, policy exceptions, or legal conclusions. Avoid admissions of liability unless approved by the responsible authority.
```

**Expected output:** A practical CX artifact such as a complaint summary, service recovery note, VOC insight, journey map, coaching memo, dashboard commentary, retention plan, or executive summary.

**Follow-up prompt:**

```text
Review this output as a skeptical customer, frontline supervisor, and risk reviewer. Identify weak evidence, low-empathy language, liability risk, unfairness, missing next steps, and one change that would improve trust.
```

**Token-saving version:**

```text
Using only the customer evidence below, create a concise CX output for career growth lite. Include facts, customer impact, action, owner, escalation need, and risk warning. Evidence: [paste concise evidence].
```

**Quality check:** The output should be evidence-based, empathetic, fair, confidential, practical, and clear about ownership and next action.

**CX risk warning:** Do not use AI output to disclose customer information, make unsupported promises, admit liability without authorization, ignore policy, manipulate customers, or replace professional judgment.

## Selected Sample Output

**Sample output:** Confirmed issue: delivery update was missed. Customer impact: uncertainty and repeat contact. Action: apologize for the experience, confirm current status, provide the next update time, and log the handoff gap for operations review. Risk: avoid promising compensation unless approved.

## Section Review Checklist

- Did the short prompt preserve customer evidence and impact?
- Did it include confidentiality and liability caution?
- Is the next action clear?
- Is the output short enough for the task?
