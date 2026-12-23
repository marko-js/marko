// tags/tile.marko
var tile_default = _template("d", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<p>${_text_mark($scope0_id, "a", String(input.name), _write_guard($scope0_reason, 1))} ${_text_mark($scope0_id, "b", input.id, _write_guard($scope0_reason, 2) * 2)}</p>`);
	_write_if($scope0_reason, 0) && _scope($scope0_id, {});
});

// tags/row.marko
var row_default = _template("c", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	const { name, ...rest } = input;
	_html(`<b>${_text_mark($scope0_id, "a", name, _write_guard($scope0_reason, 2))}</b>`);
	_set_scope_reason(_write_guard($scope0_reason, 0) << 1 | _write_guard($scope0_reason, 3) << 3 | _write_guard($scope0_reason, 4) << 5);
	const $childScope = _peek_scope_id();
	tile_default(rest);
	_write_if($scope0_reason, 1) && _scope($scope0_id, { b: _write_if($scope0_reason, 0) && _existing_scope($childScope) });
});

// tags/badge.marko
var badge_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	const { name, ...rest } = input;
	_html(`<i>${_text_mark($scope0_id, "a", String(rest.name), _write_guard($scope0_reason, 0))}</i>`);
	_write_if($scope0_reason, 0) && _scope($scope0_id, {});
});

// template.marko
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_name__OR__input_id = _write_guard($scope0_reason, 0), $wg__input_name = _write_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	_set_scope_reason($wg__input_name__OR__input_id << 1 | $wg__input_name__OR__input_id << 3 | $wg__input_name << 5 | $wg__input_name << 7 | _write_guard($scope0_reason, 2) << 9);
	const $childScope = _peek_scope_id();
	row_default({
		name: input.name,
		id: input.id
	});
	badge_default({});
	_write_if($scope0_reason, 0) && _scope($scope0_id, { a: _existing_scope($childScope) });
}, 1);
