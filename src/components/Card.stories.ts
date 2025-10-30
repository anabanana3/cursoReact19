
import type { Meta, StoryObj } from '@storybook/react-vite';
import {Card} from './Card';

const cardMeta =  {
  title: 'Components/Card',
  component: Card,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    colorTexto: { control: 'color' },
  },
} satisfies Meta<typeof Card>;
export default cardMeta;
type Story = StoryObj<typeof cardMeta>
export const Light:Story = {
  args: {
    textoPrimario: "Primera",
    textoSecundario: "Segunda",
    colorTexto: "#fff",
  },
};

export const Dark:Story = {
  args: {
    textoPrimario: "Primera",
    textoSecundario: "Segunda",
    colorTexto: "#000",
  },
};