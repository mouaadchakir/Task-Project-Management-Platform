import React, { useState, useEffect } from 'react';
import { getProjects, getTasks, createTask, deleteTask, getUsers } from '../services/api';
import EditTaskModal from '../components/EditTaskModal';

const TasksPage = () => {
  const [projects, setProjects] = useState([]);
  const [selectedProject, setSelectedProject] = useState('');
  const [tasks, setTasks] = useState([]);
  const [users, setUsers] = useState([]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState('medium');
  const [deadline, setDeadline] = useState('');
  const [status, setStatus] = useState('todo');
  const [assignedUser, setAssignedUser] = useState('');
  const [editingTask, setEditingTask] = useState(null);

  useEffect(() => {
    fetchProjects();
    fetchUsers();
  }, []);

  useEffect(() => {
    if (selectedProject) {
      fetchTasks(selectedProject);
    }
  }, [selectedProject]);

  const fetchProjects = async () => {
    try {
      const response = await getProjects();
      setProjects(response.data);
    } catch (error) {
      console.error('Failed to fetch projects:', error);
    }
  };

  const fetchUsers = async () => {
    try {
      const response = await getUsers();
      setUsers(response.data);
    } catch (error) {
      console.error('Failed to fetch users:', error);
    }
  };

  const fetchTasks = async (projectId) => {
    try {
      const response = await getTasks(projectId);
      setTasks(response.data);
    } catch (error) {
      console.error('Failed to fetch tasks:', error);
    }
  };

  const handleCreateTask = async (e) => {
    e.preventDefault();
    try {
      await createTask(selectedProject, { title, description, priority, deadline, status, user_id: assignedUser });
      fetchTasks(selectedProject);
      // Reset form
      setTitle('');
      setDescription('');
      setPriority('medium');
      setDeadline('');
      setStatus('todo');
      setAssignedUser('');
    } catch (error) {
      console.error('Failed to create task:', error);
    }
  };

  const handleDeleteTask = async (id) => {
    try {
      await deleteTask(id);
      fetchTasks(selectedProject);
    } catch (error) {
      console.error('Failed to delete task:', error);
    }
  };

  return (
    <div className="container mx-auto">
      <h1 className="text-2xl font-bold mb-4">Tasks</h1>

      <div className="mb-4">
        <label className="block text-gray-700">Select Project</label>
        <select
          className="w-full p-2 border rounded"
          value={selectedProject}
          onChange={(e) => setSelectedProject(e.target.value)}
        >
          <option value="">-- Select a Project --</option>
          {projects.map(project => (
            <option key={project.id} value={project.id}>{project.title}</option>
          ))}
        </select>
      </div>

            {editingTask && (
        <EditTaskModal
          task={editingTask}
          users={users}
          closeModal={() => setEditingTask(null)}
          refreshTasks={() => fetchTasks(selectedProject)}
        />
      )}

      {selectedProject && (
        <>
          <div className="mb-8">
            <h2 className="text-xl font-bold mb-2">Create New Task</h2>
            <form onSubmit={handleCreateTask} className="bg-white p-4 rounded shadow">
              {/* Form fields for task creation */}
              <div className="mb-4">
                <label>Title</label>
                <input type="text" value={title} onChange={e => setTitle(e.target.value)} className="w-full p-2 border rounded" required />
              </div>
              <div className="mb-4">
                <label>Description</label>
                <textarea value={description} onChange={e => setDescription(e.target.value)} className="w-full p-2 border rounded" required></textarea>
              </div>
              <div className="mb-4">
                <label>Priority</label>
                <select value={priority} onChange={e => setPriority(e.target.value)} className="w-full p-2 border rounded">
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                </select>
              </div>
              <div className="mb-4">
                <label>Deadline</label>
                <input type="date" value={deadline} onChange={e => setDeadline(e.target.value)} className="w-full p-2 border rounded" required />
              </div>
              <div className="mb-4">
                <label>Status</label>
                <select value={status} onChange={e => setStatus(e.target.value)} className="w-full p-2 border rounded">
                  <option value="todo">To Do</option>
                  <option value="in-progress">In Progress</option>
                  <option value="done">Done</option>
                </select>
              </div>
              <div className="mb-4">
                <label>Assign to</label>
                <select value={assignedUser} onChange={e => setAssignedUser(e.target.value)} className="w-full p-2 border rounded" required>
                  <option value="">-- Select User --</option>
                  {users.map(user => (
                    <option key={user.id} value={user.id}>{user.name}</option>
                  ))}
                </select>
              </div>
              <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded">Create Task</button>
            </form>
          </div>

          <div>
            <h2 className="text-xl font-bold mb-2">Tasks</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {tasks.map(task => (
                <div key={task.id} className="bg-white p-4 rounded shadow">
                  <h3 className="font-bold">{task.title}</h3>
                  <p>{task.description}</p>
                  <p>Priority: {task.priority}</p>
                  <p>Status: {task.status}</p>
                  <p className="text-sm text-gray-500">Deadline: {task.deadline}</p>
                  <p className="text-sm text-gray-500">Assigned to: {task.user.name}</p>
                  <div className="mt-4">
                    <button onClick={() => setEditingTask(task)} className="bg-yellow-500 text-white px-2 py-1 rounded text-sm mr-2">Edit</button>
                    <button onClick={() => handleDeleteTask(task.id)} className="bg-red-500 text-white px-2 py-1 rounded text-sm">Delete</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default TasksPage;
