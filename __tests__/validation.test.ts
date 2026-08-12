import {validateTask} from '@/utils/validation';
describe('task validation', () => {
  it('requires a title', () => expect(validateTask({title:' ',description:null,dueDate:null,reminderEnabled:false,reminderDate:null})).toBeTruthy());
  it('rejects past reminders', () => expect(validateTask({title:'Task',description:null,dueDate:null,reminderEnabled:true,reminderDate:1})).toBeTruthy());
});
