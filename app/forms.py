import re

from flask_wtf import FlaskForm
from wtforms import StringField, SubmitField, TextAreaField
from wtforms.validators import DataRequired, Length, Regexp

EMAIL_PATTERN = re.compile(r"^[^\s@]+@[^\s@]+\.[^\s@]+$")


class ContactForm(FlaskForm):
    name = StringField("Name", validators=[DataRequired(), Length(min=2, max=80)])
    email = StringField(
        "Email",
        validators=[
            DataRequired(),
            Regexp(EMAIL_PATTERN, message="Enter a valid email address."),
        ],
    )
    message = TextAreaField("Message", validators=[DataRequired(), Length(min=10, max=500)])
    submit = SubmitField("Send Message")
