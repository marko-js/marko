// tags/tile.marko
var tile_default = _template("__tests__/tags/tile.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<p>${_text_mark($scope0_id, "#text/0", String(input.name), _write_guard($scope0_reason, 1))} ${_text_mark($scope0_id, "#text/1", input.id, _write_guard($scope0_reason, 2) * 2)}</p>`);
	_write_if($scope0_reason, 0) && _scope($scope0_id, {}, "__tests__/tags/tile.marko", 0);
});

// tags/row.marko
var row_default = _template("__tests__/tags/row.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	const { name, ...rest } = input;
	_html(`<b>${_text_mark($scope0_id, "#text/0", name, _write_guard($scope0_reason, 2))}</b>`);
	_set_scope_reason(_write_guard($scope0_reason, 0) << 1 | _write_guard($scope0_reason, 3) << 3 | _write_guard($scope0_reason, 4) << 5);
	const $childScope = _peek_scope_id();
	tile_default(rest);
	_write_if($scope0_reason, 1) && _scope($scope0_id, { "#childScope/1": _write_if($scope0_reason, 0) && _existing_scope($childScope) }, "__tests__/tags/row.marko", 0);
});

// tags/badge.marko
var badge_default = _template("__tests__/tags/badge.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	const { name, ...rest } = input;
	_html(`<i>${_text_mark($scope0_id, "#text/0", String(rest.name), _write_guard($scope0_reason, 0))}</i>`);
	_write_if($scope0_reason, 0) && _scope($scope0_id, {}, "__tests__/tags/badge.marko", 0);
});

// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_name__OR__input_id = _write_guard($scope0_reason, 0), $wg__input_name = _write_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	_set_scope_reason($wg__input_name__OR__input_id << 1 | $wg__input_name__OR__input_id << 3 | $wg__input_name << 5 | $wg__input_name << 7 | _write_guard($scope0_reason, 2) << 9);
	const $childScope = _peek_scope_id();
	row_default({
		name: input.name,
		id: input.id
	});
	badge_default({});
	_write_if($scope0_reason, 0) && _scope($scope0_id, { "#childScope/0": _existing_scope($childScope) }, "__tests__/template.marko", 0);
}, 1);
