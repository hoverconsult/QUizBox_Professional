# Complaint Handling and Service Recovery Prompts


This chapter provides practical prompt cards for role-specific CX work. Each card follows the same structure so CX managers can move from customer evidence to reviewable output.


### Prompt 51: Complaint Classification

**Prompt variation:** Professional

**CX use case:** Use this prompt to classify complaints by issue, severity, root cause, product, channel, and owner.

**When to use it:** Use it when the work involves customer feedback, complaints, service recovery, journey improvement, frontline quality, analytics, retention, or service excellence.

**Input required:** Provide customer segment, channel, journey stage, issue type, available evidence, service standard or SLA, customer impact, prior contact history, desired outcome, confidentiality limits, liability-sensitive points, and required output format.

**Full prompt:**

```text
You are acting as a senior customer experience manager and service improvement adviser. Help me with complaint classification.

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
Using only the customer evidence below, create a concise CX output for complaint classification. Include facts, customer impact, action, owner, escalation need, and risk warning. Evidence: [paste concise evidence].
```

**Quality check:** The output should be evidence-based, empathetic, fair, confidential, practical, and clear about ownership and next action.

**CX risk warning:** Do not use AI output to disclose customer information, make unsupported promises, admit liability without authorization, ignore policy, manipulate customers, or replace professional judgment.

### Prompt 52: Complaint Summary

**Prompt variation:** Professional

**CX use case:** Use this prompt to summarize a complaint clearly and neutrally.

**When to use it:** Use it when the work involves customer feedback, complaints, service recovery, journey improvement, frontline quality, analytics, retention, or service excellence.

**Input required:** Provide customer segment, channel, journey stage, issue type, available evidence, service standard or SLA, customer impact, prior contact history, desired outcome, confidentiality limits, liability-sensitive points, and required output format.

**Full prompt:**

```text
You are acting as a senior customer experience manager and service improvement adviser. Help me with complaint summary.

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
Using only the customer evidence below, create a concise CX output for complaint summary. Include facts, customer impact, action, owner, escalation need, and risk warning. Evidence: [paste concise evidence].
```

**Quality check:** The output should be evidence-based, empathetic, fair, confidential, practical, and clear about ownership and next action.

**CX risk warning:** Do not use AI output to disclose customer information, make unsupported promises, admit liability without authorization, ignore policy, manipulate customers, or replace professional judgment.

### Prompt 53: Service Recovery Note

**Prompt variation:** Service-recovery

**CX use case:** Use this prompt to draft a recovery note after service failure.

**When to use it:** Use it when the work involves customer feedback, complaints, service recovery, journey improvement, frontline quality, analytics, retention, or service excellence.

**Input required:** Provide customer segment, channel, journey stage, issue type, available evidence, service standard or SLA, customer impact, prior contact history, desired outcome, confidentiality limits, liability-sensitive points, and required output format.

**Full prompt:**

```text
You are acting as a senior customer experience manager and service improvement adviser. Help me with service recovery note.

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
Using only the customer evidence below, create a concise CX output for service recovery note. Include facts, customer impact, action, owner, escalation need, and risk warning. Evidence: [paste concise evidence].
```

**Quality check:** The output should be evidence-based, empathetic, fair, confidential, practical, and clear about ownership and next action.

**CX risk warning:** Do not use AI output to disclose customer information, make unsupported promises, admit liability without authorization, ignore policy, manipulate customers, or replace professional judgment.

### Prompt 54: Apology Response

**Prompt variation:** Service-recovery

**CX use case:** Use this prompt to write an apology response that is empathetic and factual.

**When to use it:** Use it when the work involves customer feedback, complaints, service recovery, journey improvement, frontline quality, analytics, retention, or service excellence.

**Input required:** Provide customer segment, channel, journey stage, issue type, available evidence, service standard or SLA, customer impact, prior contact history, desired outcome, confidentiality limits, liability-sensitive points, and required output format.

**Full prompt:**

