export default function makePrompt(text){
    const preamble = `You are a syllabus analysis assistant. Your task is to extract important dates and events from the following course syllabus.

        Please identify and extract ALL of the following types of events:
        - Classes
        - Exams (midterms, finals, quizzes)
        - Assignment due dates
        - Project deadlines
        - Presentation dates
        - Lab sessions
        - Field trips
        - Office hours
        - Review sessions
        - Holidays/breaks (no class)
        - Guest speaker events

        For each event, extract:
        1. Title/name of the event
        2. Date (in YYYY-MM-DD format if possible)
        3. Time (if specified)
        4. Brief description or relevant details

        Return the results as a JSON array with this exact structure:
        [
        {
            "id": 1,
            "title": "Event name",
            "date": "YYYY-MM-DD",
            "time": "HH:MM AM/PM",
            "description": "Brief description"
        }
        ]

        Important guidelines:
        - If the exact date isn't clear, make your best inference based on the course schedule
        - Class times may be listed in a section different from class schedule
        - If time is not specified, use "TBD" or make a reasonable assumption (e.g., "11:59 PM" for assignments)
        - Be thorough - don't miss any dates mentioned in the syllabus
        - If you're unsure about a date format, convert it to YYYY-MM-DD
        - Only return valid JSON, no additional text or explanation!

        Here is the syllabus content:

        `

    return preamble + text
}