import React from 'react';
import 'bulma/css/bulma.css';
import './App.scss';

export const goodsFromServer = [
  'Dumplings',
  'Carrot',
  'Eggs',
  'Ice cream',
  'Apple',
  'Bread',
  'Fish',
  'Honey',
  'Jam',
  'Garlic',
];

enum SortType {
  NONE,
  ALPHABET,
  LENGTH,
}

type ReorderOptions = {
  sortType: SortType;
  isReversed: boolean;
};

// Use this function in the render method to prepare goods
export function getReorderedGoods(
  goods: string[],
  { sortType, isReversed }: ReorderOptions,
) {
  // To avoid the original array mutation
  const visibleGoods = [...goods];

  if (sortType === SortType.ALPHABET) {
    visibleGoods.sort((a, b) => a.localeCompare(b));
  }

  if (sortType === SortType.LENGTH) {
    visibleGoods.sort((a, b) => a.length - b.length);
  }

  if (isReversed) {
    visibleGoods.reverse();
  }

  // Sort and reverse goods if needed
  // eslint-disable-next-line no-console
  console.log(sortType, isReversed);

  return visibleGoods;
}

// DON'T save goods to the state
type State = {
  isReversed: boolean;
  sortType: SortType;
};

export class App extends React.Component<{}, State> {
  state: State = {
    isReversed: false,
    sortType: SortType.NONE,
  };

  handleSortAlphabetic = () => {
    this.setState({ sortType: SortType.ALPHABET });
  };

  handleSortLength = () => {
    this.setState({ sortType: SortType.LENGTH });
  };

  handleReverse = () => {
    this.setState(prevState => ({ isReversed: !prevState.isReversed }));
  };

  handleReset = () => {
    this.setState({ sortType: SortType.NONE, isReversed: false });
  };

  render() {
    const displayed = getReorderedGoods(goodsFromServer, this.state);

    return (
      <div className="section content">
        <div className="buttons">
          <button
            type="button"
            className={
              this.state.sortType === SortType.ALPHABET
                ? 'button is-info'
                : 'button is-info is-light'
            }
            onClick={this.handleSortAlphabetic}
          >
            Sort alphabetically
          </button>

          <button
            type="button"
            className={
              this.state.sortType === SortType.LENGTH
                ? 'button is-success'
                : 'button is-success is-light'
            }
            onClick={this.handleSortLength}
          >
            Sort by length
          </button>

          <button
            type="button"
            className={
              this.state.isReversed
                ? 'button is-warning'
                : 'button is-warning is-light'
            }
            onClick={this.handleReverse}
          >
            Reverse
          </button>

          {this.state.sortType !== SortType.NONE || this.state.isReversed ? (
            <button
              type="button"
              className="button is-danger is-light"
              onClick={this.handleReset}
            >
              Reset
            </button>
          ) : null}
        </div>
        <ul>
          <ul>
            {/* <li data-cy="Good">Dumplings</li>
            <li data-cy="Good">Carrot</li>
            <li data-cy="Good">Eggs</li>
            <li data-cy="Good">Ice cream</li>
            <li data-cy="Good">Apple</li>
            <li data-cy="Good">...</li> */}
            {displayed.map(good => {
              return (
                <li key={good} data-cy="Good">
                  {good}
                </li>
              );
            })}
          </ul>
        </ul>
      </div>
    );
  }
}
