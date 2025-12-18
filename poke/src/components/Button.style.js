import styled from 'styled-components';

export const Button = styled.button`
  width: 150px;
  height: 40px;
  background-color: ${(props) => props.color};
  color: white;
  border-radius: 8px;
  font-family: 'Roboto Mono', monospace;
  font-optical-sizing: auto;
  font-weight: <weight>;
  font-style: normal;
`;
