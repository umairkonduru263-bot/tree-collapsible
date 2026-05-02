export const mockTreeData = {
  id: 'root',
  name: 'Project Root',
  type: 'folder',
  children: [
    {
      id: 'src',
      name: 'src',
      type: 'folder',
      children: [
        {
          id: 'components',
          name: 'components',
          type: 'folder',
          children: [
            { id: 'Header', name: 'Header.jsx', type: 'file' },
            { id: 'Footer', name: 'Footer.jsx', type: 'file' },
            { id: 'Sidebar', name: 'Sidebar.jsx', type: 'file' },
            { id: 'Modal', name: 'Modal.jsx', type: 'file' },
            { id: 'Button', name: 'Button.jsx', type: 'file' },
            { id: 'Input', name: 'Input.jsx', type: 'file' },
            { id: 'Dropdown', name: 'Dropdown.jsx', type: 'file' },
            { id: 'Card', name: 'Card.jsx', type: 'file' },
            {
              id: 'ui',
              name: 'ui',
              type: 'folder',
              children: [
                { id: 'Button', name: 'Button.jsx', type: 'file' },
                { id: 'Input', name: 'Input.jsx', type: 'file' },
                { id: 'Modal', name: 'Modal.jsx', type: 'file' },
                { id: 'Tooltip', name: 'Tooltip.jsx', type: 'file' },
                { id: 'Popover', name: 'Popover.jsx', type: 'file' }
              ]
            },
            {
              id: 'forms',
              name: 'forms',
              type: 'folder',
              children: [
                { id: 'LoginForm', name: 'LoginForm.jsx', type: 'file' },
                { id: 'RegisterForm', name: 'RegisterForm.jsx', type: 'file' },
                { id: 'ContactForm', name: 'ContactForm.jsx', type: 'file' }
              ]
            }
          ]
        },
        {
          id: 'pages',
          name: 'pages',
          type: 'folder',
          children: [
            { id: 'Home', name: 'Home.jsx', type: 'file' },
            { id: 'About', name: 'About.jsx', type: 'file' },
            { id: 'Contact', name: 'Contact.jsx', type: 'file' },
            { id: 'Dashboard', name: 'Dashboard.jsx', type: 'file' },
            { id: 'Profile', name: 'Profile.jsx', type: 'file' },
            { id: 'Settings', name: 'Settings.jsx', type: 'file' },
            {
              id: 'auth',
              name: 'auth',
              type: 'folder',
              children: [
                { id: 'Login', name: 'Login.jsx', type: 'file' },
                { id: 'Register', name: 'Register.jsx', type: 'file' },
                { id: 'ForgotPassword', name: 'ForgotPassword.jsx', type: 'file' }
              ]
            }
          ]
        },
        {
          id: 'utils',
          name: 'utils',
          type: 'folder',
          children: [
            { id: 'helpers', name: 'helpers.js', type: 'file' },
            { id: 'constants', name: 'constants.js', type: 'file' },
            { id: 'api', name: 'api.js', type: 'file' },
            { id: 'validation', name: 'validation.js', type: 'file' },
            { id: 'formatting', name: 'formatting.js', type: 'file' },
            { id: 'storage', name: 'storage.js', type: 'file' }
          ]
        },
        {
          id: 'hooks',
          name: 'hooks',
          type: 'folder',
          children: [
            { id: 'useAuth', name: 'useAuth.js', type: 'file' },
            { id: 'useApi', name: 'useApi.js', type: 'file' },
            { id: 'useLocalStorage', name: 'useLocalStorage.js', type: 'file' },
            { id: 'useDebounce', name: 'useDebounce.js', type: 'file' }
          ]
        },
        { id: 'App', name: 'App.jsx', type: 'file' },
        { id: 'main', name: 'main.jsx', type: 'file' },
        { id: 'index', name: 'index.css', type: 'file' },
        { id: 'App.css', name: 'App.css', type: 'file' }
      ]
    },
    {
      id: 'public',
      name: 'public',
      type: 'folder',
      children: [
        { id: 'index', name: 'index.html', type: 'file' },
        { id: 'favicon', name: 'favicon.ico', type: 'file' },
        { id: 'manifest', name: 'manifest.json', type: 'file' },
        { id: 'robots', name: 'robots.txt', type: 'file' },
        { id: 'sitemap', name: 'sitemap.xml', type: 'file' }
      ]
    },
    {
      id: 'node_modules',
      name: 'node_modules',
      type: 'folder',
      isLazy: true,
      children: []
    },
    {
      id: 'docs',
      name: 'docs',
      type: 'folder',
      children: [
        { id: 'README', name: 'README.md', type: 'file' },
        { id: 'CHANGELOG', name: 'CHANGELOG.md', type: 'file' },
        { id: 'CONTRIBUTING', name: 'CONTRIBUTING.md', type: 'file' },
        {
          id: 'api',
          name: 'api',
          type: 'folder',
          children: [
            { id: 'endpoints', name: 'endpoints.md', type: 'file' },
            { id: 'authentication', name: 'authentication.md', type: 'file' }
          ]
        }
      ]
    },
    { id: 'package', name: 'package.json', type: 'file' },
    { id: 'vite', name: 'vite.config.js', type: 'file' },
    { id: 'eslint', name: 'eslint.config.js', type: 'file' },
    { id: 'gitignore', name: '.gitignore', type: 'file' }
  ]
};

// Function to simulate lazy loading of node_modules
export const loadLazyChildren = async (nodeId) => {
  // Simulate API call delay
  await new Promise(resolve => setTimeout(resolve, 1000));

  if (nodeId === 'node_modules') {
    const packages = [
      'react', 'react-dom', 'vite', 'eslint', 'typescript', 'webpack',
      'babel-core', 'babel-loader', 'css-loader', 'style-loader',
      'html-webpack-plugin', 'webpack-dev-server', 'axios', 'lodash',
      'moment', 'jquery', 'bootstrap', 'redux', 'react-redux',
      'redux-thunk', 'redux-saga', 'react-router', 'react-router-dom',
      'formik', 'yup', 'styled-components', 'emotion', 'jest',
      'testing-library', 'enzyme', 'cypress', 'storybook', 'prettier',
      'husky', 'lint-staged', 'commitizen', 'cz-conventional-changelog'
    ];

    return packages.map(pkg => ({
      id: pkg,
      name: pkg,
      type: 'folder',
      children: [
        { id: `${pkg}-package`, name: 'package.json', type: 'file' },
        { id: `${pkg}-readme`, name: 'README.md', type: 'file' },
        { id: `${pkg}-license`, name: 'LICENSE', type: 'file' }
      ]
    }));
  }

  return [];
};