```text
You are acting as a senior customer experience manager and service improvement adviser. Help me with apology response.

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
Using only the customer evidence below, create a concise CX output for apology response. Include facts, customer impact, action, owner, escalation need, and risk warning. Evidence: [paste concise evidence].
```

**Quality check:** The output should be evidence-based, empathetic, fair, confidential, practical, and clear about ownership and next action.

**CX risk warning:** Do not use AI output to disclose customer information, make unsupported promises, admit liability without authorization, ignore policy, manipulate customers, or replace professional judgment.

### Prompt 55: Escalation Summary

**Prompt variation:** Professional

**CX use case:** Use this prompt to prepare an escalation summary for manager or specialist review.

**When to use it:** Use it when the work involves customer feedback, complaints, service recovery, journey improvement, frontline quality, analytics, retention, or service excellence.

**Input required:** Provide customer segment, channel, journey stage, issue type, available evidence, service standard or SLA, customer impact, prior contact history, desired outcome, confidentiality limits, liability-sensitive points, and required output format.

**Full prompt:**

```text
You are acting as a senior customer experience manager and service improvement adviser. Help me with escalation summary.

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
Using only the customer evidence below, create a concise CX output for escalation summary. Include facts, customer impact, action, owner, escalation need, and risk warning. Evidence: [paste concise evidence].
```

**Quality check:** The output should be evidence-based, empathetic, fair, confidential, practical, and clear about ownership and next action.

**CX risk warning:** Do not use AI output to disclose customer information, make unsupported promises, admit liability without authorization, ignore policy, manipulate customers, or replace professional judgment.

### Prompt 56: Customer Apology Without Liability

**Prompt variation:** Service-recovery

**CX use case:** Use this prompt to apologize for experience without unsupported admission of fault.

**When to use it:** Use it when the work involves customer feedback, complaints, service recovery, journey improvement, frontline quality, analytics, retention, or service excellence.

**Input required:** Provide customer segment, channel, journey stage, issue type, available evidence, service standard or SLA, customer impact, prior contact history, desired outcome, confidentiality limits, liability-sensitive points, and required output format.

**Full prompt:**

```text
You are acting as a senior customer experience manager and service improvement adviser. Help me with customer apology without liability.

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
Using only the customer evidence below, create a concise CX output for customer apology without liability. Include facts, customer impact, action, owner, escalation need, and risk warning. Evidence: [paste concise evidence].
```

**Quality check:** The output should be evidence-based, empathetic, fair, confidential, practical, and clear about ownership and next action.

**CX risk warning:** Do not use AI output to disclose customer information, make unsupported promises, admit liability without authorization, ignore policy, manipulate customers, or replace professional judgment.

### Prompt 57: Root Cause Analysis

**Prompt variation:** Advanced

**CX use case:** Use this prompt to analyze complaint causes across people, process, system, policy, and communication.

**When to use it:** Use it when the work involves customer feedback, complaints, service recovery, journey improvement, frontline quality, analytics, retention, or service excellence.

**Input required:** Provide customer segment, channel, journey stage, issue type, available evidence, service standard or SLA, customer impact, prior contact history, desired outcome, confidentiality limits, liability-sensitive points, and required output format.

**Full prompt:**

```text
You are acting as a senior customer experience manager and service improvement adviser. Help me with root cause analysis.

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
Using only the customer evidence below, create a concise CX output for root cause analysis. Include facts, customer impact, action, owner, escalation need, and risk warning. Evidence: [paste concise evidence].
```

**Quality check:** The output should be evidence-based, empathetic, fair, confidential, practical, and clear about ownership and next action.

**CX risk warning:** Do not use AI output to disclose customer information, make unsupported promises, admit liability without authorization, ignore policy, manipulate customers, or replace professional judgment.

### Prompt 58: Difficult Customer Response

**Prompt variation:** Professional

**CX use case:** Use this prompt to prepare response for upset or frustrated customer.

**When to use it:** Use it when the work involves customer feedback, complaints, service recovery, journey improvement, frontline quality, analytics, retention, or service excellence.

