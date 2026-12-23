// tags/card.marko
var card_default = _template("__tests__/tags/card.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<p>${_text_mark($scope0_id, "#text/0", input.name, _write_guard($scope0_reason, 1))} is ${_text_mark($scope0_id, "#text/1", input.age, _write_guard($scope0_reason, 2) * 2)}</p>`);
	_write_if($scope0_reason, 0) && _scope($scope0_id, {}, "__tests__/tags/card.marko", 0);
});

// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_friends = _write_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	_set_scope_reason(_write_guard($scope0_reason, 0) << 1 | _write_guard($scope0_reason, 2) << 3 | _write_guard($scope0_reason, 3) << 5);
	const $childScope = _peek_scope_id();
	card_default(input);
	let pet = input.pet;
	_html(`<button>birthday</button>${_el_mark($scope0_id, "#button/1")}`);
	_set_scope_reason(42);
	const $childScope2 = _peek_scope_id();
	card_default(pet);
	_if(() => {
		if (pet.age) {
			const $scope1_id = _scope_id();
			_set_scope_reason(42);
			const $childScope3 = _peek_scope_id();
			card_default(pet);
			_scope($scope1_id, { "#childScope/0": _existing_scope($childScope3) }, "__tests__/template.marko", "8:2");
			return 0;
		}
	}, $scope0_id, "#text/3", 1, 1, 0, 0, 1);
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
		_write_if($scope0_reason, 1) && _scope($scope2_id, { "#childScope/0": _existing_scope($childScope5) }, "__tests__/template.marko", "16:2");
	}, "name", $scope0_id, "#text/5", $wg__input_friends, $wg__input_friends, 0, 0, 1);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_scope($scope0_id, {
		pet,
		"#childScope/0": _write_if($scope0_reason, 0) && _existing_scope($childScope),
		"#childScope/2": _existing_scope($childScope2),
		"#childScope/4": _existing_scope($childScope4)
	}, "__tests__/template.marko", 0, { pet: "4:6" });
}, 1);
