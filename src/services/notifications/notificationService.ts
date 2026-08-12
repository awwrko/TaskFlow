import notifee, {AndroidImportance, TimestampTrigger, TriggerType} from '@notifee/react-native';
import {Platform} from 'react-native';
import type {Task} from '@/models/Task';
const channelId = 'task-reminders';
export const notificationService = {
  async configure(): Promise<void> { if (Platform.OS === 'android') await notifee.createChannel({id:channelId,name:'Task reminders',importance:AndroidImportance.HIGH}); },
  async schedule(task: Task): Promise<void> { await notifee.cancelNotification(task.id); if (!task.reminderEnabled || !task.reminderDate || task.completed) return; const permission=await notifee.requestPermission(); if (permission.authorizationStatus < 1) return; const trigger: TimestampTrigger={type:TriggerType.TIMESTAMP,timestamp:task.reminderDate, alarmManager: {allowWhileIdle:true}}; await notifee.createTriggerNotification({id:task.id,title:'Task reminder',body:task.title,android:{channelId,pressAction:{id:'default'}}},trigger); },
  cancel: (id:string) => notifee.cancelNotification(id)
};
