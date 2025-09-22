from django.core.management.base import BaseCommand
from balance_checker.models import Student
from decimal import Decimal
import random

class Command(BaseCommand):
    help = 'Populate the database with sample student data'

    def handle(self, *args, **options):
        # Sample student data
        students_data = [
            {'student_id': 'STU001', 'first_name': 'John', 'last_name': 'Doe', 'email': 'john.doe@university.edu', 'course': 'Computer Science'},
            {'student_id': 'STU002', 'first_name': 'Jane', 'last_name': 'Smith', 'email': 'jane.smith@university.edu', 'course': 'Business Administration'},
            {'student_id': 'STU003', 'first_name': 'Mike', 'last_name': 'Johnson', 'email': 'mike.johnson@university.edu', 'course': 'Engineering'},
            {'student_id': 'STU004', 'first_name': 'Sarah', 'last_name': 'Williams', 'email': 'sarah.williams@university.edu', 'course': 'Psychology'},
            {'student_id': 'STU005', 'first_name': 'David', 'last_name': 'Brown', 'email': 'david.brown@university.edu', 'course': 'Mathematics'},
            {'student_id': 'STU006', 'first_name': 'Emily', 'last_name': 'Davis', 'email': 'emily.davis@university.edu', 'course': 'Biology'},
            {'student_id': 'STU007', 'first_name': 'Chris', 'last_name': 'Wilson', 'email': 'chris.wilson@university.edu', 'course': 'Economics'},
            {'student_id': 'STU008', 'first_name': 'Lisa', 'last_name': 'Anderson', 'email': 'lisa.anderson@university.edu', 'course': 'Art History'},
        ]

        created_count = 0
        for student_data in students_data:
            # Generate random balance between $0 and $500
            balance = Decimal(str(round(random.uniform(0, 500), 2)))
            
            student, created = Student.objects.get_or_create(
                student_id=student_data['student_id'],
                defaults={
                    'first_name': student_data['first_name'],
                    'last_name': student_data['last_name'],
                    'email': student_data['email'],
                    'course': student_data['course'],
                    'balance': balance,
                }
            )
            
            if created:
                created_count += 1
                self.stdout.write(
                    self.style.SUCCESS(f'Created student: {student.first_name} {student.last_name} (ID: {student.student_id}) - Balance: ${student.balance}')
                )
            else:
                self.stdout.write(
                    self.style.WARNING(f'Student already exists: {student.first_name} {student.last_name} (ID: {student.student_id})')
                )

        self.stdout.write(
            self.style.SUCCESS(f'Successfully created {created_count} new students')
        )