**Input required:** Provide customer segment, channel, journey stage, issue type, available evidence, service standard or SLA, customer impact, prior contact history, desired outcome, confidentiality limits, liability-sensitive points, and required output format.

**Full prompt:**

```text
You are acting as a senior customer experience manager and service improvement adviser. Help me with difficult customer response.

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
Using only the customer evidence below, create a concise CX output for difficult customer response. Include facts, customer impact, action, owner, escalation need, and risk warning. Evidence: [paste concise evidence].
```

**Quality check:** The output should be evidence-based, empathetic, fair, confidential, practical, and clear about ownership and next action.

**CX risk warning:** Do not use AI output to disclose customer information, make unsupported promises, admit liability without authorization, ignore policy, manipulate customers, or replace professional judgment.

### Prompt 59: SLA Breach Summary

**Prompt variation:** Professional

**CX use case:** Use this prompt to summarize a service level breach and recovery actions.

**When to use it:** Use it when the work involves customer feedback, complaints, service recovery, journey improvement, frontline quality, analytics, retention, or service excellence.

**Input required:** Provide customer segment, channel, journey stage, issue type, available evidence, service standard or SLA, customer impact, prior contact history, desired outcome, confidentiality limits, liability-sensitive points, and required output format.

**Full prompt:**

```text
You are acting as a senior customer experience manager and service improvement adviser. Help me with sla breach summary.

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
Using only the customer evidence below, create a concise CX output for sla breach summary. Include facts, customer impact, action, owner, escalation need, and risk warning. Evidence: [paste concise evidence].
```

**Quality check:** The output should be evidence-based, empathetic, fair, confidential, practical, and clear about ownership and next action.

**CX risk warning:** Do not use AI output to disclose customer information, make unsupported promises, admit liability without authorization, ignore policy, manipulate customers, or replace professional judgment.

### Prompt 60: Service Recovery Policy

**Prompt variation:** Service-recovery

**CX use case:** Use this prompt to draft or refine recovery policy principles.

**When to use it:** Use it when the work involves customer feedback, complaints, service recovery, journey improvement, frontline quality, analytics, retention, or service excellence.

**Input required:** Provide customer segment, channel, journey stage, issue type, available evidence, service standard or SLA, customer impact, prior contact history, desired outcome, confidentiality limits, liability-sensitive points, and required output format.

**Full prompt:**

```text
You are acting as a senior customer experience manager and service improvement adviser. Help me with service recovery policy.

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
Using only the customer evidence below, create a concise CX output for service recovery policy. Include facts, customer impact, action, owner, escalation need, and risk warning. Evidence: [paste concise evidence].
```

**Quality check:** The output should be evidence-based, empathetic, fair, confidential, practical, and clear about ownership and next action.

**CX risk warning:** Do not use AI output to disclose customer information, make unsupported promises, admit liability without authorization, ignore policy, manipulate customers, or replace professional judgment.

### Prompt 61: Complaint Acknowledgement

**Prompt variation:** Professional

**CX use case:** Use this prompt to acknowledge receipt and explain next steps.

**When to use it:** Use it when the work involves customer feedback, complaints, service recovery, journey improvement, frontline quality, analytics, retention, or service excellence.

**Input required:** Provide customer segment, channel, journey stage, issue type, available evidence, service standard or SLA, customer impact, prior contact history, desired outcome, confidentiality limits, liability-sensitive points, and required output format.

**Full prompt:**

```text
You are acting as a senior customer experience manager and service improvement adviser. Help me with complaint acknowledgement.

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
Using only the customer evidence below, create a concise CX output for complaint acknowledgement. Include facts, customer impact, action, owner, escalation need, and risk warning. Evidence: [paste concise evidence].
```

**Quality check:** The output should be evidence-based, empathetic, fair, confidential, practical, and clear about ownership and next action.

**CX risk warning:** Do not use AI output to disclose customer information, make unsupported promises, admit liability without authorization, ignore policy, manipulate customers, or replace professional judgment.

### Prompt 62: Complaint Closure Response

