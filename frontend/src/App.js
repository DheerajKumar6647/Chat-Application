import React from 'react';
import { BrowserRouter as Router, Route, Switch, Redirect } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import Join from './components/Join/Join';
import Chat from './components/Chat/Chat';

const App = () => (
  <ThemeProvider>
    <Router>
      <Switch>
        <Route path="/" exact component={Join} />
        <Route path="/chat" component={Chat} />
        <Redirect to="/" />
      </Switch>
    </Router>
  </ThemeProvider>
);

export default App;
