
import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-onboarding',
  imports: [CommonModule],
  templateUrl: './onboarding.html',
  styleUrl: './onboarding.css',
})
export class Onboarding {
  checklist = signal([
    { label: 'Set up Google Account', checked: false },
    { label: 'Set up Fullsteam Microsoft 365 Account', checked: false },
    { label: 'Set up Workday', checked: false },
    { label: 'Set up Discord — join #sales-team channel', checked: false },
    { label: 'Attend Fullsteam HR Onboarding Call', checked: false },
    { label: 'Attend Urable Day 1 Training Call with Taylor Mulligan (taylor@urable.com)', checked: false },
    { label: 'Connect with Ryan Buttenbaum at designated time', checked: false },
    { label: 'Create dev account at dev-app.urable.com (use your Urable email)', checked: false },
    { label: 'Log in to Salesmate CRM — confirm access and review pipeline stages', checked: false },
    { label: 'Explore urable.com — note what questions come up', checked: false },
    { label: 'Read through this entire playbook (start to finish)', checked: false },
  ]);

  toggleCheck(i: number) {
    const arr = this.checklist().slice();
    arr[i].checked = !arr[i].checked;
    this.checklist.set(arr);
  }

  checkedCount() {
    return this.checklist().filter(item => item.checked).length;
  }

  progressPercent() {
    const total = this.checklist().length;
    const checked = this.checkedCount();
    return total ? (100 * checked / total).toFixed(0) + '%' : '0%';
  }
}