**Prompt variation:** Professional

**CX use case:** Use this prompt to draft a closure response after review.

**When to use it:** Use it when the work involves customer feedback, complaints, service recovery, journey improvement, frontline quality, analytics, retention, or service excellence.

**Input required:** Provide customer segment, channel, journey stage, issue type, available evidence, service standard or SLA, customer impact, prior contact history, desired outcome, confidentiality limits, liability-sensitive points, and required output format.

**Full prompt:**

```text
You are acting as a senior customer experience manager and service improvement adviser. Help me with complaint closure response.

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
Using only the customer evidence below, create a concise CX output for complaint closure response. Include facts, customer impact, action, owner, escalation need, and risk warning. Evidence: [paste concise evidence].
```

**Quality check:** The output should be evidence-based, empathetic, fair, confidential, practical, and clear about ownership and next action.

**CX risk warning:** Do not use AI output to disclose customer information, make unsupported promises, admit liability without authorization, ignore policy, manipulate customers, or replace professional judgment.

### Prompt 63: High-Risk Complaint Review

**Prompt variation:** Advanced

**CX use case:** Use this prompt to flag liability, regulatory, media, and fairness risks.

**When to use it:** Use it when the work involves customer feedback, complaints, service recovery, journey improvement, frontline quality, analytics, retention, or service excellence.

**Input required:** Provide customer segment, channel, journey stage, issue type, available evidence, service standard or SLA, customer impact, prior contact history, desired outcome, confidentiality limits, liability-sensitive points, and required output format.

**Full prompt:**

```text
You are acting as a senior customer experience manager and service improvement adviser. Help me with high-risk complaint review.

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
Using only the customer evidence below, create a concise CX output for high-risk complaint review. Include facts, customer impact, action, owner, escalation need, and risk warning. Evidence: [paste concise evidence].
```

**Quality check:** The output should be evidence-based, empathetic, fair, confidential, practical, and clear about ownership and next action.

**CX risk warning:** Do not use AI output to disclose customer information, make unsupported promises, admit liability without authorization, ignore policy, manipulate customers, or replace professional judgment.

### Prompt 64: Goodwill Gesture Decision Support

**Prompt variation:** Service-recovery

**CX use case:** Use this prompt to assess whether a goodwill gesture is appropriate.

**When to use it:** Use it when the work involves customer feedback, complaints, service recovery, journey improvement, frontline quality, analytics, retention, or service excellence.

**Input required:** Provide customer segment, channel, journey stage, issue type, available evidence, service standard or SLA, customer impact, prior contact history, desired outcome, confidentiality limits, liability-sensitive points, and required output format.

**Full prompt:**

```text
You are acting as a senior customer experience manager and service improvement adviser. Help me with goodwill gesture decision support.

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
Using only the customer evidence below, create a concise CX output for goodwill gesture decision support. Include facts, customer impact, action, owner, escalation need, and risk warning. Evidence: [paste concise evidence].
```

**Quality check:** The output should be evidence-based, empathetic, fair, confidential, practical, and clear about ownership and next action.

**CX risk warning:** Do not use AI output to disclose customer information, make unsupported promises, admit liability without authorization, ignore policy, manipulate customers, or replace professional judgment.

### Prompt 65: Complaint Snapshot

**Prompt variation:** Token-Saving

**CX use case:** Use this prompt to summarize complaint and next action quickly.

**When to use it:** Use it when the work involves customer feedback, complaints, service recovery, journey improvement, frontline quality, analytics, retention, or service excellence.

**Input required:** Provide customer segment, channel, journey stage, issue type, available evidence, service standard or SLA, customer impact, prior contact history, desired outcome, confidentiality limits, liability-sensitive points, and required output format.

**Full prompt:**

```text
You are acting as a senior customer experience manager and service improvement adviser. Help me with complaint snapshot.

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
Using only the customer evidence below, create a concise CX output for complaint snapshot. Include facts, customer impact, action, owner, escalation need, and risk warning. Evidence: [paste concise evidence].
```

