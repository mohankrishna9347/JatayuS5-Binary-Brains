import os
from dotenv import load_dotenv
from google import genai

# Load environment variables
load_dotenv()

# Create Gemini client
client = genai.Client(
    api_key=os.getenv("GEMINI_API_KEY")
)


def analyze_incident(
    alarm_name,
    metric,
    value,
    threshold="Unknown",
    resource_name="Unknown",
    timestamp="Unknown"
):

    prompt = f"""
You are an AI-powered Site Reliability Engineering (SRE) and AIOps assistant responsible for intelligent infrastructure incident analysis.

Analyze the following cloud infrastructure alert and generate a concise, enterprise-grade operational summary.

Alert Details:
- Alarm Name: {alarm_name}
- Metric: {metric}
- Current Value: {value}
- Threshold: {threshold}
- Resource: {resource_name}
- Timestamp: {timestamp}

Provide the response in the following structured format:

1. Incident Summary
- Brief explanation of the detected issue.

2. Probable Root Cause
- Most likely technical cause of the alert.

3. Business Impact
- Potential impact on:
  - availability
  - performance
  - customer experience
  - business operations

4. Recommended Remediation
- Immediate operational remediation steps.
- Preventive recommendations if applicable.

5. Severity Level
- Classify strictly as one of:
  Critical
  High
  Medium
  Low

6. Automation Recommendation
- Classify strictly as one of:
  Auto-remediation
  Manual approval
  Monitoring only

7. Operational Notes
- Mention any additional observations useful for SRE/DevOps teams.

Requirements:
- Keep response concise.
- Keep response operationally focused.
- Use professional enterprise terminology.
- Avoid generic explanations.
- Provide actionable recommendations only.
- Do not include markdown formatting symbols.
"""

    try:

        response = client.models.generate_content(
            model="gemini-2.5-flash",
            contents=prompt
        )

        return response.text

    except Exception as e:

        return f"Gemini API Error: {str(e)}"