import reducer, {setFilter} from '@/store/slices/tasksSlice';
describe('tasks slice', () => {
  it('changes task filter without changing tasks', () => {
    const state = reducer(undefined, setFilter('completed'));
    expect(state.filter).toBe('completed');
    expect(state.items).toEqual([]);
  });
});