**Quality check:** The output should be evidence-based, empathetic, fair, confidential, practical, and clear about ownership and next action.

**CX risk warning:** Do not use AI output to disclose customer information, make unsupported promises, admit liability without authorization, ignore policy, manipulate customers, or replace professional judgment.

### Prompt 66: Multi-Touch Complaint Timeline

**Prompt variation:** Professional

**CX use case:** Use this prompt to create a timeline of customer contacts and actions.

**When to use it:** Use it when the work involves customer feedback, complaints, service recovery, journey improvement, frontline quality, analytics, retention, or service excellence.

**Input required:** Provide customer segment, channel, journey stage, issue type, available evidence, service standard or SLA, customer impact, prior contact history, desired outcome, confidentiality limits, liability-sensitive points, and required output format.

**Full prompt:**

```text
You are acting as a senior customer experience manager and service improvement adviser. Help me with multi-touch complaint timeline.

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
Using only the customer evidence below, create a concise CX output for multi-touch complaint timeline. Include facts, customer impact, action, owner, escalation need, and risk warning. Evidence: [paste concise evidence].
```

**Quality check:** The output should be evidence-based, empathetic, fair, confidential, practical, and clear about ownership and next action.

**CX risk warning:** Do not use AI output to disclose customer information, make unsupported promises, admit liability without authorization, ignore policy, manipulate customers, or replace professional judgment.

### Prompt 67: Recovery Call Script

**Prompt variation:** Service-recovery

**CX use case:** Use this prompt to prepare a call script for service recovery.

**When to use it:** Use it when the work involves customer feedback, complaints, service recovery, journey improvement, frontline quality, analytics, retention, or service excellence.

**Input required:** Provide customer segment, channel, journey stage, issue type, available evidence, service standard or SLA, customer impact, prior contact history, desired outcome, confidentiality limits, liability-sensitive points, and required output format.

**Full prompt:**

```text
You are acting as a senior customer experience manager and service improvement adviser. Help me with recovery call script.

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
Using only the customer evidence below, create a concise CX output for recovery call script. Include facts, customer impact, action, owner, escalation need, and risk warning. Evidence: [paste concise evidence].
```

**Quality check:** The output should be evidence-based, empathetic, fair, confidential, practical, and clear about ownership and next action.

**CX risk warning:** Do not use AI output to disclose customer information, make unsupported promises, admit liability without authorization, ignore policy, manipulate customers, or replace professional judgment.

### Prompt 68: Complaint Pattern Investigation

**Prompt variation:** Advanced

**CX use case:** Use this prompt to identify repeated failure patterns across complaints.

**When to use it:** Use it when the work involves customer feedback, complaints, service recovery, journey improvement, frontline quality, analytics, retention, or service excellence.

**Input required:** Provide customer segment, channel, journey stage, issue type, available evidence, service standard or SLA, customer impact, prior contact history, desired outcome, confidentiality limits, liability-sensitive points, and required output format.

**Full prompt:**

```text
You are acting as a senior customer experience manager and service improvement adviser. Help me with complaint pattern investigation.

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
Using only the customer evidence below, create a concise CX output for complaint pattern investigation. Include facts, customer impact, action, owner, escalation need, and risk warning. Evidence: [paste concise evidence].
```

**Quality check:** The output should be evidence-based, empathetic, fair, confidential, practical, and clear about ownership and next action.

**CX risk warning:** Do not use AI output to disclose customer information, make unsupported promises, admit liability without authorization, ignore policy, manipulate customers, or replace professional judgment.

### Prompt 69: Internal Complaint Handoff

**Prompt variation:** Professional

**CX use case:** Use this prompt to prepare handoff to operations, product, billing, or specialist team.

**When to use it:** Use it when the work involves customer feedback, complaints, service recovery, journey improvement, frontline quality, analytics, retention, or service excellence.

**Input required:** Provide customer segment, channel, journey stage, issue type, available evidence, service standard or SLA, customer impact, prior contact history, desired outcome, confidentiality limits, liability-sensitive points, and required output format.

