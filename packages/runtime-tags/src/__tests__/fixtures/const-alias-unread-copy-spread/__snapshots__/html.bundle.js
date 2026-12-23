// tags/card.marko
var card_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<p>${_text_mark($scope0_id, "a", input.name, _write_guard($scope0_reason, 1))} is ${_text_mark($scope0_id, "b", input.age, _write_guard($scope0_reason, 2) * 2)}</p>`);
	_write_if($scope0_reason, 0) && _scope($scope0_id, {});
});

// template.marko
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_friends = _write_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	_set_scope_reason(_write_guard($scope0_reason, 0) << 1 | _write_guard($scope0_reason, 2) << 3 | _write_guard($scope0_reason, 3) << 5);
	const $childScope = _peek_scope_id();
	card_default(input);
	let pet = input.pet;
	_html(`<button>birthday</button>${_el_mark($scope0_id, "b")}`);
	_set_scope_reason(42);
	const $childScope2 = _peek_scope_id();
	card_default(pet);
	_if(() => {
		if (pet.age) {
			const $scope1_id = _scope_id();
			_set_scope_reason(42);
			const $childScope3 = _peek_scope_id();
			card_default(pet);
			_scope($scope1_id, { a: _existing_scope($childScope3) });
			return 0;
		}
	}, $scope0_id, "d", 1, 1, 0, 0, 1);
	const { name, ...details } = pet;
	const { color, ...others } = details;
	_set_scope_reason(42);
	const $childScope4 = _peek_scope_id();
	card_default({
		name,
		...others
	});
	_for_of(input.friends, (friend) => {
		const $scope2_id = _scope_id();
		_set_scope_reason($wg__input_friends << 1 | $wg__input_friends << 3 | $wg__input_friends << 5);
		const $childScope5 = _peek_scope_id();
		card_default(friend);
		_write_if($scope0_reason, 1) && _scope($scope2_id, { a: _existing_scope($childScope5) });
	}, "name", $scope0_id, "f", $wg__input_friends, $wg__input_friends, 0, 0, 1);
	_script($scope0_id, "a0");
	_scope($scope0_id, {
		m: pet,
		a: _write_if($scope0_reason, 0) && _existing_scope($childScope),
		c: _existing_scope($childScope2),
		e: _existing_scope($childScope4)
	});
}, 1);
