import React from 'react';
import { renderScenePart1 } from './scene/scenesPart1';
import { renderScenePart2 } from './scene/scenesPart2';

export const QUESTION_SCENE_KEYS = new Set([
  'test1:28',
  'test1:29',
  'test1:30',
  'test1:31',
  'test2:26',
  'test2:27',
  'test2:28',
  'test2:29',
  'test2:30',
  'test2:34',
  'test2:35',
  'test3:26',
  'test3:27',
  'test3:28',
  'test3:29',
  'test3:30',
  'test3:32',
  'test3:33',
  'test3:34',
  'test4:26',
  'test4:28',
  'test4:29',
  'test4:30',
  'test4:31',
  'test4:33',
  'test4:34',
  'test4:35',
]);

export const QuestionSceneSvg: React.FC<{ qKey: string }> = ({ qKey }) => {
  return <>{renderScenePart1(qKey) ?? renderScenePart2(qKey)}</>;
};