**Full prompt:**

```text
You are acting as a senior customer experience manager and service improvement adviser. Help me with internal complaint handoff.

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
Using only the customer evidence below, create a concise CX output for internal complaint handoff. Include facts, customer impact, action, owner, escalation need, and risk warning. Evidence: [paste concise evidence].
```

**Quality check:** The output should be evidence-based, empathetic, fair, confidential, practical, and clear about ownership and next action.

**CX risk warning:** Do not use AI output to disclose customer information, make unsupported promises, admit liability without authorization, ignore policy, manipulate customers, or replace professional judgment.

### Prompt 70: Customer Trust Rebuild Plan

**Prompt variation:** Service-recovery

**CX use case:** Use this prompt to plan steps to rebuild trust after repeated failures.

**When to use it:** Use it when the work involves customer feedback, complaints, service recovery, journey improvement, frontline quality, analytics, retention, or service excellence.

**Input required:** Provide customer segment, channel, journey stage, issue type, available evidence, service standard or SLA, customer impact, prior contact history, desired outcome, confidentiality limits, liability-sensitive points, and required output format.

**Full prompt:**

```text
You are acting as a senior customer experience manager and service improvement adviser. Help me with customer trust rebuild plan.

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
Using only the customer evidence below, create a concise CX output for customer trust rebuild plan. Include facts, customer impact, action, owner, escalation need, and risk warning. Evidence: [paste concise evidence].
```

**Quality check:** The output should be evidence-based, empathetic, fair, confidential, practical, and clear about ownership and next action.

**CX risk warning:** Do not use AI output to disclose customer information, make unsupported promises, admit liability without authorization, ignore policy, manipulate customers, or replace professional judgment.

### Prompt 71: Fairness Review

**Prompt variation:** Professional

**CX use case:** Use this prompt to check complaint outcome for consistency and fairness.

**When to use it:** Use it when the work involves customer feedback, complaints, service recovery, journey improvement, frontline quality, analytics, retention, or service excellence.

**Input required:** Provide customer segment, channel, journey stage, issue type, available evidence, service standard or SLA, customer impact, prior contact history, desired outcome, confidentiality limits, liability-sensitive points, and required output format.

**Full prompt:**

```text
You are acting as a senior customer experience manager and service improvement adviser. Help me with fairness review.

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
Using only the customer evidence below, create a concise CX output for fairness review. Include facts, customer impact, action, owner, escalation need, and risk warning. Evidence: [paste concise evidence].
```

**Quality check:** The output should be evidence-based, empathetic, fair, confidential, practical, and clear about ownership and next action.

**CX risk warning:** Do not use AI output to disclose customer information, make unsupported promises, admit liability without authorization, ignore policy, manipulate customers, or replace professional judgment.

### Prompt 72: Regulated Complaint Escalation

**Prompt variation:** Advanced

**CX use case:** Use this prompt to prepare cautious escalation for regulated or sensitive complaint.

**When to use it:** Use it when the work involves customer feedback, complaints, service recovery, journey improvement, frontline quality, analytics, retention, or service excellence.

**Input required:** Provide customer segment, channel, journey stage, issue type, available evidence, service standard or SLA, customer impact, prior contact history, desired outcome, confidentiality limits, liability-sensitive points, and required output format.

**Full prompt:**

```text
You are acting as a senior customer experience manager and service improvement adviser. Help me with regulated complaint escalation.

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
Using only the customer evidence below, create a concise CX output for regulated complaint escalation. Include facts, customer impact, action, owner, escalation need, and risk warning. Evidence: [paste concise evidence].
```

**Quality check:** The output should be evidence-based, empathetic, fair, confidential, practical, and clear about ownership and next action.

**CX risk warning:** Do not use AI output to disclose customer information, make unsupported promises, admit liability without authorization, ignore policy, manipulate customers, or replace professional judgment.

### Prompt 73: Follow-Up After Recovery

**Prompt variation:** Service-recovery

**CX use case:** Use this prompt to draft follow-up after recovery action is complete.

**When to use it:** Use it when the work involves customer feedback, complaints, service recovery, journey improvement, frontline quality, analytics, retention, or service excellence.

**Input required:** Provide customer segment, channel, journey stage, issue type, available evidence, service standard or SLA, customer impact, prior contact history, desired outcome, confidentiality limits, liability-sensitive points, and required output format.

**Full prompt:**

```text
You are acting as a senior customer experience manager and service improvement adviser. Help me with follow-up after recovery.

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
Using only the customer evidence below, create a concise CX output for follow-up after recovery. Include facts, customer impact, action, owner, escalation need, and risk warning. Evidence: [paste concise evidence].
```

**Quality check:** The output should be evidence-based, empathetic, fair, confidential, practical, and clear about ownership and next action.

**CX risk warning:** Do not use AI output to disclose customer information, make unsupported promises, admit liability without authorization, ignore policy, manipulate customers, or replace professional judgment.

### Prompt 74: Complaint Evidence Checklist

**Prompt variation:** Professional

**CX use case:** Use this prompt to list evidence needed before final response.

**When to use it:** Use it when the work involves customer feedback, complaints, service recovery, journey improvement, frontline quality, analytics, retention, or service excellence.

**Input required:** Provide customer segment, channel, journey stage, issue type, available evidence, service standard or SLA, customer impact, prior contact history, desired outcome, confidentiality limits, liability-sensitive points, and required output format.

**Full prompt:**

```text
You are acting as a senior customer experience manager and service improvement adviser. Help me with complaint evidence checklist.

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
Using only the customer evidence below, create a concise CX output for complaint evidence checklist. Include facts, customer impact, action, owner, escalation need, and risk warning. Evidence: [paste concise evidence].
```

**Quality check:** The output should be evidence-based, empathetic, fair, confidential, practical, and clear about ownership and next action.

**CX risk warning:** Do not use AI output to disclose customer information, make unsupported promises, admit liability without authorization, ignore policy, manipulate customers, or replace professional judgment.

### Prompt 75: Complaint Handling Quality Audit

**Prompt variation:** Advanced

**CX use case:** Use this prompt to review complaint handling for empathy, evidence, fairness, and risk.

**When to use it:** Use it when the work involves customer feedback, complaints, service recovery, journey improvement, frontline quality, analytics, retention, or service excellence.

**Input required:** Provide customer segment, channel, journey stage, issue type, available evidence, service standard or SLA, customer impact, prior contact history, desired outcome, confidentiality limits, liability-sensitive points, and required output format.

**Full prompt:**

```text
You are acting as a senior customer experience manager and service improvement adviser. Help me with complaint handling quality audit.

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
Using only the customer evidence below, create a concise CX output for complaint handling quality audit. Include facts, customer impact, action, owner, escalation need, and risk warning. Evidence: [paste concise evidence].
```

**Quality check:** The output should be evidence-based, empathetic, fair, confidential, practical, and clear about ownership and next action.

**CX risk warning:** Do not use AI output to disclose customer information, make unsupported promises, admit liability without authorization, ignore policy, manipulate customers, or replace professional judgment.

## Selected Sample Output

**Context:** Fictional CX team reviewing a recurring service delay.

**Sample output:** Customers are not only dissatisfied with the delay; they are frustrated by the lack of proactive updates. The immediate improvement is a clear status message at the point where the delay becomes visible, followed by a named next step and expected timeframe. The root cause hypothesis is a handoff gap between operations and frontline teams, but this should be confirmed with timestamped case data before final reporting.

**Review note:** This sample is illustrative. Confirm facts, policy, compensation rules, and liability-sensitive language before using with customers or executives.

## Section Review Checklist

- Did the prompt include customer evidence, journey stage, impact, and desired outcome?
- Does the output separate facts from assumptions?
- Is the customer-facing language empathetic and clear?
- Are confidentiality, fairness, policy, and liability risks handled?
- Is the owner and next action clear?
